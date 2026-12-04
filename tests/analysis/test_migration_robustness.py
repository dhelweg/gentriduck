"""
tests/analysis/test_migration_robustness.py
===========================================
#401: pure parts of analysis/migration_robustness.py (docs/methodology/index-definition.md section 8.7):
the migration-sensitive label rule, the within-0.02-of-zero distance flag, the Hamburg
2021-2023 window filter and the row append into a (copied) warehouse.
"""

from __future__ import annotations

import duckdb
import pandas as pd

from analysis import migration_robustness as mr


def test_label_changed_is_verdict_label_difference() -> None:
    assert mr.label_changed("SUPPORTED", "NOT SIGNIFICANT")
    assert mr.label_changed("SUPPORTED", "SUPPORTED (borderline)")
    assert not mr.label_changed("SUPPORTED", "SUPPORTED")
    # missing labels (estimator-difference rows) on both sides are not a change
    assert not mr.label_changed(None, float("nan"))
    assert mr.label_changed(None, "SUPPORTED")


def test_ci_near_zero_checks_either_end() -> None:
    assert mr.ci_near_zero(0.015, 0.20)
    assert mr.ci_near_zero(-0.30, -0.02)  # exactly at the tolerance counts
    assert not mr.ci_near_zero(0.03, 0.20)
    assert not mr.ci_near_zero(None, float("nan"))


def test_hh_window_overlap() -> None:
    assert mr.hh_window_overlaps("2019-2022")
    assert mr.hh_window_overlaps("2022-2025")
    assert not mr.hh_window_overlaps("2013-2016")
    assert not mr.hh_window_overlaps("OSM 2025 x status 2025")


def test_merge_modes_flags_sensitive_and_near_zero() -> None:
    cols = dict(src="E1", hyp="H3a", n=100, window="", disp="d")
    obs = pd.DataFrame(
        [
            {"row": "r1", **cols, "est": -0.10, "lo": -0.20, "hi": -0.01, "label": "SUPPORTED"},
            {"row": "r2", **cols, "est": 0.0, "lo": -0.2, "hi": 0.2, "label": "NOT SIGNIFICANT"},
        ]
    )
    cor = pd.DataFrame(
        [
            {
                "row": "r1",
                **cols,
                "est": -0.08,
                "lo": -0.18,
                "hi": 0.03,
                "label": "NOT SIGNIFICANT",
            },
            {"row": "r2", **cols, "est": 0.0, "lo": -0.2, "hi": 0.2, "label": "NOT SIGNIFICANT"},
        ]
    )
    m = mr.merge_modes(obs, cor).set_index("row")
    assert bool(m.loc["r1", "sensitive"]) and not bool(m.loc["r2", "sensitive"])
    assert bool(m.loc["r1", "near0_o"])  # hi = -0.01 is within 0.02 of zero
    assert not bool(m.loc["r2", "near0_c"])


def test_append_migrated_rows_filters_hamburg_to_known_areas(tmp_path) -> None:
    db = tmp_path / "w.duckdb"
    con = duckdb.connect(str(db))
    schema = (
        "city_code varchar, snapshot_year integer, osm_id varchar, poi_domain_h varchar, "
        "poi_category_h varchar, poi_type_h varchar, lon double, lat double, "
        "harmonization_provenance varchar, source_attribution varchar, cuisine varchar, "
        "area_code varchar, area_vintage varchar"
    )
    con.execute(f"create table main.int_osm_poi_plr ({schema})")
    con.execute(f"create table main.int_osm_poi_hamburg ({schema})")
    con.execute(
        "insert into main.int_osm_poi_hamburg values "
        "('HH', 2020, 'node/1', 'Retail', 'Food', 'Bakery', 10, 53, 'native', 's', null, '1001', 'current')"
    )
    con.close()
    rows = pd.DataFrame(
        {
            "city_code": ["berlin", "HH", "HH"],
            "snapshot_year": [2020, 2020, 2020],
            "osm_id": ["migrated/node/1", "migrated/node/2", "migrated/node/3"],
            "poi_domain_h": "Retail",
            "poi_category_h": "Food",
            "poi_type_h": "Bakery",
            "lon": 1.0,
            "lat": 2.0,
            "harmonization_provenance": "migrated_removal",
            "source_attribution": "s",
            "cuisine": None,
            "area_code": ["P1", "1001", "9999"],  # 9999: not an in-city Gebiet of the model
            "area_vintage": ["lor_pre2021", "current", "current"],
        }
    )
    pq = tmp_path / "rows.parquet"
    rows.to_parquet(pq, index=False)
    added = mr.append_migrated_rows(db, pq)
    assert added == {"int_osm_poi_plr": 1, "int_osm_poi_hamburg": 1}
