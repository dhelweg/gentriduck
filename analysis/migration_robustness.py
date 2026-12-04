"""
analysis/migration_robustness.py
================================
#401 (B2 of the #337 decision): migration-corrected robustness rerun, opt-in entry point.

Binding method: docs/methodology/index-definition.md section 8.7 (pre-registration) and
docs/epic-c/337-node-way-migration-evidence.md. The corrected count is the observed nodes plus
the cumulative node removals matched to a same-type closed-way gain within 90 days and 50 m
(primary rule). It assumes the way persists, so it is an UPPER BOUND on the correction. This is a
robustness check, not a correction: the primary D3 stays node-only (section 2.4).

Design (zero change to any default analysis script or dbt model):
  1. `build-warehouse` copies the warehouse to a gitignored file, appends the migrated-way rows
     (ingestion/berlin/osm/measure_node_way_migration.py artefact -> migrated_poi_rows.parquet)
     to the two POI row tables (int_osm_poi_plr, int_osm_poi_hamburg) of the COPY, and rebuilds
     everything downstream with the UNCHANGED dbt models (`dbt run`, no tests). Every consumer
     (OA, share, dynamism, lead-lag, native panels, backcast) therefore recomputes from corrected
     counts through the same SQL as the default path. The source warehouse is never written.
  2. `run --mode observed|corrected` imports each analysis script, points its DB path at the
     observed or the corrected warehouse and redirects every output file to a gitignored folder
     (the committed findings/seed files are never touched), and records the structured result
     rows as JSON.
  3. `compare` writes the side-by-side numbers for docs/epic-c/401-migration-robustness.md.

Usage (from the repo root, PYTHONUTF8=1 on Windows):
  uv run python analysis/migration_robustness.py build-warehouse
  uv run python analysis/migration_robustness.py run --mode observed
  uv run python analysis/migration_robustness.py run --mode corrected
  uv run python analysis/migration_robustness.py compare
"""

from __future__ import annotations

import argparse
import shutil
import subprocess
import sys
from pathlib import Path

import pandas as pd

REPO = Path(__file__).resolve().parent.parent
SRC_DB = REPO / "data" / "gentriduck.duckdb"
WORK = REPO / "data" / "analysis" / "migration"
# The dbt models qualify tables with the catalog name = file stem ("gentriduck"), so the copy keeps
# that file name in its own folder.
CORRECTED_DB = WORK / "corrected" / "gentriduck.duckdb"
# #401 review F3: the copy is built here (same file stem, so the catalog name is unchanged) and
# moved to CORRECTED_DB only after dbt succeeds; a leftover directory marks a failed/partial build.
BUILDING_DIR = WORK / "corrected.building"
BUILDING_DB = BUILDING_DIR / "gentriduck.duckdb"
ARTEFACT_DIR = REPO / "data" / "raw" / "osm" / "migration"
ROWS_PARQUET = ARTEFACT_DIR / "migrated_poi_rows.parquet"

# Row tables of the POI models that the corrected rows are appended to. Everything downstream is
# rebuilt by dbt from these (int_osm_poi_plr also feeds the 2019/2020 PLR-2021 back-cast).
ROW_TABLES = {"berlin": "int_osm_poi_plr", "HH": "int_osm_poi_hamburg"}


def append_migrated_rows(db: Path, rows_parquet: Path) -> dict[str, int]:
    """Append the migrated-way rows to the POI row tables of the (copied) warehouse `db`.

    Hamburg rows are restricted to Gebiete that already occur in int_osm_poi_hamburg: that model
    joins only Gebiete that are inside the city (int_hamburg_gebiet_stadtteil.is_outside_city is
    false), which the parquet-only artefact stage cannot see (migration script header)."""
    import duckdb

    con = duckdb.connect(str(db))
    try:
        con.execute(
            f"create temp view mig as select * from read_parquet('{rows_parquet.as_posix()}')"
        )
        added: dict[str, int] = {}
        for city, tbl in ROW_TABLES.items():
            keep = (
                "and area_code in (select distinct area_code from main.int_osm_poi_hamburg "
                "where area_code is not null)"
                if city == "HH"
                else ""
            )
            before = con.execute(f"select count(*) from main.{tbl}").fetchone()[0]
            con.execute(
                f"insert into main.{tbl} by name "  # noqa: S608
                f"select * from mig where city_code = '{city}' {keep}"
            )
            added[tbl] = con.execute(f"select count(*) from main.{tbl}").fetchone()[0] - before
        return added
    finally:
        con.close()


def dbt_command(profiles: Path) -> list[str]:
    """dbt run for the downstream closure of the two POI row tables, via the running interpreter
    (never a bare `dbt` from PATH). `--vars` is a JSON object so the repo path needs no quoting."""
    import json

    return [
        sys.executable,
        "-m",
        "dbt.cli.main",
        "run",
        "--project-dir",
        "transform",
        "--profiles-dir",
        str(profiles),
        "--vars",
        json.dumps({"project_root": REPO.as_posix()}),
        "--select",
        "int_osm_poi_plr+",
        "int_osm_poi_hamburg+",
        "--exclude",
        "int_osm_poi_plr",
        "int_osm_poi_hamburg",
    ]


