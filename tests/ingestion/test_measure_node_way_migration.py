"""
tests/ingestion/test_measure_node_way_migration.py
===================================================
#337 step 1: the pure windowed matcher and the history scan (on a tiny synthetic
.osh.pbf written with pyosmium) of measure_node_way_migration.py.
"""

from __future__ import annotations

import datetime as dt
import math
import sys
from pathlib import Path

import pandas as pd
import pytest

osmium = pytest.importorskip("osmium")

_REPO = Path(__file__).resolve().parents[2]
_p = str(_REPO / "ingestion" / "berlin" / "osm")
if _p not in sys.path:
    sys.path.insert(0, _p)

import measure_node_way_migration as m  # noqa: E402  (path-dependent import)

_UTC = dt.timezone.utc
DAY = 86400.0
T0 = dt.datetime(2015, 6, 1, tzinfo=_UTC).timestamp()
LON, LAT = 13.40, 52.50
M_LAT = 1 / 111_320.0  # degrees of latitude per metre


def ev(dt_days=0.0, north_m=0.0, typ="Bakery", cat="Food", kv="shop=bakery", cs=0) -> m.Event:
    return m.Event(T0 + dt_days * DAY, LON, LAT + north_m * M_LAT, typ, cat, kv, cs)


def test_match_inside_window_and_radius() -> None:
    res = m.match_removals([ev()], [ev(dt_days=30, north_m=20)], window_days=90, radius_m=50)
    assert res[0] is not None
    assert res[0].dist_m == pytest.approx(20, abs=0.5)
    assert res[0].dt_days == pytest.approx(30)


def test_window_and_radius_boundaries() -> None:
    kw = {"window_days": 90, "radius_m": 50}
    assert m.match_removals([ev()], [ev(dt_days=91)], **kw) == [None]
    assert m.match_removals([ev()], [ev(dt_days=-89)], **kw)[0] is not None  # way first
    assert m.match_removals([ev()], [ev(north_m=51)], **kw) == [None]
    assert m.match_removals([ev()], [ev(north_m=49)], **kw)[0] is not None


def test_key_levels() -> None:
    gain = ev(typ="Bakery", kv="shop=confectionery")
    assert m.match_removals([ev()], [gain], window_days=90, radius_m=50) != [None]
    assert m.match_removals([ev()], [gain], window_days=90, radius_m=50, key="kv") == [None]
    other = ev(typ="Kiosk", cat="Food", kv="shop=kiosk")
    assert m.match_removals([ev()], [other], window_days=90, radius_m=50) == [None]
    assert m.match_removals([ev()], [other], window_days=90, radius_m=50, key="poi_category")[0]
    with pytest.raises(ValueError):
        m.match_removals([ev()], [other], window_days=90, radius_m=50, key="bogus")


def test_best_match_prefers_same_changeset_then_nearest() -> None:
    near = ev(north_m=5, cs=1)
    far_same_cs = ev(north_m=30, cs=7)
    res = m.match_removals([ev(cs=7)], [near, far_same_cs], window_days=90, radius_m=50)
    assert res[0].gain_idx == 1 and res[0].same_changeset
    res = m.match_removals([ev(cs=9)], [far_same_cs, near], window_days=90, radius_m=50)
    assert res[0].gain_idx == 1 and not res[0].same_changeset  # nearest


def test_offset_shifts_window_for_placebo() -> None:
    gain = [ev(dt_days=730)]
    assert m.match_removals([ev()], gain, window_days=90, radius_m=50) == [None]
    assert m.match_removals([ev()], gain, window_days=90, radius_m=50, offset_days=730)[0]


def test_grid_cell_edges_do_not_lose_neighbours() -> None:
    # Removal and gain 40 m apart (< radius) regardless of which grid cell they land in.
    for k in range(60):
        r = m.Event(T0, LON + k * 1e-4, LAT, "T", "C", "a=b", 0)
        g = m.Event(T0, LON + k * 1e-4, LAT + 40 * M_LAT, "T", "C", "a=b", 0)
        assert m.match_removals([r], [g], window_days=1, radius_m=50)[0] is not None


def test_dist_m_matches_haversine() -> None:
    d = m._dist_m(LON, LAT, LON + 0.001, LAT + 0.001)
    lat1, lat2 = math.radians(LAT), math.radians(LAT + 0.001)
    a = (
        math.sin((lat2 - lat1) / 2) ** 2
        + math.cos(lat1) * math.cos(lat2) * math.sin(math.radians(0.001) / 2) ** 2
    )
    assert d == pytest.approx(2 * 6_371_008.8 * math.asin(math.sqrt(a)), rel=2e-3)


# ---------------------------------------------------------------------------
# Scan on a synthetic history file
# ---------------------------------------------------------------------------


def _node(nid, ver, when, loc, tags, visible=True, cs=None):
    return osmium.osm.mutable.Node(
        id=nid,
        version=ver,
        visible=visible,
        changeset=cs if cs is not None else ver,
        uid=1,
        user="fixture",
        timestamp=dt.datetime(*when, tzinfo=_UTC),
        location=loc,
        tags=tags,
    )


