"""
ingestion/berlin/osm/measure_node_way_migration.py
==================================================
#337 step 1 -- measure OSM node -> way migration (measurement only).

When a mapper redraws a POI node as a closed way (building polygon) the node is
deleted, which the node-only extractor (ingest_osm_history.py, deletions applied
since 13fb28ef) reads as a closure. This script estimates what share of POI node
"removals" is such a migration. It changes no index, no ingest output, no dbt model.

Definitions, window/radius and sensitivity grid are PRE-REGISTERED in
docs/epic-c/337-node-way-migration-evidence.md (committed before the first run).

Tools: `osmium` (pyosmium, ADR-0002) + DuckDB + numpy/pandas only. Free + open.

Two stages (city-agnostic, ADR-0005: add a city by adding a CITIES entry):

  scan   one pass over the .osh.pbf (nodes first, then ways -- the history file's order):
         * removal events: node versions that carried a mapped POI tag and were
           deleted / lost all POI tags (location + type from the previous version);
         * way gains: closed (and open) ways whose version gained a mapped POI type,
           with a centroid from node locations as of the way version's timestamp
           ("time-of-version") and from the nodes' latest known locations.
         Writes data/raw/osm/migration/{removals,way_gains}.parquet (gitignored).
  match  pure windowed spatial matching (match_removals) over the scenario grid,
         area assignment (DuckDB spatial) and aggregation -> report tables.
  artefact  (#401, B2 of the #337 decision) the per-(city, area, snapshot year) artefact of
         cumulative migrated removals that the migration-corrected robustness rerun reads
         (docs/methodology/index-definition.md section 8.7). Reads removals_matched.parquet,
         no OSM scan. Writes migrated_poi_rows / migrated_removals_by_area_year /
         migrated_removals_index_grain .parquet next to it (gitignored).

Usage:
  uv run python ingestion/berlin/osm/measure_node_way_migration.py scan \\
      --osh-pbf data/raw/osm/germany-internal.osh.pbf > data/337-scan.log 2>&1
  uv run python ingestion/berlin/osm/measure_node_way_migration.py match
  uv run python ingestion/berlin/osm/measure_node_way_migration.py artefact
"""

from __future__ import annotations

import argparse
import datetime
import logging
import math
import sys
from array import array
from collections import defaultdict
from pathlib import Path
from typing import Any, NamedTuple

import numpy as np
import pandas as pd

_HERE = Path(__file__).resolve().parent
_REPO = _HERE.parents[2]
if str(_HERE) not in sys.path:
    sys.path.insert(0, str(_HERE))

import ingest_osm_history as _osm  # noqa: E402  (path-dependent import; reuse the tag map)

log = logging.getLogger("measure_node_way_migration")

# ---------------------------------------------------------------------------
# City table (ADR-0005). bbox = the extractor's own bbox, (min_lon, min_lat, max_lon, max_lat).
# ---------------------------------------------------------------------------

CITIES: dict[str, dict[str, Any]] = {
    "berlin": {
        "bbox": (
            _osm.BERLIN_MIN_LON,
            _osm.BERLIN_MIN_LAT,
            _osm.BERLIN_MAX_LON,
            _osm.BERLIN_MAX_LAT,
        ),
        "area_parquet": "data/raw/berlin/lor/lor_2021_plr.parquet",
        "area_epsg": "EPSG:25833",
        "area_level": "PLR 2021",
    },
    "hamburg": {
        # Same values as ingestion/hamburg/osm/ingest_hamburg_osm.py (HAMBURG_*).
        "bbox": (9.730, 53.395, 10.325, 53.750),
        "area_parquet": "data/raw/hamburg/geo/stadtteil.parquet",
        "area_epsg": "EPSG:25832",
        "area_level": "Stadtteil",
    },
}

OUT_DIR = _REPO / "data" / "raw" / "osm" / "migration"

# ---------------------------------------------------------------------------
# #401 artefact: the INDEX grain per city (ADR-0005: add a city = add an entry).
# Each "grain" entry mirrors how the POI models assign a POI to an area, per snapshot year:
#   Berlin  int_osm_poi_plr.sql: point-in-polygon on PLR pre-2021 for snapshot_year <= 2020 and
#           on PLR 2021 for snapshot_year >= 2021; int_poi_share_base_2021.sql then remaps the
#           pre-2021 PLR counts to PLR 2021 with seed_lor_crosswalk_2006_to_2021 (weight,
#           mapping_type != 'stub'). Ties between overlapping polygons: smallest area_code.
#   Hamburg int_osm_poi_hamburg.sql: point-in-polygon on statistisches Gebiet (area_level
#           'subarea_l2', vintage 'current'), NOT Stadtteil (geo sign-off #337 F1). That model
#           also drops Gebiete outside the city (int_hamburg_gebiet_stadtteil.is_outside_city),
#           which needs the warehouse; the corrected-warehouse builder drops those rows.
# ---------------------------------------------------------------------------