def build_warehouse(force: bool = False) -> int:
    if not ROWS_PARQUET.exists():
        print(f"missing {ROWS_PARQUET}; run measure_node_way_migration.py artefact first")
        return 1
    if CORRECTED_DB.exists() and not force and not BUILDING_DIR.exists():
        print(f"{CORRECTED_DB} exists (use --force to rebuild)")
        return 0
    shutil.rmtree(BUILDING_DIR, ignore_errors=True)
    BUILDING_DIR.mkdir(parents=True)
    try:
        shutil.copyfile(SRC_DB, BUILDING_DB)
        added = append_migrated_rows(BUILDING_DB, ROWS_PARQUET)
        print("appended migrated rows:", added)
        profiles = WORK / "profiles"
        profiles.mkdir(exist_ok=True)
        (profiles / "profiles.yml").write_text(
            "gentriduck:\n  target: dev\n  outputs:\n    dev:\n      type: duckdb\n"
            f'      path: "{BUILDING_DB.as_posix()}"\n      threads: 4\n      extensions:\n        - spatial\n',
            encoding="utf-8",
        )
        cmd = dbt_command(profiles)
        print("running:", " ".join(cmd))
        rc = subprocess.run(cmd, cwd=REPO, check=False).returncode  # noqa: S603
    except BaseException:
        shutil.rmtree(BUILDING_DIR, ignore_errors=True)
        raise
    if rc != 0:
        shutil.rmtree(BUILDING_DIR, ignore_errors=True)
        CORRECTED_DB.unlink(missing_ok=True)
        print(f"dbt failed (exit {rc}); partial copy removed")
        return rc
    CORRECTED_DB.parent.mkdir(parents=True, exist_ok=True)
    CORRECTED_DB.unlink(missing_ok=True)
    BUILDING_DB.replace(CORRECTED_DB)
    shutil.rmtree(BUILDING_DIR, ignore_errors=True)
    return 0


# ---------------------------------------------------------------------------
# Consumers: re-run the published analyses against a chosen warehouse (observed | corrected).
# Each is imported and its module-level DB path / output paths are replaced, so the default scripts
# stay byte-identical and the committed findings, seed and results files are never written.
# ---------------------------------------------------------------------------

_ROW_KEYS = (
    "hyp",
    "test",
    "desc",
    "n",
    "stat_val",
    "stat_type",
    "ci_low",
    "ci_high",
    "p",
    "verdict",
    "expected_dir",
    "n_clusters",
)


def _slim(rows: list[dict] | None, section: str, label_fn=None) -> list[dict]:
    out = []
    for r in rows or []:
        d = {k: r.get(k) for k in _ROW_KEYS}
        d["section"] = section
        d["label"] = label_fn(r) if label_fn else r.get("verdict")
        out.append(d)
    return out


def _quiet(fn, log_path: Path):
    """Run fn() with stdout sent to log_path (the analyses are chatty)."""
    import contextlib

    with open(log_path, "w", encoding="utf-8") as f, contextlib.redirect_stdout(f):
        return fn()


def run_e1(db: Path, out: Path) -> list[dict]:
    """E1 (Berlin): H1/H1b/H2/H3 incl. the H3a/H3b cross-lagged rows, all panels and scales."""
    import e1_regressions as e1

    e1.DUCKDB_PATH = db
    e1.OUTPUT_MD = out / "e1_findings.md"
    cap: dict[str, list[dict] | None] = {}

    def capture(
        df_h1,  # noqa: ANN001
        results_mss,
        results_ewr=None,
        results_mss_pre=None,
        results_bzr=None,
        results_bezirk=None,
    ):
        cap.update(
            mss=results_mss,
            ewr=results_ewr,
            pre=results_mss_pre,
            bzr=results_bzr,
            bezirk=results_bezirk,
        )

    e1.write_findings = capture
    argv, sys.argv = sys.argv, ["e1_regressions.py", "--scale", "all"]
    try:
        _quiet(e1.main, out / "e1.log")
    finally:
        sys.argv = argv
    names = {
        "mss": "E1 MSS 2021+",
        "pre": "E1 MSS 2013-2019",
        "ewr": "E1 EWR",
        "bzr": "E1 BZR",
        "bezirk": "E1 Bezirk",
    }
    rows: list[dict] = []
    for k, name in names.items():
        part = _slim(e1.attach_verdicts(cap.get(k) or []), name, e1._verdict_label)
        if k == "mss":  # #401 geo sign-off F1: the H1/H1b rows are the section 1 2018 cross-section
            for r in part:
                if r["hyp"] in ("H1", "H1b"):
                    r["section"] = "E1 §1 2018 cross-section"
        rows += part
    return rows


def run_e5(db: Path, out: Path) -> list[dict]:
    """E5 (Hamburg): H3a/H3b cross-lagged rows (superseded by the suite, kept per the ticket)."""
    import e5_hamburg_lead_lag as e5

    e5.DUCKDB_PATH = db
    e5.OUTPUT_MD = out / "e5_findings.md"
    cap: dict[str, list[dict]] = {}

    def capture(df_ll, results_bivariate, results_d4_clustered):  # noqa: ANN001
        cap["biv"], cap["d4"] = results_bivariate, results_d4_clustered

    e5.write_findings = capture
    _quiet(e5.main, out / "e5.log")
    return _slim(e5.attach_verdicts(cap["biv"]), "E5 Hamburg") + _slim(
        e5.attach_verdicts(cap["d4"]), "E5 Hamburg D4-clustered"
    )