def _way(wid, ver, when, refs, tags, cs):
    return osmium.osm.mutable.Way(
        id=wid,
        version=ver,
        visible=True,
        changeset=cs,
        uid=1,
        user="fixture",
        timestamp=dt.datetime(*when, tzinfo=_UTC),
        nodes=refs,
        tags=tags,
    )


@pytest.fixture()
def pbf(tmp_path: Path) -> Path:
    path = tmp_path / "mig.osh.pbf"
    header = osmium.io.Header()
    header.has_multiple_object_versions = True
    w = osmium.SimpleWriter(str(path), 4096, header)
    d = 0.00005  # ~5 m
    # Shop node 1 deleted 2015-06-10 (changeset 500); a second shop node 2 stays.
    w.add_node(_node(1, 1, (2012, 1, 1), (LON, LAT), {"shop": "bakery"}))
    w.add_node(_node(1, 2, (2015, 6, 10), (LON, LAT), {}, visible=False, cs=500))
    w.add_node(_node(2, 1, (2012, 1, 1), (LON + 0.01, LAT), {"shop": "bakery"}))
    # Node 3 loses its tags (still exists, untagged).
    w.add_node(_node(3, 1, (2012, 1, 1), (LON - 0.01, LAT), {"amenity": "cafe"}))
    w.add_node(_node(3, 2, (2016, 1, 1), (LON - 0.01, LAT), {"name": "x"}))
    # Building vertices 10..13; vertex 10 is moved ~1 km after the way was drawn.
    w.add_node(_node(10, 1, (2015, 1, 1), (LON - d, LAT - d), {}))
    w.add_node(_node(10, 2, (2018, 1, 1), (LON - d + 0.015, LAT - d), {}))
    w.add_node(_node(11, 1, (2015, 1, 1), (LON + d, LAT - d), {}))
    w.add_node(_node(12, 1, (2015, 1, 1), (LON + d, LAT + d), {}))
    w.add_node(_node(13, 1, (2015, 1, 1), (LON - d, LAT + d), {}))
    # Closed way gains shop=bakery in the same changeset 500, 2015-06-10.
    w.add_way(_way(100, 1, (2015, 1, 5), [10, 11, 12, 13, 10], {"building": "yes"}, 400))
    w.add_way(
        _way(
            100, 2, (2015, 6, 10), [10, 11, 12, 13, 10], {"building": "yes", "shop": "bakery"}, 500
        )
    )
    # An open way with a mapped tag (counted, flagged not closed).
    w.add_way(_way(101, 1, (2015, 6, 10), [11, 12, 13, 10], {"shop": "bakery"}, 501))
    w.close()
    return path


def test_scan_finds_removals_and_closed_way_gain(pbf, tmp_path, monkeypatch) -> None:
    monkeypatch.setattr(m, "OUT_DIR", tmp_path / "out")
    assert m.run_scan(pbf) == 0
    rem = pd.read_parquet(tmp_path / "out" / "removals.parquet")
    gains = pd.read_parquet(tmp_path / "out" / "way_gains.parquet")

    by_kind = {r.kind: r for r in rem.itertuples()}
    assert set(by_kind) == {"deleted", "tags_lost"}
    dele = by_kind["deleted"]
    assert (dele.node_id, dele.city, dele.year, dele.changeset) == (1, "berlin", 2015, 500)
    assert dele.lon == pytest.approx(LON) and dele.lat == pytest.approx(LAT)  # from version 1
    assert dele.poi_type == "Bakery" and dele.kv == "shop=bakery"
    assert by_kind["tags_lost"].node_id == 3

    closed = gains[gains["closed"]]
    assert list(closed["way_id"]) == [100] and list(closed["version"]) == [2]  # gain, not v1
    g = closed.iloc[0]
    assert g.has_building and g.n_nodes == 4 and g.n_resolved == 4
    # Time-of-version centroid uses node 10 as drawn (v1); latest uses its 2018 position.
    assert g.lon == pytest.approx(LON, abs=1e-6)
    assert g.shift_m > 200
    assert g.spread_m < 10
    assert list(gains[~gains["closed"]]["way_id"]) == [101]


def test_scan_output_matches_end_to_end(pbf, tmp_path, monkeypatch) -> None:
    monkeypatch.setattr(m, "OUT_DIR", tmp_path / "out")
    m.run_scan(pbf)
    rem = pd.read_parquet(tmp_path / "out" / "removals.parquet")
    gains = pd.read_parquet(tmp_path / "out" / "way_gains.parquet")
    gains = gains[gains["closed"]]
    res = m.match_removals(
        m._events(rem[rem["kind"] == "deleted"]),
        m._events(gains),
        window_days=90,
        radius_m=50,
    )
    assert res[0] is not None and res[0].same_changeset
    # With the latest-location centroid the way sits ~ hundreds of m away: no match.
    late = m.match_removals(
        m._events(rem[rem["kind"] == "deleted"]),
        m._events(gains, "lon_latest", "lat_latest"),
        window_days=90,
        radius_m=50,
    )
    assert late == [None]
