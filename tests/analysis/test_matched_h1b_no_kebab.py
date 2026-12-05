"""#400: the matched-panel H1b "without doner/kebab-type outlets" row.

Pre-registration: docs/epic-c/366-design-consult.md (geo-DS pre-registration and the matched-set
clarification); domain constraints D1, D3, D5a, D5d and the maintainer's D1a decision in
docs/epic-c/366-domain-signoff.md. The warehouse is faked: these tests pin the wiring (gate,
matched set, no area-level output, no diagnostic value in any output), not the numbers.
"""

from __future__ import annotations

import json
import re
from types import SimpleNamespace

import numpy as np
import pandas as pd
import pytest

from analysis import thesis_matched_panel as M

S = M.S  # the module object the matched panel itself imports (same one patched below)

BANNED = re.compile(
    r"\b(?:turkish|arab|migrant|ethnic)", re.IGNORECASE
)  # D5d; word start, not "comparable"
N_UNITS = 40


def _frames(coverage: float = 0.75, seed: int = 3):
    rng = np.random.default_rng(seed)
    units = [f"U{i:02d}" for i in range(N_UNITS)]
    # two children per unit; counts live on the children and are summed to the unit
    child_unit = {f"{u}a": u for u in units} | {f"{u}b": u for u in units}
    rows = []
    for c in child_unit:
        ff = int(rng.integers(3, 12))
        dom = ff + int(rng.integers(8, 30))
        tagged = int(round(ff * coverage))
        doner = int(rng.integers(0, max(2, tagged // 2)))
        rows.append(
            dict(
                area_code=c,
                snapshot_year=2025,
                dom_n=dom,
                ff_n=ff,
                n_doner=doner,
                n_untagged=ff - tagged,
                n_tagged=tagged,
                n_qual_only=int(rng.integers(0, 2)),
                n_unmatched=0,
            )
        )
    counts = pd.DataFrame(rows)
    unit = (
        counts.assign(area_code=counts["area_code"].map(child_unit))
        .groupby(["area_code", "snapshot_year"], as_index=False)
        .sum(numeric_only=True)
    )
    x = S.SuiteRun._lq_x(unit, pd.Series(units), None)
    fr = pd.DataFrame(
        {
            "K": rng.normal(size=N_UNITS) + 0.4 * np.nan_to_num(x),
            f"oa_cat:{M.FASTFOOD_KEY}": x,
            f"flag_cat:{M.FASTFOOD_KEY}": ~np.isfinite(x),
        },
        index=pd.Index(units, name="unit"),
    )
    return fr, counts, child_unit


def _builder(fr, child_unit, coverage: float, monkeypatch):
    groups = pd.DataFrame(
        {g: [f"b{i % 8}" for i in range(N_UNITS)] for g in ("k24", "k16", "k36", "iid", "bezirk")},
        index=fr.index,
    )
    gr = SimpleNamespace(city="BER", poi_parent=child_unit)
    b = M.Builder.__new__(M.Builder)
    b.gr, b.v = gr, SimpleNamespace(construct="core")
    b.lab = "3m"
    b.out_k = "K_3m_2025"
    b.con, b.boot, b.h1b_meta = object(), M.Bootstrapper(60), None
    cov_df = pd.DataFrame(
        {"cuisine_tag_coverage": [coverage]}, index=pd.Index([2025], name="snapshot_year")
    )
    cov_meta = {
        2025: dict(
            n_fast_food=300, n_tagged=int(300 * coverage), n_doner_kebab=40, coverage=coverage
        )
    }
    monkeypatch.setattr(S, "_mapping_sha_check", lambda: "2932d7a8c")
    monkeypatch.setattr(S, "_load_cuisine_coverage", lambda con, city: (cov_df, cov_meta))
    return b, groups


def test_no_connection_is_not_testable_row_not_a_crash():
    b = M.Builder.__new__(M.Builder)
    b.gr = SimpleNamespace(city="BER")
    b.out_k = "K_3m_2025"
    b.con, b.boot, b.h1b_meta = None, None, None
    b.spec = lambda hyp, op, est, **kw: M.Builder.spec(b, hyp, op, est, **kw)
    spec, design = b._no_kebab_row(pd.DataFrame(), pd.DataFrame())
    assert design is None and spec["op"] == S.H1B_ROW_LABEL
    assert b.h1b_meta["verdict"] == "not testable"
    assert "no warehouse connection" in spec["notes"][0]


def test_coverage_below_60_percent_at_the_h1_snapshot_is_not_testable(monkeypatch):
    fr, _counts, child_unit = _frames(coverage=0.5)
    b, groups = _builder(fr, child_unit, 0.5, monkeypatch)
    b.spec = lambda hyp, op, est, **kw: M.Builder.spec(b, hyp, op, est, **kw)
    spec, design = b._no_kebab_row(fr, groups)
    assert design is None
    assert b.h1b_meta["verdict"] == "not testable"
    assert "60%" in spec["notes"][0]


def test_row_is_gated_on_the_matched_set_with_aggregate_only_output(monkeypatch, capsys):
    fr, counts, child_unit = _frames(coverage=0.75)
    b, groups = _builder(fr, child_unit, 0.75, monkeypatch)
    b.spec = lambda hyp, op, est, **kw: M.Builder.spec(b, hyp, op, est, **kw)
    b._guard = lambda *a, **k: None
    b.con = SimpleNamespace()
    monkeypatch.setattr(S, "_load_ff_counts", lambda con, shim, years: counts)
    spec, design = b._no_kebab_row(fr, groups)
    m = b.h1b_meta
    assert spec["op"] == S.H1B_ROW_LABEL and spec["role"] == "sensitivity"
    assert m["verdict"] in {"PASS", "FAIL", "uninformative", "not comparable", "not testable"}
    # the row's design is the without-format rho on S: n equals the matched-set n
    res = b.boot.infer(design)
    assert res["n"] == m["n_matched"] <= m["n_full"]
    # the gated d is rho_without(S) - rho_full(S), as in the suite
    assert m["d"] == pytest.approx(m["rho_without"] - m["rho_full"])
    # unit counts were summed over the panel's own child -> unit map
    assert m["coverage_by_snapshot"][2025]["n_doner_kebab"] == 40
    # D5a: no per-area vector anywhere in the metadata; D5d: no banned word in notes or metadata
    blob = json.dumps(S._json_clean(m), ensure_ascii=False)
    assert not BANNED.search(blob) and not BANNED.search(" ".join(spec["notes"]))
    assert not any(u in blob for u in fr.index[:3])
    # D1a: the diagnostic is log-only; no value or key reaches metadata or notes
    assert "diag" not in blob and "diag" not in " ".join(spec["notes"])
    assert "diag_cuisine_tag_ambiguity_upper" in capsys.readouterr().out


def test_findings_block_reuses_the_suite_text_and_is_city_scoped():
    m = {
        "verdict": "PASS",
        "snapshot": 2025,
        "mapping_sha": "2932d7a8c",
        "n_matched": 130,
        "n_full": 143,
        "n_without": 131,
        "rho_full": 0.2,
        "rho_without": 0.18,
        "d": -0.02,
        "d_unmatched": -0.03,
        "bound_all_rho": 0.1,
        "bound_all_d": -0.1,
        "reasons": [],
        "stability": [],
        "spatial_missingness": [],
        "coverage_by_snapshot": {"2025": {"coverage": 0.8}},
        "primary_snapshots": [],
    }
    text = "\n".join(S._h1b_robustness_md({"Berlin matched": m}, "BER", matched=True))
    assert "matched units" in text and "2021 Berlin boundaries" not in text
    assert not BANNED.search(text)
    assert "does not change beyond the pre-registered tolerance" in text


def test_h1b_evaluate_is_the_one_shared_matched_set_rule():
    areas = pd.Series([f"A{i}" for i in range(30)])
    rng = np.random.default_rng(0)
    cy = pd.DataFrame(
        {
            "area_code": areas,
            "ff_n": rng.integers(2, 9, 30),
            "dom_n": rng.integers(12, 40, 30),
            "n_doner": rng.integers(0, 3, 30),
            "n_untagged": rng.integers(0, 3, 30),
            "n_qual_only": 0,
        }
    )
    y = rng.normal(size=30)
    seen = []

    def rho(x):
        x = np.asarray(x, float)
        seen.append(int(np.isfinite(x).sum()))
        k = np.isfinite(x)
        return {"estimate": float(np.corrcoef(x[k], y[k])[0, 1]), "n": int(k.sum())}

    ev = S.h1b_evaluate(cy, areas, rho)
    assert ev["full_s"]["n"] == ev["without_s"]["n"]
    # the bound is restricted to S and may lose further areas on its own reduced base
    assert ev["bound_s"]["n"] <= ev["full_s"]["n"]
    assert ev["verdict"]["d"] == pytest.approx(
        ev["without_s"]["estimate"] - ev["full_s"]["estimate"]
    )