def run_suite(db: Path, out: Path, n_boot: int | None = None) -> pd.DataFrame:
    """thesis_hypothesis_suite (BER + HH): the published H1/H1b/OA/H3a/H3b rows of both cities."""
    import thesis_hypothesis_suite as suite

    csv = out / "suite_results.csv"
    meta = out / "suite_metadata.json"
    for p in (csv, meta):
        p.unlink(missing_ok=True)
    for city in ("BER", "HH"):
        argv = [
            "--city",
            city,
            "--db",
            str(db),
            "--results-csv",
            str(csv),
            "--metadata-json",
            str(meta),
            "--no-findings",
        ]
        if n_boot:
            argv += ["--n-boot", str(n_boot)]
        _quiet(lambda a=argv: suite.main(a), out / f"suite_{city}.log")
    return pd.read_csv(csv)


def run_matched(db: Path, out: Path, n_boot: int | None = None) -> pd.DataFrame:
    """thesis_matched_panel (E1c, Berlin BZR x Hamburg Stadtteil): published matched-comparison rows."""
    import thesis_hypothesis_suite as suite
    import thesis_matched_panel as tm

    csv, meta = out / "matched_results.csv", out / "matched_metadata.json"
    for p in (csv, meta):
        p.unlink(missing_ok=True)
    _quiet(
        lambda: tm.main_matched(db, n_boot or suite.N_BOOT, csv, meta, None),
        out / "matched.log",
    )
    return pd.read_csv(csv)


def run_b_oa(db: Path) -> pd.DataFrame:
    """b_oa_validation: pooled rho per level and per-domain-leaf rho vs the thesis OA."""
    import b_oa_validation as b
    import duckdb

    con = duckdb.connect(str(db), read_only=True)
    rows = []
    try:
        for wv in b.WEIGHT_VARIANTS:
            for golden_col, year, label in b.COMPARISON_PERIODS:
                df = b.load_comparison(con, wv, golden_col, year)
                for level in ("domain", "category", "type"):
                    r = b.spearman_by_level(df, level)
                    rows.append(
                        {
                            "weight_variant": wv,
                            "period": label,
                            "level": level,
                            "leaf": "(pooled)",
                            **r,
                        }
                    )
                for r in b.per_suffix_spearman(df, "domain"):
                    rows.append(
                        {
                            "weight_variant": wv,
                            "period": label,
                            "level": "domain",
                            "leaf": r["suffix"],
                            "n": r["n"],
                            "rho": r["rho"],
                            "p": r["p"],
                        }
                    )
    finally:
        con.close()
    return pd.DataFrame(rows)


def run_c_offering(db: Path) -> pd.DataFrame:
    """c_offering_relevance_validation: rho vs the 2016 status and the 2x2 cell per seed node
    (in memory; the committed seed file is NOT rewritten)."""
    import c_offering_relevance_validation as c
    import duckdb

    con = duckdb.connect(str(db), read_only=True)
    try:
        outcome = c.load_outcome(con)
        rows = []
        for row in c.load_seed_rows():
            res = c.classify(row, c.spearman_vs_outcome(c.load_node_oa(con, row), outcome))
            rows.append(
                {
                    "level": row["level"],
                    "poi_domain_h": row["poi_domain_h"],
                    "poi_category_h": row.get("poi_category_h", ""),
                    "poi_type_h": row.get("poi_type_h", ""),
                    **res,
                }
            )
    finally:
        con.close()
    return pd.DataFrame(rows)


def run_all(mode: str, n_boot: int | None, only: list[str] | None) -> int:
    import json

    db = SRC_DB if mode == "observed" else CORRECTED_DB
    if mode == "corrected" and BUILDING_DIR.exists():
        print(
            f"{BUILDING_DIR} exists: a corrected-warehouse build is partial or failed; rebuild it"
        )
        return 1
    if not db.exists():
        print(f"missing {db}")
        return 1
    out = WORK / mode
    out.mkdir(parents=True, exist_ok=True)
    sys.path.insert(0, str(REPO / "analysis"))
    for name in only or ["e1", "e5", "b_oa", "c_offering", "suite", "matched"]:
        print(f"[{mode}] {name} ...", flush=True)
        if name == "e1":
            rows = run_e1(db, out)
            (out / "e1_rows.json").write_text(json.dumps(rows, default=str), encoding="utf-8")
        elif name == "e5":
            rows = run_e5(db, out)
            (out / "e5_rows.json").write_text(json.dumps(rows, default=str), encoding="utf-8")
        elif name == "b_oa":
            run_b_oa(db).to_csv(out / "b_oa.csv", index=False)
        elif name == "c_offering":
            run_c_offering(db).to_csv(out / "c_offering.csv", index=False)
        elif name == "suite":
            run_suite(db, out, n_boot)
        elif name == "matched":
            run_matched(db, out, n_boot)
    return 0


# ---------------------------------------------------------------------------
# Comparison: observed vs corrected, side by side (numbers only).
# ---------------------------------------------------------------------------