INDEX_GRAIN: dict[str, dict[str, Any]] = {
    "berlin": {
        "poi_city_code": "berlin",  # int_osm_poi_plr.city_code value
        "osm_dir": "data/raw/osm/berlin",
        "sets": [
            {
                "vintage": "lor_pre2021",
                "parquet": "data/raw/berlin/lor/pre2021_plr.parquet",
                "epsg": "EPSG:25833",
                "max_snapshot_year": 2020,
            },
            {
                "vintage": "lor_2021",
                "parquet": "data/raw/berlin/lor/lor_2021_plr.parquet",
                "epsg": "EPSG:25833",
                "min_snapshot_year": 2021,
            },
        ],
        "crosswalk": {
            "csv": "transform/seeds/seed_lor_crosswalk_2006_to_2021.csv",
            "from_vintage": "lor_pre2021",
            "to_vintage": "lor_2021",
        },
    },
    "hamburg": {
        "poi_city_code": "HH",
        "osm_dir": "data/raw/osm/hamburg",
        "sets": [
            {
                "vintage": "current",
                "parquet": "data/raw/hamburg/geo/statgebiet.parquet",
                "epsg": "EPSG:25832",
                "where": "area_level = 'subarea_l2'",
            }
        ],
        "crosswalk": None,
    },
}
ARTEFACT_ROWS = "migrated_poi_rows.parquet"
ARTEFACT_NATIVE = "migrated_removals_by_area_year.parquet"
ARTEFACT_INDEX = "migrated_removals_index_grain.parquet"
MIGRATED_PROVENANCE = "migrated_removal"

# Minutes since 2004-01-01 (OSM founded 2004) packed under the node id: 24 bits of minutes
# cover ~31 years; ids stay < 2**39 (currently ~1.3e10 < 2**34).
_EPOCH0 = 1072915200
_MIN_BITS = 24
_MIN_MASK = (1 << _MIN_BITS) - 1
_COORD_SCALE = 1e7
_PROGRESS_EVERY = 50_000_000


