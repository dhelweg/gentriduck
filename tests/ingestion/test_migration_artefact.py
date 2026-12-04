"""
tests/ingestion/test_migration_artefact.py
==========================================
#401: the pure helpers of the migrated-removals artefact stage in
ingestion/berlin/osm/measure_node_way_migration.py (Jan-1 cumulative convention, crosswalk
remap, snapshot-row schema) and the corrected-warehouse row append of
analysis/migration_robustness.py. Spec: docs/methodology/index-definition.md section 8.7.
"""

from __future__ import annotations

import datetime as dt
import sys
from pathlib import Path

import pandas as pd
import pytest

pytest.importorskip("osmium")  # the migration module imports the osmium-backed extractor

_REPO = Path(__file__).resolve().parents[2]
for _p in (str(_REPO / "ingestion" / "berlin" / "osm"), str(_REPO / "analysis")):
    if _p not in sys.path:
        sys.path.insert(0, _p)

import measure_node_way_migration as m  # noqa: E402  (path-dependent import)

_UTC = dt.timezone.utc


def _ts(y: int, mo: int = 1, d: int = 1, h: int = 0) -> float:
    return dt.datetime(y, mo, d, h, tzinfo=_UTC).timestamp()


def _rem(rows: list[tuple]) -> pd.DataFrame:
    return pd.DataFrame(
        rows, columns=["node_id", "ts", "lon", "lat", "poi_domain", "poi_category", "poi_type"]
    )


def test_primary_column_is_the_preregistered_rule() -> None:
    assert m.primary_match_column() == "m_w90_r50"


def test_jan1_cumulative_is_strictly_before_the_snapshot() -> None:
    rem = _rem(
        [
            (1, _ts(2015, 12, 31, 23), 13.4, 52.5, "Retail", "Food", "Bakery"),
            (2, _ts(2016, 1, 1, 0), 13.4, 52.5, "Retail", "Food", "Bakery"),  # exactly Jan-1
            (3, _ts(2016, 6, 1), 13.4, 52.5, "Retail", "Food", "Bakery"),
        ]
    )
    ex = m.expand_to_snapshots(rem, [2015, 2016, 2017])
    got = sorted(zip(ex["node_id"], ex["snapshot_year"], strict=True))
    # node 1 is gone from the 2016 snapshot; node 2 (removed exactly at the 2016 snapshot
    # instant) first counts in 2017; node 3 first counts in 2017.
    assert got == [(1, 2016), (1, 2017), (2, 2017), (3, 2017)]


def test_expand_empty_has_snapshot_year_column() -> None:
    rem = _rem([(1, _ts(2020), 13.4, 52.5, "Retail", "Food", "Bakery")])
    ex = m.expand_to_snapshots(rem, [2010])
    assert ex.empty and "snapshot_year" in ex.columns


def test_apply_crosswalk_weights_and_passthrough() -> None:
    native = pd.DataFrame(
        {
            "city_code": "berlin",
            "area_vintage": ["lor_pre2021", "lor_pre2021", "lor_2021"],
            "area_code": ["A", "B", "N1"],
            "snapshot_year": [2019, 2019, 2022],
            "poi_domain": "Retail",
            "migrated_removals": [10, 4, 3],
        }
    )
    cw = pd.DataFrame(
        {
            "plr_id_pre2021": ["A", "A", "B"],
            "plr_id_2021": ["N1", "N2", "N2"],
            "weight": [0.75, 0.25, 1.0],
        }
    )
    out = m.apply_crosswalk(native, cw, "lor_pre2021", "lor_2021")
    got = {(r.area_code, r.snapshot_year): r.migrated_removals for r in out.itertuples()}
    assert got == {("N1", 2019): 7.5, ("N2", 2019): 2.5 + 4.0, ("N1", 2022): 3.0}
    assert set(out["area_vintage"]) == {"lor_2021"}
    # mass is conserved when the weights of every source area sum to 1
    assert out["migrated_removals"].sum() == pytest.approx(17.0)


def test_build_rows_vintage_per_snapshot_year_and_schema() -> None:
    rem = _rem(
        [
            (11, _ts(2010), 13.40, 52.50, "Retail", "Food", "Bakery"),
            (12, _ts(2010), 13.41, 52.51, "Retail", "Food", "Bakery"),  # outside every polygon
        ]
    )
    areas = pd.DataFrame(
        {"area_lor_pre2021": ["P1", None], "area_lor_2021": ["Q1", None]}, index=rem.index
    )
    rows = m.build_artefact_rows(rem, "berlin", areas, [2020, 2021])
    assert list(rows["snapshot_year"]) == [2020, 2021]
    assert list(rows["area_vintage"]) == ["lor_pre2021", "lor_2021"]
    assert list(rows["area_code"]) == ["P1", "Q1"]
    assert set(rows["osm_id"]) == {"migrated/node/11"}
    assert set(rows["harmonization_provenance"]) == {m.MIGRATED_PROVENANCE}
    # same columns, same order as int_osm_poi_plr / int_osm_poi_hamburg
    assert list(rows.columns) == [
        "city_code",
        "snapshot_year",
        "osm_id",
        "poi_domain_h",
        "poi_category_h",
        "poi_type_h",
        "lon",
        "lat",
        "harmonization_provenance",
        "source_attribution",
        "cuisine",
        "area_code",
        "area_vintage",
    ]


def test_aggregate_native_counts_by_domain() -> None:
    rows = pd.DataFrame(
        {
            "city_code": "HH",
            "area_vintage": "current",
            "area_code": ["1", "1", "1", "2"],
            "snapshot_year": [2020, 2020, 2021, 2020],
            "poi_domain_h": ["Retail", "Retail", "Retail", "Services"],
        }
    )
    agg = m.aggregate_native(rows)
    got = {
        (r.area_code, r.snapshot_year, r.poi_domain): r.migrated_removals for r in agg.itertuples()
    }
    assert got == {("1", 2020, "Retail"): 2, ("1", 2021, "Retail"): 1, ("2", 2020, "Services"): 1}


def test_city_agnostic_grain_table_is_complete() -> None:
    # ADR-0005: every city of the scan has an index-grain entry; Hamburg is Gebiet, not Stadtteil.
    assert set(m.INDEX_GRAIN) == set(m.CITIES)
    assert "statgebiet" in m.INDEX_GRAIN["hamburg"]["sets"][0]["parquet"]
    assert "subarea_l2" in m.INDEX_GRAIN["hamburg"]["sets"][0]["where"]