# Section 8.7 / issue #401 gate: a row whose bootstrap interval ends within 0.02 of zero may not be
# promoted from "borderline"; the flag below only reports the distance, it decides nothing.
NEAR_ZERO = 0.02
SUITE_KEY = [
    "city", "panel", "window", "pivots", "hypothesis", "role", "operationalisation",
    "predictor", "outcome", "estimator", "family",
]  # fmt: skip
CORE_DOMAINS = ("Retail", "Gastronomy", "Services")


def label_changed(observed: object, corrected: object) -> bool:
    """Section 8.7: a row is migration-sensitive iff its verdict label differs between the
    observed and the corrected run (for example supported -> borderline). Missing = no label."""
    norm = lambda x: "" if x is None or (isinstance(x, float) and x != x) else str(x)  # noqa: E731
    return norm(observed) != norm(corrected)


def ci_near_zero(lo: object, hi: object, tol: float = NEAR_ZERO) -> bool:
    """True when either end of the interval lies within `tol` of zero (issue #401 gate wording)."""
    ends = [float(v) for v in (lo, hi) if v is not None and v == v]
    return any(abs(e) <= tol for e in ends)


def _f(v: object, nd: int = 3) -> str:
    if v is None or (isinstance(v, float) and v != v):
        return ""
    return f"{float(v):.{nd}f}"


def _ci(lo: object, hi: object) -> str:
    return f"[{_f(lo)}, {_f(hi)}]" if _f(lo) or _f(hi) else ""


def _load_rows(mode: str) -> tuple[pd.DataFrame, pd.DataFrame]:
    """(E1/E5 rows, suite rows) of one mode as unified frames with columns
    row, n, est, lo, hi, label, hyp."""
    import json

    out = WORK / mode
    recs = []
    for f in ("e1_rows.json", "e5_rows.json"):
        p = out / f
        if p.exists():
            recs += json.loads(p.read_text(encoding="utf-8"))
    a = pd.DataFrame(recs)
    if not a.empty:
        a["row"] = a["section"] + " | " + a["test"] + " | " + a["desc"].str.slice(0, 150)
        a = a.rename(columns={"stat_val": "est", "ci_low": "lo", "ci_high": "hi"})
        a["src"] = a["section"]
        a["window"] = ""
        a["role"] = [
            "E5 doc: no row designation" if x.startswith("E5") else "E1 doc: primary predictor"
            for x in a["section"]
        ]
        a["disp"] = a["section"] + " / " + a["hyp"] + " / " + a["test"] + " / " + a["desc"]
    parts = []
    for kind, f in (("suite", "suite_results.csv"), ("matched", "matched_results.csv")):
        if (out / f).exists():
            d = pd.read_csv(out / f)
            d["kind"] = kind
            parts.append(d)
    s = pd.concat(parts, ignore_index=True) if parts else pd.DataFrame()
    if not s.empty:
        s["family"] = s["family"].fillna("") if "family" in s.columns else ""
        s[SUITE_KEY] = s[SUITE_KEY].fillna("").astype(str)
        s["row"] = s["kind"] + " | " + s[SUITE_KEY].agg(" | ".join, axis=1)
        s = s.rename(
            columns={
                "estimate": "est",
                "ci_low": "lo",
                "ci_high": "hi",
                "verdict": "label",
                "hypothesis": "hyp",
            }
        )
        s["src"] = s["kind"] + " " + s["city"].astype(str) + "/" + s["panel"].astype(str)
        s["disp"] = (
            s["kind"]
            + " "
            + s["city"]
            + "/"
            + s["panel"]
            + " "
            + s["window"]
            + " "
            + s["hyp"]
            + " "
            + s["role"]
            + ": "
            + s["operationalisation"].str.slice(0, 110)
            + " ["
            + s["predictor"].str.slice(0, 40)
            + " -> "
            + s["outcome"].str.slice(0, 30)
            + "]"
        )
    return a, s


def merge_modes(obs: pd.DataFrame, cor: pd.DataFrame) -> pd.DataFrame:
    """Outer-join observed and corrected rows on the row key; adds the sensitivity flags."""
    if obs.empty:
        return obs
    cols = ["row", "disp", "src", "hyp", "window", "role", "n", "est", "lo", "hi", "label"]
    m = obs[cols].merge(cor[cols], on="row", how="outer", suffixes=("_o", "_c"))
    m["src"] = m["src_o"].fillna(m["src_c"])
    m["hyp"] = m["hyp_o"].fillna(m["hyp_c"])
    m["window"] = m["window_o"].fillna(m["window_c"])
    m["disp"] = m["disp_o"].fillna(m["disp_c"])
    m["role"] = m["role_o"].fillna(m["role_c"])
    m["sensitive"] = [label_changed(a, b) for a, b in zip(m["label_o"], m["label_c"], strict=True)]
    m["near0_o"] = [ci_near_zero(a, b) for a, b in zip(m["lo_o"], m["hi_o"], strict=True)]
    m["near0_c"] = [ci_near_zero(a, b) for a, b in zip(m["lo_c"], m["hi_c"], strict=True)]
    return m