def _minutes(epoch_s: float) -> int:
    return max(0, min(_MIN_MASK, int((epoch_s - _EPOCH0) // 60)))


# ---------------------------------------------------------------------------
# Pure matching
# ---------------------------------------------------------------------------


class Event(NamedTuple):
    """A removed POI node (removal) or a way that gained a POI type (gain)."""

    ts: float  # epoch seconds
    lon: float
    lat: float
    poi_type: str
    poi_category: str
    kv: str  # "key=value" of the first matching tag
    changeset: int


class Match(NamedTuple):
    gain_idx: int
    dist_m: float
    dt_days: float  # gain.ts - removal.ts, in days
    same_changeset: bool


_M_PER_DEG_LAT = 111_320.0


def _dist_m(lon1: float, lat1: float, lon2: float, lat2: float) -> float:
    """Equirectangular distance in metres. At <= a few hundred m and city latitudes the
    error vs haversine is << 0.1 m."""
    mid = math.radians((lat1 + lat2) / 2.0)
    dx = (lon2 - lon1) * _M_PER_DEG_LAT * math.cos(mid)
    dy = (lat2 - lat1) * _M_PER_DEG_LAT
    return math.hypot(dx, dy)


def match_removals(
    removals: list[Event],
    gains: list[Event],
    *,
    window_days: float,
    radius_m: float,
    offset_days: float = 0.0,
    key: str = "poi_type",
) -> list[Match | None]:
    """For every removal return its best way-gain match, or None.

    A gain qualifies when ``|gain.ts - (removal.ts + offset_days)| <= window_days``, its
    centroid lies within ``radius_m`` of the removal location, and it has the same ``key``
    ("poi_type", "poi_category" or "kv") as the removal. Best = prefers a same-changeset
    gain, then the nearest, then the smallest time gap. ``offset_days`` shifts the window
    centre (placebo runs: a non-zero offset should find only chance matches).
    """
    if key not in ("poi_type", "poi_category", "kv"):
        raise ValueError(f"unknown match key {key!r}")
    window_s = window_days * 86400.0
    offset_s = offset_days * 86400.0
    cell = max(radius_m, 1.0) * 1.05
    if gains:
        lat0 = sum(g.lat for g in gains) / len(gains)
    else:
        lat0 = 0.0
    dlat = cell / _M_PER_DEG_LAT
    dlon = cell / (_M_PER_DEG_LAT * max(math.cos(math.radians(lat0)), 0.01))

    grid: dict[str, dict[tuple[int, int], list[int]]] = defaultdict(lambda: defaultdict(list))
    for i, g in enumerate(gains):
        grid[getattr(g, key)][(math.floor(g.lon / dlon), math.floor(g.lat / dlat))].append(i)

    out: list[Match | None] = []
    for r in removals:
        cells = grid.get(getattr(r, key))
        if not cells:
            out.append(None)
            continue
        cx, cy = math.floor(r.lon / dlon), math.floor(r.lat / dlat)
        best: tuple[tuple[bool, float, float], Match] | None = None
        centre = r.ts + offset_s
        for ix in (cx - 1, cx, cx + 1):
            for iy in (cy - 1, cy, cy + 1):
                for gi in cells.get((ix, iy), ()):
                    g = gains[gi]
                    gap = g.ts - centre
                    if abs(gap) > window_s:
                        continue
                    d = _dist_m(r.lon, r.lat, g.lon, g.lat)
                    if d > radius_m:
                        continue
                    same = r.changeset == g.changeset and r.changeset != 0
                    score = (not same, d, abs(gap))
                    if best is None or score < best[0]:
                        best = (score, Match(gi, d, (g.ts - r.ts) / 86400.0, same))
        out.append(best[1] if best else None)
    return out


# ---------------------------------------------------------------------------
# Scan
# ---------------------------------------------------------------------------


def _city_of(lon: float, lat: float) -> str | None:
    for code, cfg in CITIES.items():
        x0, y0, x1, y1 = cfg["bbox"]
        if x0 <= lon <= x1 and y0 <= lat <= y1:
            return code
    return None


def _first_match(tags: Any, mapping: dict) -> tuple[str, str, str, str, str] | None:
    """First matching mapped tag (extractor semantics) -> (domain, cat, type, key, value)."""
    for tag in tags:
        m = mapping.get((tag.k, tag.v))
        if m is not None:
            return (m[0], m[1], m[2], tag.k, tag.v)
    return None


def _import_osmium() -> Any:
    import osmium

    return osmium


def make_scan_handler(mapping: dict) -> Any:
    osmium = _import_osmium()

    class ScanHandler(osmium.SimpleHandler):  # type: ignore[misc]
        def __init__(self) -> None:
            super().__init__()
            self.mapping = mapping
            self.removals: list[tuple] = []
            self.gains: list[tuple] = []
            self._nkey = array("q")
            self._nlon = array("i")
            self._nlat = array("i")
            self._prev: tuple | None = None  # (id, match, lon, lat, city)
            self._finalized = False
            self._count = 0
            self._wprev_id = -1
            self._wprev_type: str | None = None
            self.way_versions_seen = 0
            self.way_candidates = 0
            self.way_unresolved = 0

        # -- nodes ---------------------------------------------------------
        def node(self, n: Any) -> None:
            self._count += 1
            if self._count % _PROGRESS_EVERY == 0:
                log.info("objects=%d node_versions_kept=%d", self._count, len(self._nkey))
            nid = n.id
            visible = n.visible
            lon = lat = None
            city = None
            if visible:
                try:
                    lon = n.lon
                    lat = n.lat
                except Exception:
                    lon = None
                else:
                    city = _city_of(lon, lat)
            match = None
            if city is not None:
                ts = n.timestamp.timestamp()
                self._nkey.append((nid << _MIN_BITS) | _minutes(ts))
                self._nlon.append(round(lon * _COORD_SCALE))
                self._nlat.append(round(lat * _COORD_SCALE))
                match = _first_match(n.tags, self.mapping)
            prev = self._prev
            if prev is not None and prev[0] == nid and prev[1] is not None:
                kind = None
                if not visible:
                    kind = "deleted"
                elif city is not None and match is None:
                    kind = "tags_lost"
                if kind is not None:
                    pm = prev[1]
                    self.removals.append(
                        (
                            prev[4],
                            kind,
                            nid,
                            n.version,
                            n.timestamp.timestamp(),
                            prev[2],
                            prev[3],
                            pm[0],
                            pm[1],
                            pm[2],
                            f"{pm[3]}={pm[4]}",
                            n.changeset,
                        )
                    )
            self._prev = (nid, match, lon, lat, city) if match is not None else (nid, None, 0, 0, 0)

        # -- ways ----------------------------------------------------------
        def _finalize_nodes(self) -> None:
            keys = np.frombuffer(self._nkey, dtype=np.int64)
            order = np.argsort(keys, kind="stable")
            self._keys = keys[order]
            self._lon = np.frombuffer(self._nlon, dtype=np.int32)[order]
            self._lat = np.frombuffer(self._nlat, dtype=np.int32)[order]
            log.info(
                "nodes done: objects=%d node_versions_kept=%d removals=%d",
                self._count,
                len(self._keys),
                len(self.removals),
            )
            self._finalized = True
            # Persist removals now so a later crash does not lose the node pass.
            write_removals(self.removals)

        def _lookup(self, refs: np.ndarray, minute: int) -> tuple[np.ndarray, np.ndarray]:
            """lon/lat (degrees, NaN if unresolved) of each ref's latest visible in-bbox
            version with timestamp <= `minute`."""
            probe = (refs << _MIN_BITS) | minute
            idx = np.searchsorted(self._keys, probe, side="right") - 1
            ok = idx >= 0
            idxc = np.where(ok, idx, 0)
            ok &= (self._keys[idxc] >> _MIN_BITS) == refs
            lon = np.where(ok, self._lon[idxc] / _COORD_SCALE, np.nan)
            lat = np.where(ok, self._lat[idxc] / _COORD_SCALE, np.nan)
            return lon, lat

        def way(self, w: Any) -> None:
            if not self._finalized:
                self._finalize_nodes()
            self._count += 1
            if self._count % _PROGRESS_EVERY == 0:
                log.info("objects=%d way_candidates=%d", self._count, self.way_candidates)
            wid = w.id
            prev_type = self._wprev_type if self._wprev_id == wid else None
            match = _first_match(w.tags, self.mapping) if w.visible else None
            self._wprev_id = wid
            self._wprev_type = match[2] if match else None
            if match is None or match[2] == prev_type:
                return
            self.way_versions_seen += 1
            refs = np.fromiter((nd.ref for nd in w.nodes), dtype=np.int64)
            if len(refs) < 4:
                return
            closed = bool(refs[0] == refs[-1])
            uniq = np.unique(refs)
            ts = w.timestamp.timestamp()
            lon_t, lat_t = self._lookup(uniq, _minutes(ts))
            lon_l, lat_l = self._lookup(uniq, _MIN_MASK)
            okt = ~np.isnan(lon_t)
            if okt.sum() < 3:
                self.way_unresolved += 1
                return
            clon, clat = float(lon_t[okt].mean()), float(lat_t[okt].mean())
            city = _city_of(clon, clat)
            if city is None:
                return
            okl = ~np.isnan(lon_l)
            clon_l = float(lon_l[okl].mean()) if okl.any() else clon
            clat_l = float(lat_l[okl].mean()) if okl.any() else clat
            spread = max(
                _dist_m(clon, clat, float(a), float(b))
                for a, b in zip(lon_t[okt], lat_t[okt], strict=True)
            )
            has_building = any(t.k == "building" for t in w.tags)
            self.way_candidates += 1
            self.gains.append(
                (
                    city,
                    wid,
                    w.version,
                    ts,
                    w.changeset,
                    closed,
                    has_building,
                    len(uniq),
                    int(okt.sum()),
                    clon,
                    clat,
                    clon_l,
                    clat_l,
                    _dist_m(clon, clat, clon_l, clat_l),
                    spread,
                    match[0],
                    match[1],
                    match[2],
                    f"{match[3]}={match[4]}",
                )
            )

    return ScanHandler()


_REMOVAL_COLS = [
    "city",
    "kind",
    "node_id",
    "version",
    "ts",
    "lon",
    "lat",
    "poi_domain",
    "poi_category",
    "poi_type",
    "kv",
    "changeset",
]
_GAIN_COLS = [
    "city",
    "way_id",
    "version",
    "ts",
    "changeset",
    "closed",
    "has_building",
    "n_nodes",
    "n_resolved",
    "lon",
    "lat",
    "lon_latest",
    "lat_latest",
    "shift_m",
    "spread_m",
    "poi_domain",
    "poi_category",
    "poi_type",
    "kv",
]


def write_removals(rows: list[tuple]) -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    df = pd.DataFrame(rows, columns=_REMOVAL_COLS)
    df["year"] = pd.to_datetime(df["ts"], unit="s", utc=True).dt.year
    df.to_parquet(OUT_DIR / "removals.parquet", index=False)
    log.info("wrote removals.parquet: %d rows", len(df))


def run_scan(osh_pbf: Path) -> int:
    if not osh_pbf.exists():
        log.error("missing %s", osh_pbf)
        return 1
    mapping = _osm.load_poi_mapping(_REPO / "transform" / "seeds")
    t0 = datetime.datetime.now()
    log.info("scan start: %s (%d tag pairs)", osh_pbf, len(mapping))
    handler = make_scan_handler(mapping)
    handler.apply_file(str(osh_pbf))
    if not handler._finalized:  # file without ways (tests)
        handler._finalize_nodes()
    df = pd.DataFrame(handler.gains, columns=_GAIN_COLS)
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    df.to_parquet(OUT_DIR / "way_gains.parquet", index=False)
    log.info(
        "wrote way_gains.parquet: %d rows (versions with new POI type seen=%d, unresolved=%d)",
        len(df),
        handler.way_versions_seen,
        handler.way_unresolved,
    )
    log.info("scan done in %s", datetime.datetime.now() - t0)
    return 0


# ---------------------------------------------------------------------------
# Match + aggregate
# ---------------------------------------------------------------------------

PRIMARY = {"window": 90, "radius": 50, "key": "poi_type"}
WINDOWS = (30, 90, 180)
RADII = (25, 50, 100)
PLACEBO_OFFSETS = (730, -730)
MIN_AREA_N = 30
CORE_DOMAINS = ("Retail", "Gastronomy", "Services")


def _events(df: pd.DataFrame, lon: str = "lon", lat: str = "lat") -> list[Event]:
    return [
        Event(ts, x, y, t, c, kv, int(cs))
        for ts, x, y, t, c, kv, cs in zip(
            df["ts"],
            df[lon],
            df[lat],
            df["poi_type"],
            df["poi_category"],
            df["kv"],
            df["changeset"],
            strict=True,
        )
    ]


def assign_areas(rem: pd.DataFrame) -> pd.Series:
    """Point-in-polygon area_code per removal (DuckDB spatial), per city table entry."""
    import duckdb

    con = duckdb.connect()
    con.execute("load spatial")
    con.register("rem", rem[["city", "lon", "lat"]].reset_index(names="rid"))
    parts = []
    for code, cfg in CITIES.items():
        path = (_REPO / cfg["area_parquet"]).as_posix()
        epsg = cfg["area_epsg"]
        parts.append(
            f"""select r.rid, a.area_code
            from rem r
            join read_parquet('{path}') a
              on ST_Within(
                   ST_Transform(ST_Point(r.lon, r.lat), 'EPSG:4326', '{epsg}', true),
                   ST_GeomFromWKB(a.geometry_wkb))
            where r.city = '{code}'"""  # noqa: S608
        )
    res = con.execute(" union all ".join(parts)).df()
    res = res.drop_duplicates("rid").set_index("rid")["area_code"]
    return res.reindex(rem.index)


def _md(df: pd.DataFrame, floatfmt: str = ".1f") -> str:
    cols = list(df.columns)
    lines = ["| " + " | ".join(str(c) for c in cols) + " |", "|" + "---|" * len(cols)]
    for _, row in df.iterrows():
        cells = []
        for v in row:
            if isinstance(v, float):
                cells.append("" if math.isnan(v) else format(v, floatfmt))
            else:
                cells.append(str(v))
        lines.append("| " + " | ".join(cells) + " |")
    return "\n".join(lines)


def run_match() -> int:
    rem = pd.read_parquet(OUT_DIR / "removals.parquet")
    gains = pd.read_parquet(OUT_DIR / "way_gains.parquet")
    rem["area_code"] = assign_areas(rem)
    log.info("removals=%d gains=%d (closed=%d)", len(rem), len(gains), int(gains["closed"].sum()))

    scenarios: dict[str, dict[str, Any]] = {}
    for w in WINDOWS:
        for r in RADII:
            scenarios[f"w{w}_r{r}"] = {"window": w, "radius": r}
    scenarios["kv"] = {**PRIMARY, "key": "kv"}
    scenarios["category"] = {**PRIMARY, "key": "poi_category"}
    scenarios["all_ways"] = {**PRIMARY, "closed_only": False}
    scenarios["latest_loc"] = {**PRIMARY, "latest": True}
    for off in PLACEBO_OFFSETS:
        scenarios[f"placebo_{off:+d}"] = {**PRIMARY, "offset": off}

    best: dict[str, list[Match | None]] = {}
    for city in CITIES:
        rc = rem[rem["city"] == city]
        for name, sc in scenarios.items():
            g = gains[gains["city"] == city]
            if sc.get("closed_only", True):
                g = g[g["closed"]]
            lonc, latc = ("lon_latest", "lat_latest") if sc.get("latest") else ("lon", "lat")
            gl = _events(g, lonc, latc)
            res = match_removals(
                _events(rc),
                gl,
                window_days=sc.get("window", PRIMARY["window"]),
                radius_m=sc.get("radius", PRIMARY["radius"]),
                offset_days=sc.get("offset", 0),
                key=sc.get("key", PRIMARY["key"]),
            )
            col = f"m_{name}"
            if col not in rem:
                rem[col] = False
            rem.loc[rc.index, col] = [m is not None for m in res]
            if name == "w90_r50":
                best["primary"] = res
                rem.loc[rc.index, "match_dist_m"] = [m.dist_m if m else np.nan for m in res]
                rem.loc[rc.index, "match_dt_days"] = [m.dt_days if m else np.nan for m in res]
                rem.loc[rc.index, "match_same_cs"] = [bool(m and m.same_changeset) for m in res]
                gidx = g.index.to_numpy()
                rem.loc[rc.index, "match_way_id"] = [
                    int(g.loc[gidx[m.gain_idx], "way_id"]) if m else -1 for m in res
                ]
        log.info("matched %s", city)
    rem.to_parquet(OUT_DIR / "removals_matched.parquet", index=False)

    P = "m_w90_r50"
    out_md: list[str] = []

    def share(df: pd.DataFrame, by: list[str], col: str = P) -> pd.DataFrame:
        g = df.groupby(by).agg(removals=(col, "size"), migrated=(col, "sum")).reset_index()
        g["migration_pct"] = 100.0 * g["migrated"] / g["removals"]
        return g

    # By year x city (headline), kinds, core commerce.
    yc = share(rem, ["city", "year"])
    core = share(rem[rem["poi_domain"].isin(CORE_DOMAINS)], ["city", "year"]).rename(
        columns={
            "removals": "core_removals",
            "migrated": "core_migrated",
            "migration_pct": "core_pct",
        }
    )
    yc = yc.merge(core, on=["city", "year"], how="left")
    for kind in ("deleted", "tags_lost"):
        k = share(rem[rem["kind"] == kind], ["city", "year"])[
            ["city", "year", "removals", "migration_pct"]
        ]
        k.columns = ["city", "year", f"{kind}_n", f"{kind}_pct"]
        yc = yc.merge(k, on=["city", "year"], how="left")
    yc.round(2).to_csv(_REPO / "docs/epic-c/337-node-way-migration-year-city.csv", index=False)
    out_md.append("### By year x city\n\n" + _md(yc))
    tot = share(rem, ["city"])
    totc = share(rem[rem["poi_domain"].isin(CORE_DOMAINS)], ["city"])
    out_md.append(
        "### Totals\n\nAll POI types\n\n" + _md(tot) + "\n\nCore commerce\n\n" + _md(totc)
    )

    # By category.
    cat = share(rem, ["city", "poi_domain", "poi_category"])
    for city in CITIES:
        top = cat[cat["city"] == city].sort_values("removals", ascending=False).head(10)
        out_md.append(f"### Top-10 categories by removals - {city}\n\n" + _md(top))

    # By area.
    for city, cfg in CITIES.items():
        a = share(rem[(rem["city"] == city) & rem["area_code"].notna()], ["area_code"])
        a = a[a["removals"] >= MIN_AREA_N]
        d = a["migration_pct"].describe(percentiles=[0.1, 0.25, 0.5, 0.75, 0.9, 0.95]).round(1)
        out_md.append(
            f"### Area distribution - {city} ({cfg['area_level']}, areas with >= {MIN_AREA_N} removals: {len(a)})\n\n"
            + d.to_frame("migration_pct").reset_index().pipe(_md)
        )
        cut = a["migration_pct"].quantile(0.9)
        topd = a[a["migration_pct"] >= cut].sort_values("migration_pct", ascending=False)
        out_md.append(f"### Top-decile areas - {city}\n\n" + _md(topd))
        out_md.append(
            f"Unassigned removals ({city}): {int(((rem['city'] == city) & rem['area_code'].isna()).sum())}"
        )
        a.round(2).to_csv(OUT_DIR / f"area_share_{city}.csv", index=False)

    # Sensitivity.
    rows = []
    for city in [*CITIES, "all"]:
        sub = rem if city == "all" else rem[rem["city"] == city]
        for name in scenarios:
            c = f"m_{name}"
            rows.append(
                {
                    "city": city,
                    "scenario": name,
                    "migration_pct": 100.0 * sub[c].mean(),
                    "core_pct": 100.0 * sub[sub["poi_domain"].isin(CORE_DOMAINS)][c].mean(),
                }
            )
    out_md.append(
        "### Sensitivity (share of removals matched)\n\n" + _md(pd.DataFrame(rows), ".2f")
    )

    # Match quality + approximation error.
    mm = rem[rem[P]]
    q = pd.DataFrame(
        {
            "stat": ["n_matched", "dist_m_p50", "dist_m_p90", "dt_days_p50", "same_changeset_pct"],
            "value": [
                len(mm),
                mm["match_dist_m"].quantile(0.5),
                mm["match_dist_m"].quantile(0.9),
                mm["match_dt_days"].quantile(0.5),
                100.0 * mm["match_same_cs"].mean(),
            ],
        }
    )
    out_md.append("### Match quality\n\n" + _md(q, ".2f"))
    cl = gains[gains["closed"]]
    err = pd.DataFrame(
        {
            "stat": [
                "closed gains",
                "resolved node share (mean)",
                "centroid shift time-of-version vs latest, p50 m",
                "p90 m",
                "p99 m",
                "share shift > 10 m (%)",
                "share shift > 25 m (%)",
                "vertex spread (max vertex-centroid), p50 m",
                "p90 m",
                "p99 m",
            ],
            "value": [
                len(cl),
                (cl["n_resolved"] / cl["n_nodes"]).mean(),
                cl["shift_m"].quantile(0.5),
                cl["shift_m"].quantile(0.9),
                cl["shift_m"].quantile(0.99),
                100.0 * (cl["shift_m"] > 10).mean(),
                100.0 * (cl["shift_m"] > 25).mean(),
                cl["spread_m"].quantile(0.5),
                cl["spread_m"].quantile(0.9),
                cl["spread_m"].quantile(0.99),
            ],
        }
    )
    out_md.append("### Approximation error (closed way gains)\n\n" + _md(err, ".2f"))
    (OUT_DIR / "report_tables.md").write_text("\n\n".join(out_md), encoding="utf-8")
    log.info("wrote %s", OUT_DIR / "report_tables.md")
    return 0


# ---------------------------------------------------------------------------
# #401 artefact (pure helpers + stage)
# ---------------------------------------------------------------------------


def primary_match_column() -> str:
    """Column of removals_matched.parquet for the primary rule (90 d, 50 m, same poi_type,
    closed ways): the one rule the #337 pre-registration and section 8.7 fix."""
    return f"m_w{PRIMARY['window']}_r{PRIMARY['radius']}"


def jan1_epoch(year: int) -> float:
    """Epoch seconds of the Jan-1 00:00 UTC snapshot of `year` (ingest_osm_history's convention)."""
    return datetime.datetime(year, 1, 1, tzinfo=datetime.timezone.utc).timestamp()


def snapshot_years(osm_dir: Path) -> list[int]:
    """Snapshot years present as <year>.parquet in the city's raw OSM directory."""
    return sorted(int(p.stem) for p in osm_dir.glob("*.parquet") if p.stem.isdigit())


def expand_to_snapshots(rem: pd.DataFrame, years: list[int]) -> pd.DataFrame:
    """One row per (removal, snapshot year) with removal.ts < Jan-1 of the snapshot year.

    This is the same cumulative convention as the Jan-1 snapshots of int_poi_status_dynamism:
    a node deleted before Jan-1 of year s is absent from snapshot s, and its (assumed
    persisting) way is counted instead (section 8.7: observed nodes + cumulative matched removals).
    """
    parts = []
    for y in years:
        sub = rem[rem["ts"] < jan1_epoch(y)]
        if len(sub):
            parts.append(sub.assign(snapshot_year=y))
    if not parts:
        return rem.iloc[0:0].assign(snapshot_year=pd.Series(dtype="int64"))
    return pd.concat(parts, ignore_index=True)


def apply_crosswalk(native: pd.DataFrame, cw: pd.DataFrame, from_vintage: str, to_vintage: str):
    """Remap `from_vintage` counts to `to_vintage` with the crosswalk weights, as
    int_poi_share_base_2021.sql does (inner join on the pre-2021 code, weight multiplies the
    count; other vintages pass through). Returns the counts at the index grain (float)."""
    keys = ["city_code", "area_code", "area_vintage", "snapshot_year", "poi_domain"]
    src = native[native["area_vintage"] == from_vintage]
    rest = native[native["area_vintage"] != from_vintage]
    m = src.merge(cw, left_on="area_code", right_on="plr_id_pre2021", how="inner")
    m = m.assign(
        area_code=m["plr_id_2021"],
        area_vintage=to_vintage,
        migrated_removals=m["migrated_removals"] * m["weight"],
    )
    out = pd.concat([rest, m[[*keys, "migrated_removals"]]], ignore_index=True)
    out["migrated_removals"] = out["migrated_removals"].astype(float)
    return out.groupby(keys, as_index=False)["migrated_removals"].sum()


def assign_index_areas(rem: pd.DataFrame, city: str) -> pd.DataFrame:
    """Per removal: `area_<vintage>` columns by point-in-polygon in the native CRS (DuckDB
    spatial), one per grain set of INDEX_GRAIN[city]; ties -> smallest area_code."""
    import duckdb

    con = duckdb.connect()
    con.execute("load spatial")
    con.register("rem", rem[["lon", "lat"]].reset_index(names="rid"))
    out = pd.DataFrame(index=rem.index)
    for st in INDEX_GRAIN[city]["sets"]:
        path = (_REPO / st["parquet"]).as_posix()
        where = f"where {st['where']}" if st.get("where") else ""
        res = con.execute(
            f"""select r.rid, a.area_code
            from rem r
            join (select area_code, geometry_wkb from read_parquet('{path}') {where}) a
              on ST_Within(
                   ST_Transform(ST_Point(r.lon, r.lat), 'EPSG:4326', '{st["epsg"]}', true),
                   ST_GeomFromWKB(a.geometry_wkb))"""  # noqa: S608
        ).df()
        res = res.sort_values(["rid", "area_code"]).drop_duplicates("rid").set_index("rid")
        out[f"area_{st['vintage']}"] = res["area_code"].reindex(rem.index)
    return out


def build_artefact_rows(
    rem: pd.DataFrame, city: str, areas: pd.DataFrame, years: list[int]
) -> pd.DataFrame:
    """Synthetic 'migrated way' POI rows in the schema of int_osm_poi_plr / int_osm_poi_hamburg:
    one per (matched removal, snapshot year), area and vintage chosen per snapshot year exactly as
    the POI model does. Unassigned (outside every polygon) removals are dropped."""
    cfg = INDEX_GRAIN[city]
    parts = []
    for st in cfg["sets"]:
        lo, hi = st.get("min_snapshot_year", -1), st.get("max_snapshot_year", 10**6)
        ys = [y for y in years if lo <= y <= hi]
        sub = rem.assign(area_code=areas[f"area_{st['vintage']}"])
        sub = sub[sub["area_code"].notna()]
        ex = expand_to_snapshots(sub, ys)
        ex["area_vintage"] = st["vintage"]
        parts.append(ex)
    df = pd.concat(parts, ignore_index=True)
    return pd.DataFrame(
        {
            "city_code": cfg["poi_city_code"],
            "snapshot_year": df["snapshot_year"].astype("int32"),
            "osm_id": "migrated/node/" + df["node_id"].astype(str),
            "poi_domain_h": df["poi_domain"],
            "poi_category_h": df["poi_category"],
            "poi_type_h": df["poi_type"],
            "lon": df["lon"],
            "lat": df["lat"],
            "harmonization_provenance": MIGRATED_PROVENANCE,
            "source_attribution": "OSM node-to-way migration (#337/#401), removal-matched; ODbL",
            "cuisine": None,
            "area_code": df["area_code"],
            "area_vintage": df["area_vintage"],
        }
    ).sort_values(["snapshot_year", "osm_id"], kind="mergesort", ignore_index=True)


def aggregate_native(rows: pd.DataFrame) -> pd.DataFrame:
    """Cumulative migrated removals per (city, native vintage, area, snapshot year, domain)."""
    return (
        rows.groupby(
            ["city_code", "area_vintage", "area_code", "snapshot_year", "poi_domain_h"], sort=True
        )
        .size()
        .rename("migrated_removals")
        .reset_index()
        .rename(columns={"poi_domain_h": "poi_domain"})
    )


def run_artefact() -> int:
    matched = pd.read_parquet(OUT_DIR / "removals_matched.parquet")
    pcol = primary_match_column()
    rows_all, native_all, index_all = [], [], []
    for city, cfg in INDEX_GRAIN.items():
        rem = matched[(matched["city"] == city) & matched[pcol]].reset_index(drop=True)
        years = snapshot_years(_REPO / cfg["osm_dir"])
        areas = assign_index_areas(rem, city)
        unassigned = int(areas.isna().all(axis=1).sum())
        rows = build_artefact_rows(rem, city, areas, years)
        native = aggregate_native(rows)
        if cfg["crosswalk"]:
            cw = pd.read_csv(
                _REPO / cfg["crosswalk"]["csv"],
                dtype={"plr_id_pre2021": str, "plr_id_2021": str},
            )
            cw = cw[cw["mapping_type"] != "stub"][["plr_id_pre2021", "plr_id_2021", "weight"]]
            index = apply_crosswalk(
                native, cw, cfg["crosswalk"]["from_vintage"], cfg["crosswalk"]["to_vintage"]
            )
        else:
            index = native.assign(migrated_removals=native["migrated_removals"].astype(float))
        log.info(
            "%s: matched removals=%d unassigned=%d snapshot rows=%d snapshots=%d..%d",
            city,
            len(rem),
            unassigned,
            len(rows),
            years[0],
            years[-1],
        )
        rows_all.append(rows)
        native_all.append(native)
        index_all.append(index)
    pd.concat(rows_all, ignore_index=True).to_parquet(OUT_DIR / ARTEFACT_ROWS, index=False)
    pd.concat(native_all, ignore_index=True).to_parquet(OUT_DIR / ARTEFACT_NATIVE, index=False)
    pd.concat(index_all, ignore_index=True).to_parquet(OUT_DIR / ARTEFACT_INDEX, index=False)
    log.info("wrote artefacts under %s", OUT_DIR)
    return 0


def main(argv: list[str] | None = None) -> int:
    logging.basicConfig(
        level=logging.INFO,
        format="%(asctime)s [%(levelname)s] %(message)s",
        stream=sys.stdout,
    )
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawTextHelpFormatter)
    sub = p.add_subparsers(dest="stage", required=True)
    s = sub.add_parser("scan")
    s.add_argument("--osh-pbf", type=Path, default=_REPO / "data/raw/osm/germany-internal.osh.pbf")
    sub.add_parser("match")
    sub.add_parser("artefact")
    args = p.parse_args(argv)
    if args.stage == "scan":
        return run_scan(args.osh_pbf)
    if args.stage == "artefact":
        return run_artefact()
    return run_match()


if __name__ == "__main__":
    sys.exit(main())
