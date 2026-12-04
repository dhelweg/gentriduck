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
    cols = dict(src="E1", hyp="H3a", n=100, window="", disp="d", role="r")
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


def _sandbox(tmp_path, monkeypatch):
    """Point the module's paths at a tiny fake warehouse in tmp_path; return (src_db, rows)."""
    src = tmp_path / "src" / "gentriduck.duckdb"
    src.parent.mkdir()
    con = duckdb.connect(str(src))
    schema = (
        "city_code varchar, snapshot_year integer, osm_id varchar, poi_domain_h varchar, "
        "poi_category_h varchar, poi_type_h varchar, lon double, lat double, "
        "harmonization_provenance varchar, source_attribution varchar, cuisine varchar, "
        "area_code varchar, area_vintage varchar"
    )
    for t in ("int_osm_poi_plr", "int_osm_poi_hamburg"):
        con.execute(f"create table main.{t} ({schema})")
    con.close()
    rows = tmp_path / "rows.parquet"
    pd.DataFrame(
        {
            c: pd.Series(dtype=t)
            for c, t in [
                ("city_code", "object"),
                ("snapshot_year", "int32"),
                ("osm_id", "object"),
                ("poi_domain_h", "object"),
                ("poi_category_h", "object"),
                ("poi_type_h", "object"),
                ("lon", "float64"),
                ("lat", "float64"),
                ("harmonization_provenance", "object"),
                ("source_attribution", "object"),
                ("cuisine", "object"),
                ("area_code", "object"),
                ("area_vintage", "object"),
            ]
        }
    ).to_parquet(rows, index=False)
    work = tmp_path / "work"
    monkeypatch.setattr(mr, "SRC_DB", src)
    monkeypatch.setattr(mr, "ROWS_PARQUET", rows)
    monkeypatch.setattr(mr, "WORK", work)
    monkeypatch.setattr(mr, "CORRECTED_DB", work / "corrected" / "gentriduck.duckdb")
    monkeypatch.setattr(mr, "BUILDING_DIR", work / "corrected.building")
    monkeypatch.setattr(mr, "BUILDING_DB", work / "corrected.building" / "gentriduck.duckdb")
    return src


def test_failed_dbt_leaves_no_corrected_db_and_source_untouched(tmp_path, monkeypatch) -> None:
    src = _sandbox(tmp_path, monkeypatch)
    before = (src.stat().st_mtime_ns, src.stat().st_size)

    class _Done:
        returncode = 3

    monkeypatch.setattr(mr.subprocess, "run", lambda *a, **k: _Done())
    assert mr.build_warehouse(force=True) == 3
    assert not mr.CORRECTED_DB.exists()
    assert not mr.BUILDING_DIR.exists()
    assert (src.stat().st_mtime_ns, src.stat().st_size) == before


def test_successful_build_renames_into_place(tmp_path, monkeypatch) -> None:
    _sandbox(tmp_path, monkeypatch)

    class _Done:
        returncode = 0

    monkeypatch.setattr(mr.subprocess, "run", lambda *a, **k: _Done())
    assert mr.build_warehouse(force=True) == 0
    assert mr.CORRECTED_DB.exists() and not mr.BUILDING_DIR.exists()


def test_corrected_run_refuses_a_partial_build(tmp_path, monkeypatch) -> None:
    _sandbox(tmp_path, monkeypatch)
    mr.CORRECTED_DB.parent.mkdir(parents=True)
    mr.CORRECTED_DB.write_bytes(b"x")
    mr.BUILDING_DIR.mkdir(parents=True)
    assert mr.run_all("corrected", None, ["b_oa"]) == 1


def test_dbt_is_invoked_through_the_running_interpreter() -> None:
    cmd = mr.dbt_command(mr.WORK / "profiles")
    assert cmd[:3] == [mr.sys.executable, "-m", "dbt.cli.main"]
    assert '"project_root"' in cmd[cmd.index("--vars") + 1]