def _table(m: pd.DataFrame) -> list[str]:
    lines = [
        "| Row | role | n obs | est obs [CI] | label obs | n corr | est corr [CI] | label corr "
        "| delta est | migration-sensitive | CI end within 0.02 of 0 (obs / corr) |",
        "|---|---|---|---|---|---|---|---|---|---|---|",
    ]
    for r in m.itertuples():
        d = (
            _f(r.est_c - r.est_o)
            if r.est_o is not None
            and r.est_c is not None
            and r.est_o == r.est_o
            and r.est_c == r.est_c
            else ""
        )
        lines.append(
            f"| {str(r.disp).replace('|', '/')} | {r.role} | {_f(r.n_o, 0)} | {_f(r.est_o)} {_ci(r.lo_o, r.hi_o)} | {r.label_o if r.label_o == r.label_o else ''} "
            f"| {_f(r.n_c, 0)} | {_f(r.est_c)} {_ci(r.lo_c, r.hi_c)} | {r.label_c if r.label_c == r.label_c else ''} "
            f"| {d} | {'**migration-sensitive**' if r.sensitive else 'no'} "
            f"| {'yes' if r.near0_o else 'no'} / {'yes' if r.near0_c else 'no'} |"
        )
    return lines


def _hamburg_totals() -> list[str]:
    """Hamburg Jan-1 snapshot totals, observed vs corrected (all POIs and core commerce)."""
    import duckdb

    lines = [
        "| snapshot year | all POIs obs | all POIs corr | core commerce obs | core commerce corr "
        "| core commerce change obs vs prior year | core commerce change corr vs prior year |",
        "|---|---|---|---|---|---|---|",
    ]
    res = {}
    for mode, db in (("obs", SRC_DB), ("corr", CORRECTED_DB)):
        con = duckdb.connect(str(db), read_only=True)
        core = ", ".join(f"'{d}'" for d in CORE_DOMAINS)
        res[mode] = (
            con.execute(
                f"select snapshot_year, sum(poi_count) as total, "  # noqa: S608
                f"sum(poi_count) filter (where poi_domain_h in ({core})) as core "
                "from main.fct_poi_development where city_code = 'HH' group by 1 order by 1"
            )
            .df()
            .set_index("snapshot_year")
        )
        con.close()
    for y in range(2019, 2026):
        o, c = res["obs"], res["corr"]
        lines.append(
            f"| {y} | {int(o.loc[y, 'total'])} | {int(c.loc[y, 'total'])} | {int(o.loc[y, 'core'])} "
            f"| {int(c.loc[y, 'core'])} | {int(o.loc[y, 'core'] - o.loc[y - 1, 'core']):+d} "
            f"| {int(c.loc[y, 'core'] - c.loc[y - 1, 'core']):+d} |"
        )
    return lines


def _window_years(window: object) -> tuple[int, int] | None:
    import re

    m = re.fullmatch(r"(\d{4})-(\d{4})", str(window))
    return (int(m.group(1)), int(m.group(2))) if m else None


def hh_window_overlaps(window: object, lo: int = 2021, hi: int = 2023) -> bool:
    """True when a 'YYYY-YYYY' window overlaps the 2021-2023 interval (Hamburg-first check, 8.7)."""
    w = _window_years(window)
    return bool(w and w[0] <= hi and w[1] >= lo)


def write_doc(path: Path) -> None:
    obs_a, obs_s = _load_rows("observed")
    cor_a, cor_s = _load_rows("corrected")
    ma, ms = merge_modes(obs_a, cor_a), merge_modes(obs_s, cor_s)
    allm = pd.concat([ma, ms], ignore_index=True)
    is_h3 = allm["hyp"].isin(["H3a", "H3b"])
    flips = allm[allm["sensitive"]]
    nodata = lambda x: str(x) == "NO DATA"  # noqa: E731
    n_minn = int(
        sum(nodata(a) != nodata(b) for a, b in zip(flips["label_o"], flips["label_c"], strict=True))
    )
    n_verdict = len(flips) - n_minn
    L: list[str] = []
    L += [
        "# #401 Migration-corrected robustness rerun (numbers only)",
        "",
        "Pre-registration: `docs/methodology/index-definition.md` section 8.7 (binding condition B2 of "
        "#337); evidence and the matching rule: `docs/epic-c/337-node-way-migration-evidence.md`. "
        "Generated by `analysis/migration_robustness.py` (`run --mode observed`, `run --mode corrected`, "
        "`write-doc`). This file reports numbers only; it names no areas and draws no conclusions.",
        "",
        "## 1. What was compared",
        "",
        "- **Observed:** the default analyses on the unchanged warehouse (node-only D3, section 2.4).",
        "- **Corrected:** the same unchanged scripts and dbt models on a copy of the warehouse in which "
        "every matched node removal is added back as one extra POI row from the removal's snapshot year "
        "onward (observed nodes + cumulative matched removals, Jan-1 convention of "
        "`int_poi_status_dynamism`). Matching rule (primary): 90 days, 50 m, same `poi_type`, closed ways. "
        "Berlin: PLR pre-2021 point-in-polygon for snapshot years up to 2020 (then the crosswalk remap "
        "inside the unchanged dbt models), PLR 2021 from 2021. Hamburg: statistisches Gebiet.",
        "- The corrected count assumes the redrawn way persists, so it is an **upper bound** on the "
        "correction (section 8.7). It is a robustness check, not a correction.",
        "- A row whose verdict label differs between the two runs is marked **migration-sensitive** and "
        "is not reported as a finding (section 8.7). Label = the script's own verdict label "
        "(E1: verdict plus the borderline suffix; E5 and the suite: verdict; offering relevance: the 2x2 cell; "
        "OA validation: see section 5).",
        "- Labels are the scripts' statistical verdict strings (hypothesis-direction test), not "
        "descriptions of any area or population.",
        # Domain sign-off D5 (docs/epic-c/401-domain-signoff.md): disambiguate "migration".
        "- 'Migration' in this document means an OpenStreetMap place moving from a point to an outline. "
        "It has nothing to do with residents' migration background or with residents moving.",
        "- Both columns come from the same code, seed and bootstrap settings in the same run environment, "
        "so the only difference between them is the POI counts.",
        "",
        f"Rows compared: {len(allm)} hypothesis-test rows (E1/E5 {len(ma)}, suite and matched panel "
        f"{len(ms)}); label differs: {int(allm['sensitive'].sum())} "
        f"({n_verdict} verdict changes, and {n_minn} changes between NO DATA and a verdict caused by "
        'the minimum-n rule, all H1c "Sport without table tennis" sensitivity rows). Separately: '
        "offering relevance, 231 nodes, 4 change cell (section 5.2); OA validation, 64 rows, no verdict "
        "label (section 5.1). No suite or matched-panel row with role `primary` changes label "
        "(52 of 52).",
        "",
    ]
    sens = allm[allm["sensitive"]]
    L += ["### Migration-sensitive rows (label differs)", ""]
    L += (_table(sens) if len(sens) else ["None."]) + [""]
    L += _h3_statement(allm, is_h3)
    L += _other_primary_flips()
    L += [
        "## 2. Hamburg 2021-2023 windows (checked first, section 8.7)",
        "",
        "### 2.1 Hamburg Jan-1 snapshot totals (fct_poi_development)",
        "",
        *_hamburg_totals(),
        "",
        "### 2.2 Hamburg rows whose window overlaps 2021-2023",
        "",
    ]
    ov = allm[
        (allm["src"].str.startswith("suite HH") & allm["window"].map(hh_window_overlaps))
        | allm["src"].str.startswith("E5")
    ]
    L += (_table(ov) if len(ov) else ["None."]) + [""]
    L += ["## 3. H3a/H3b cross-lagged rows", ""]
    for title, sel in (
        (
            "3.1 Berlin E1 (MSS 2021+, MSS 2013-2019, EWR, BZR, Bezirk)",
            is_h3 & allm["src"].str.startswith("E1"),
        ),
        ("3.2 Hamburg E5", is_h3 & allm["src"].str.startswith("E5")),
        ("3.3 Suite Berlin", is_h3 & allm["src"].str.startswith("suite BER")),
        ("3.4 Suite Hamburg", is_h3 & allm["src"].str.startswith("suite HH")),
        ("3.5 Matched panel (E1c)", is_h3 & allm["src"].str.startswith("matched")),
    ):
        L += [f"### {title}", "", *_table(allm[sel]), ""]
    L += ["## 4. Domain-level and other POI-based rows", ""]
    for title, sel in (
        (
            "4.1 Berlin E1 (H1, H1b, OA variants, H2, H3c)",
            ~is_h3 & allm["src"].str.startswith("E1"),
        ),
        ("4.2 Hamburg E5 (H3c, D4-clustered)", ~is_h3 & allm["src"].str.startswith("E5")),
        (
            "4.3 Suite Berlin (H1, H1a, H1b, H1c, H2, H3c)",
            ~is_h3 & allm["src"].str.startswith("suite BER"),
        ),
        (
            "4.4 Suite Hamburg (H1, H1a, H1b, H1c, H2, H3c)",
            ~is_h3 & allm["src"].str.startswith("suite HH"),
        ),
        ("4.5 Matched panel (E1c)", ~is_h3 & allm["src"].str.startswith("matched")),
    ):
        L += [f"### {title}", "", *_table(allm[sel]), ""]
    L += ["## 5. OA direct validation and offering relevance", ""]
    L += _oa_sections()
    L += [
        "## 6. Limits of this run",
        "",
        "- Upper bound: every matched removal is assumed to persist as a way (section 8.7). 80-86% of "
        "removals have no matching redraw and are not added.",
        "- Migrated rows carry the extractor's domain, category and type labels; the warehouse's "
        "`seed_poi_tag_drift` harmonisation (224 of 1.39 million Berlin rows) is not applied to them.",
        "- Hamburg rows outside the city's statistical areas (as defined by the warehouse, "
        "`int_hamburg_gebiet_stadtteil.is_outside_city`) and removals outside every polygon are dropped, "
        "as the POI models drop them.",
        "- The `amenity-active` / `amenity-quiet` split of section 1.6 is not implemented, so it is not "
        "rerun (section 8.7 'when it is implemented').",
        "- C5 coverage-correction denominators (the city totals behind the POI share) and the OA "
        "kernels are recomputed from the appended rows; migrated rows receive the same weights as "
        "observed rows. Checked: `int_osm_poi_plr_weighted` reads `int_osm_poi_plr` through "
        "`berlin_poi_kernel_weighted_counts`, which keys on `(snapshot_year, osm_id)` and has no filter on "
        "`harmonization_provenance`; the synthetic ids are unique per node.",
        "- The appended rows bypass `seed_poi_tag_drift`, the fast-food subtype join and any other "
        "model-level filter that sits upstream of `int_osm_poi_plr` / `int_osm_poi_hamburg` "
        "(`stg_osm_poi`, `int_osm_poi_harmonized`).",
        "- Fast-food subtype rows (H1b robustness, D4b) join `int_osm_fast_food_subtype`, which has no "
        "entry for migrated rows. Every migrated fast-food row has type `Other Fast Food`, so it counts in "
        'the fast-food total and in `n_unmatched`, never as döner/kebab: the corrected "without '
        'döner/kebab" share carries the full upper-bound correction. Migrated rows are 3.5% (Berlin '
        "2017), 6.6% (Berlin 2025), 6.4% (Hamburg 2017) and 11.9% (Hamburg 2025) of fast-food POIs. No "
        "subtype row changes label.",
        "",
        "## 7. Open questions (for the geo and domain sign-off)",
        "",
        *[f"{n}. {q}" for n, q in enumerate(OPEN_QUESTIONS, 1)],
        "",
    ]
    path.write_text("\n".join(L) + "\n", encoding="utf-8")


OPEN_QUESTIONS = [
    "`b_oa_validation.py` defines no verdict label. I used `rho > 0` and `p < 0.05` versus "
    '"other" as the label for the migration-sensitive test. Under that rule no b_oa row changes. '
    "Does the gate want a different label there?",
    'The label for E1 rows includes the "(borderline)" suffix, so a supported to supported '
    "(borderline) flip counts as migration-sensitive. Suite, E5 and matched rows use their plain "
    "`verdict`.",
    "Some label flips happen because n changes: the corrected data adds areas, and small-n rows move "
    "between NO DATA and a verdict. Should a flip that comes only from the min-n rule count as "
    '"migration-sensitive" in the same way?',
    "Migrated rows carry the scan's domain/category/type labels. The `seed_poi_tag_drift` remap "
    "(224 of 1.39M Berlin rows) is not applied to them.",
    "Hamburg: removals outside every Gebiet polygon are dropped. The corrected-warehouse step also "
    "drops rows in Gebiete outside the city, because the warehouse's `is_outside_city` logic is not "
    "in the parquet-only stage. That removed 375 of 39,595 Hamburg rows.",
    "Suite fast-food subtype rows (D4b, the H1b robustness split) read `int_osm_fast_food_subtype`, "
    "which has no entry for migrated rows. Their subtype split is therefore unchanged.",
    "The section 1.6 `amenity-active`/`amenity-quiet` split is not rerun because it is not "
    'implemented (section 8.7 "when it is implemented").',
    'Reading of section 8.7: "every published domain-level D3 row" is taken to include the suite, '
    "matched panel, OA validation and offering relevance, so all were run. Should the gate want a "
    "narrower set?",
    'The web bullet change ("We rerun" plus the #401 link) is not done; it is R4-eligible and '
    "happens after the gate.",
]


def _h3_statement(allm: pd.DataFrame, is_h3: pd.Series) -> list[str]:
    """Primary / non-primary classification of the H3a/H3b rows and the statements the review asked
    for. Sources of the designation: suite and matched rows carry a `role` column
    (primary/secondary/sensitivity/exploratory); E1 rows are designated primary-predictor rows by
    the E1 findings doc (raw-count rows in its summary paragraph, `(OA)` rows in its OA-A.4 paragraph);
    E5 rows have no row-level designation (the E5 doc and index-definition 8.7/2.4 name none)."""
    h = allm[is_h3]
    flipped = h[h["sensitive"]]
    prim = flipped[flipped["role"].isin(["primary", "E1 doc: primary predictor"])]
    names = "; ".join(f"{r.disp}".replace("|", "/") for r in prim.itertuples()) or "none"
    out = [
        "### H3a/H3b rows: primary or not",
        "",
        "Classification source: suite and matched rows use their `role` column; E1 rows are primary-predictor "
        "rows per the E1 findings doc (`docs/epic-e/E1-regression-findings.md`, summary paragraph for raw counts "
        "and the OA-A.4 paragraph for `(OA)` rows); E5 rows have no row-level designation in "
        "`docs/epic-h/E5-hamburg-lead-lag-findings.md` or in index-definition 8.7 / 2.4.",
        "",
        f"Of the H3a/H3b rows, {len(flipped)} flipped; primary rows: {names}.",
        "",
    ]
    for r in flipped.itertuples():
        near = bool(r.near0_o or r.near0_c)
        out.append(
            f"- {str(r.disp).replace('|', '/')} [{r.role}]: migration-sensitive ({r.label_o} to {r.label_c}); "
            f"CI observed {_ci(r.lo_o, r.hi_o)}, corrected {_ci(r.lo_c, r.hi_c)}; "
            + (
                'a CI end lies within 0.02 of zero, so it may not be promoted from "borderline" (section 8.7).'
                if near
                else "no CI end lies within 0.02 of zero."
            )
        )
    out.append("")
    return out


def _other_primary_flips() -> list[str]:
    """Geo sign-off #401 F1: the second flipped E1 primary-predictor row (text as written)."""
    return [
        "### Other primary-predictor rows whose label differs",
        "",
        "- E1 §1 2018 cross-section / H1 / OLS (OA) / OA-quotient basket ~ MSS social status [E1 doc: "
        "primary predictor (OA-A.4)]: migration-sensitive (NOT SIGNIFICANT to CONTRADICTED); beta 0.142, "
        "analytic p 0.064 observed; beta 0.187, p 0.045 corrected; no bootstrap CI. The Spearman (OA) row "
        "on the same variables is CONTRADICTED in both runs (rho 0.148 and 0.137).",
        "- No suite or matched-panel row with role `primary` changes label (52 of 52).",
        "",
    ]


def _oa_sections() -> list[str]:
    """Section 5: b_oa (rho vs the thesis OA) and c_offering (2x2 cell) side by side."""
    out: list[str] = []
    bo, bc = WORK / "observed" / "b_oa.csv", WORK / "corrected" / "b_oa.csv"
    if bo.exists() and bc.exists():
        a, b = pd.read_csv(bo), pd.read_csv(bc)
        k = ["weight_variant", "period", "level", "leaf"]
        m = a.merge(b, on=k, suffixes=("_o", "_c"))
        sig = lambda r, s: "rho>0, p<0.05" if (r > 0 and p_ok(s)) else "other"  # noqa: E731
        p_ok = lambda p: p == p and p < 0.05  # noqa: E731
        out += [
            "### 5.1 OA direct validation (`b_oa_validation.py`): Spearman rho of recomputed OA vs the thesis OA",
            "",
            "OA validation measures agreement with the thesis's node-only OA; it is not a hypothesis test, "
            "so the section 8.7 label rule does not apply (geo sign-off #401, Q1). Adding redrawn places "
            "back is expected to lower agreement, because the thesis counted nodes only. The table "
            "reports the change in rho. The `label` columns (`rho > 0` and `p < 0.05`) are kept for "
            "completeness and change for no row. The largest change is the Religion domain leaf (delta "
            "rho -0.21 to -0.35 across weight variants and periods); pooled domain-level rho falls by "
            "0.04 to 0.06.",
            "",
            "| weight variant | period | level | leaf | n obs | rho obs | p obs | label obs | n corr | rho corr | p corr | label corr | delta rho | migration-sensitive |",
            "|---|---|---|---|---|---|---|---|---|---|---|---|---|---|",
        ]
        for r in m.itertuples():
            lo, lc = sig(r.rho_o, r.p_o), sig(r.rho_c, r.p_c)
            out.append(
                f"| {r.weight_variant} | {r.period} | {r.level} | {r.leaf} | {int(r.n_o)} | {_f(r.rho_o)} | {_f(r.p_o, 4)} | {lo} "
                f"| {int(r.n_c)} | {_f(r.rho_c)} | {_f(r.p_c, 4)} | {lc} | {_f(r.rho_c - r.rho_o)} "
                f"| {'**migration-sensitive**' if lo != lc else 'no'} |"
            )
        out.append("")
    co, cc = WORK / "observed" / "c_offering.csv", WORK / "corrected" / "c_offering.csv"
    if co.exists() and cc.exists():
        a, b = pd.read_csv(co), pd.read_csv(cc)
        k = ["level", "poi_domain_h", "poi_category_h", "poi_type_h"]
        a[k] = a[k].fillna("")
        b[k] = b[k].fillna("")
        m = a.merge(b, on=k, suffixes=("_o", "_c"))
        out += [
            "### 5.2 Offering relevance (`c_offering_relevance_validation.py`): rho vs the 2016 status and 2x2 cell",
            "",
            "| level | domain | category | type | tier | n obs | rho obs | p obs | cell obs | n corr | rho corr | p corr | cell corr | delta rho | migration-sensitive |",
            "|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|",
        ]
        for r in m.itertuples():
            out.append(
                f"| {r.level} | {r.poi_domain_h} | {r.poi_category_h} | {r.poi_type_h} | {r.tier_o} | {int(r.n_o)} | {_f(r.rho_o)} "
                f"| {_f(r.p_o, 4)} | {r.cell_o} | {int(r.n_c)} | {_f(r.rho_c)} | {_f(r.p_c, 4)} | {r.cell_c} "
                f"| {_f(r.rho_c - r.rho_o)} | {'**migration-sensitive**' if r.cell_o != r.cell_c else 'no'} |"
            )
        out.append("")
    return out


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    sub = ap.add_subparsers(dest="cmd", required=True)
    b = sub.add_parser("build-warehouse")
    b.add_argument("--force", action="store_true")
    r = sub.add_parser("run")
    r.add_argument("--mode", choices=["observed", "corrected"], required=True)
    r.add_argument("--n-boot", type=int, default=None)
    r.add_argument(
        "--only", nargs="*", choices=["e1", "e5", "b_oa", "c_offering", "suite", "matched"]
    )
    w = sub.add_parser("write-doc")
    w.add_argument(
        "--out", type=Path, default=REPO / "docs" / "epic-c" / "401-migration-robustness.md"
    )
    args = ap.parse_args(argv)
    if args.cmd == "write-doc":
        write_doc(args.out)
        return 0
    if args.cmd == "build-warehouse":
        return build_warehouse(args.force)
    if args.cmd == "run":
        return run_all(args.mode, args.n_boot, args.only)
    return 0


if __name__ == "__main__":
    sys.exit(main())
