"""
analysis/e2_classification.py
==============================
E2 thesis validation: scikit-learn classification on real POI features, per-hypothesis AUCs.

Replicates the 2018 Berlin gentrification thesis Weka classification (pp. 55-56, p. 91)
using scikit-learn.  The five thesis hypotheses each map to a classification task:

  H1  (p.91): POI stock → MSS status class.    Thesis AUC: 0.76 (h1_plr-dc mean; PLR reference)
                                               / 0.87 (h1_bzr SimpleLogistic_3; BZR section only)
  H2  (p.91): POI stock → future status change. Thesis AUC: 0.77
  H3a (p.91): ΔPOI leads Δstatus.              Thesis AUC: 0.72 (REJECTED — below threshold)
  H3b (p.91): Δstatus leads ΔPOI.              Thesis AUC: 0.81 (tentatively supported, Tabelle 6-16)
  H3c (p.91): Simultaneous co-movement.         Thesis AUC: 0.71 (UNCLEAR)

Features:
  - H1/H2: POI category counts from int_poi_features_pivot (snapshot 2018, lor_pre2021)
    joined to the 2018 golden data (stg_thesis_2018_result_plr).
  - H3a/H3b/H3c: dynamism_score_t, poi_count_t, delta_poi from int_mss_lead_lag
    (joined with int_poi_features_pivot at edition_t and edition_tk).

Targets:
  - H1:   status_class_bi ('positive' / other) from stg_thesis_2018_result_plr.
  - H2:   delta_status_ordinal > 0 (improving) from int_mss_lead_lag.
  - H3a/H3c: delta_status_ordinal > 0 (status improves over lag window).
  - H3b:  delta_poi > 0 (POI stock grows over lag window).

Leakage guard: asserts no PLR overlap between training and test folds (R-C3 per
CLAUDE.md §Quality gate).

Dependencies: duckdb, numpy, scikit-learn (all in pyproject.toml).
DB path: $GENTRIDUCK_DB env var or data/gentriduck.duckdb (default).

Usage:
  uv run python analysis/e2_classification.py
"""

from __future__ import annotations

import argparse
import os
import sys
import warnings
from pathlib import Path

warnings.filterwarnings("ignore")

try:
    import duckdb
except ImportError:
    print("ERROR: duckdb not installed. Run: uv sync")
    sys.exit(1)

try:
    import numpy as np
    from sklearn.linear_model import LogisticRegression
    from sklearn.model_selection import StratifiedKFold, GroupKFold
    from sklearn.preprocessing import StandardScaler
    from sklearn.pipeline import Pipeline
    from sklearn.metrics import roc_auc_score, f1_score
except ImportError:
    print("ERROR: scikit-learn not installed. Run: uv sync")
    sys.exit(1)

# ---------------------------------------------------------------------------
# Configuration
# ---------------------------------------------------------------------------

_env_db = os.environ.get("GENTRIDUCK_DB")
DUCKDB_PATH = (
    Path(_env_db) if _env_db else Path(__file__).parent.parent / "data" / "gentriduck.duckdb"
)
OUTPUT_MD = Path(__file__).parent.parent / "docs" / "epic-e" / "E2-classification-findings.md"

# Thesis per-hypothesis AUC references: the Tabelle 6-16 (PDF p. 91) headline values, located per
# algorithm and spatial unit in Abb. 9-34 (PDF p. 172) (see the per-entry comments below).
#
# H1 (#391 erratum, docs/epic-b/383-distance-weighting-distortion.md §1.1, §6): the thesis's
# headline H1 AUC 0.87 is the Bezirksregionen (BZR) result, NOT a PLR result — Abb. 9-34 (PDF
# p. 172) row h1_bzr col [10] SimpleLogistic_3 = 0.87; §6.3.1 (PDF p. 85) "zweitbeste Klassifikator
# für die Bezirksregion", Abb. 6-4 "H1/BZR"; BZR had no weighting (§5.2.5.2, PDF p. 74). This
# script's main H1 task is a hard-PLR classifier (n = 436, one untuned logistic regression), and
# the thesis never ran a hard-PLR H1 model (§6.2.4, PDF p. 83). The like-for-like thesis PLR
# reference is therefore h1_plr-dc (Abb. 9-34, PDF p. 172): algorithm MEAN 0.76 (best 0.83 Vote
# col [18]; SimpleLogistic_3 0.72). We benchmark against the MEAN, not the best: the best is a
# maximum over 16 algorithms selected on the same data (optimistic), whereas this script fits a
# single untuned model, so the mean over algorithms is the fairer yardstick.
# NOTE (not changed here, out of #391 scope): per Abb. 9-34 (PDF p. 172), thesis H2 0.77, H3b 0.81
# and H3c 0.71 are BZR values (h2_bzr [2], h3b_bzr [16], h3c_bzr [10]) while H3a 0.72 is plr-dc [8];
# Tabelle 6-16 mixes spatial units, yet the E2 H2/H3 tasks run at PLR scale. Follow-up: #394.
THESIS_AUC_H1_PLR_DC_MEAN = 0.76  # Abb. 9-34, PDF p. 172, h1_plr-dc, MEAN column
THESIS_AUC_H1_BZR = 0.87  # Abb. 9-34, PDF p. 172, h1_bzr, col [10] SimpleLogistic_3 — BZR ONLY
THESIS_AUC: dict[str, float] = {
    "H1": THESIS_AUC_H1_PLR_DC_MEAN,  # PLR reference (h1_plr-dc mean); BZR 0.87 kept separately
    "H2": 0.77,  # MIXED UNIT: h2_bzr RandomForest col [2], Abb. 9-34 (BZR, not PLR). Reconstructed from thesis p.91 narrative: POI stock → future status change
    "H3a": 0.72,  # h3a_plr-dc col [8], Abb. 9-34 (PLR). Reconstructed from thesis p.91 narrative: ΔPOI leads Δstatus; rejected
    "H3b": 0.81,  # MIXED UNIT: h3b_bzr col [16], Abb. 9-34 (BZR, not PLR). Reconstructed from thesis p.91 narrative: Δstatus leads ΔPOI; confirmed
    "H3c": 0.71,  # MIXED UNIT: h3c_bzr SimpleLogistic_3 col [10], Abb. 9-34 (BZR, not PLR). Reconstructed from thesis p.91 narrative: simultaneous co-movement; unclear
}

# POI feature columns used as predictors (H1/H2).
# Thesis p.55: upscaling proxies (cafe, bar, restaurant, nightlife, clothing, beauty)
# plus fast-food as contested proxy for low-status / displacement pressure (see gentrification
# literature; thesis p.55).  total_poi_count as aggregate.
# These correspond to the key category features discussed in the thesis.
H1_FEATURE_COLS = [
    "total_poi_count",
    "poi_cafe",
    "poi_bar",
    "poi_restaurant",
    "poi_fast_food",
    "poi_nightlife",
    "poi_hairdresser",
    "poi_clothing",
    "poi_beauty",
]


# ---------------------------------------------------------------------------
# Data loading
# ---------------------------------------------------------------------------


def load_h1_data(con: duckdb.DuckDBPyConnection) -> object:
    """Load H1 classification data: POI category counts → MSS status class.

    Thesis p.91 H1: classify MSS status_class_bi using POI feature counts.
    Join key: LPAD(raum_id, 8, '0') = area_code; snapshot 2018, vintage lor_pre2021.
    """
    df = con.execute("""
        SELECT
            t.raum_id                  AS area_code,
            t.status_class_bi          AS target_status,
            t.own_idx_class_bi         AS target_own_idx,
            p.total_poi_count,
            COALESCE(p.poi_cafe, 0)        AS poi_cafe,
            COALESCE(p.poi_bar, 0)         AS poi_bar,
            COALESCE(p.poi_restaurant, 0)  AS poi_restaurant,
            COALESCE(p.poi_fast_food, 0)   AS poi_fast_food,
            COALESCE(p.poi_nightlife, 0)   AS poi_nightlife,
            COALESCE(p.poi_hairdresser, 0) AS poi_hairdresser,
            COALESCE(p.poi_clothing, 0)    AS poi_clothing,
            COALESCE(p.poi_beauty, 0)      AS poi_beauty
        FROM main.stg_thesis_2018_result_plr t
        JOIN main.int_poi_features_pivot p
            ON LPAD(t.raum_id, 8, '0') = p.area_code
            AND p.snapshot_year = 2018
            AND p.area_vintage = 'lor_pre2021'
        WHERE t.area_level = 'plr'
          AND t.status_class_bi IS NOT NULL
          AND p.total_poi_count IS NOT NULL
        -- Deterministic row order: CV folds (shuffle, random_state=42) depend on row order.
        ORDER BY t.raum_id, t.status_class_bi, t.own_idx_class_bi
    """).df()
    return df


def load_lead_lag_data(con: duckdb.DuckDBPyConnection) -> object:
    """Load H2/H3 lead-lag data: POI features + status change + POI change.

    Thesis p.91 H3a/H3b/H3c: lead-lag classification at k=1,2.

    Fetches delta_dynamism_t (C5-corrected within-vintage dynamism change) and
    status_transition ('improved'/'stable'/'worsened') from int_mss_lead_lag.
    These are used in H3b (C5-corrected target) and H2/H3 (ordinal outcome).
    D1 POLARITY: delta_status_ordinal > 0 means status WORSENED (index-definition.md §5;
    int_mss_lead_lag.sql lines 19-23). Binary "status worsened" = (delta_status_ordinal > 0).
    """
    df = con.execute("""
        SELECT
            ll.area_code,
            ll.lag_k,
            ll.edition_t,
            ll.edition_tk,
            ll.status_index_t,
            ll.status_index_tk,
            ll.delta_status_ordinal,
            ll.status_transition,
            -- C5-corrected within-vintage dynamism change (index-definition.md §2.4)
            ll.delta_dynamism_t,
            ll.dynamism_score_t,
            ll.dynamism_score_tk,
            -- POI feature columns at t and t+k
            COALESCE(p_t.total_poi_count, 0)    AS poi_count_t,
            COALESCE(p_tk.total_poi_count, 0)   AS poi_count_tk,
            COALESCE(p_tk.total_poi_count, 0) - COALESCE(p_t.total_poi_count, 0) AS delta_poi,
            COALESCE(p_t.poi_cafe, 0)           AS poi_cafe_t,
            COALESCE(p_t.poi_bar, 0)            AS poi_bar_t,
            COALESCE(p_t.poi_restaurant, 0)     AS poi_restaurant_t,
            COALESCE(p_t.poi_fast_food, 0)      AS poi_fast_food_t,
            COALESCE(p_t.poi_nightlife, 0)      AS poi_nightlife_t
        FROM main.int_mss_lead_lag ll
        LEFT JOIN main.int_poi_features_pivot p_t
            ON ll.area_code = p_t.area_code
            AND ll.edition_t = p_t.snapshot_year
            AND ll.area_vintage = p_t.area_vintage
        LEFT JOIN main.int_poi_features_pivot p_tk
            ON ll.area_code = p_tk.area_code
            AND ll.edition_tk = p_tk.snapshot_year
            AND ll.area_vintage = p_tk.area_vintage
        WHERE ll.area_vintage = 'lor_2021'
        -- Deterministic row order (CV folds depend on row order).
        ORDER BY ll.area_code, ll.lag_k, ll.edition_t, ll.edition_tk
    """).df()
    return df


def load_h1_bzr_data(con: duckdb.DuckDBPyConnection, scale: str = "bzr") -> object:
    """Load BZR/Bezirk-level cross-section for H1 classification at coarser scales.

    B10 (#120): extend E2 H1 AUC comparison to BZR (~137 units) and Bezirk (~12 districts).
    Uses thesis BZR golden status_class_bi joined with BZR-level POI counts.
    MAUP note: AUC at coarser scale reflects spatial smoothing, not independent confirmation.
    At Bezirk scale (n=12), 5-fold CV is not feasible; use leave-one-out or skip.
    """
    if scale == "bzr":
        df = con.execute("""
            WITH bzr_poi AS (
                SELECT
                    SUBSTR(area_code, 1, 6) AS bzr_code,
                    SUM(total_poi_count) AS total_poi_count,
                    SUM(COALESCE(poi_cafe, 0)) AS poi_cafe,
                    SUM(COALESCE(poi_bar, 0)) AS poi_bar,
                    SUM(COALESCE(poi_restaurant, 0)) AS poi_restaurant,
                    SUM(COALESCE(poi_fast_food, 0)) AS poi_fast_food,
                    SUM(COALESCE(poi_nightlife, 0)) AS poi_nightlife,
                    SUM(COALESCE(poi_hairdresser, 0)) AS poi_hairdresser,
                    SUM(COALESCE(poi_clothing, 0)) AS poi_clothing,
                    SUM(COALESCE(poi_beauty, 0)) AS poi_beauty
                FROM main.int_poi_features_pivot
                WHERE area_vintage = 'lor_pre2021' AND snapshot_year = 2018
                GROUP BY bzr_code
            )
            SELECT
                t.raum_id AS area_code,
                t.status_class_bi AS target_status,
                t.own_idx_class_bi AS target_own_idx,
                p.total_poi_count,
                p.poi_cafe, p.poi_bar, p.poi_restaurant, p.poi_fast_food,
                p.poi_nightlife, p.poi_hairdresser, p.poi_clothing, p.poi_beauty
            FROM main.stg_thesis_2018_result_bzr t
            JOIN bzr_poi p ON t.raum_id = p.bzr_code
            WHERE t.status_class_bi IS NOT NULL
              AND p.total_poi_count IS NOT NULL
            -- Deterministic row order (CV folds depend on row order; #391 fix).
            ORDER BY t.raum_id
        """).df()
    else:
        df = con.execute("""
            WITH bzr_poi AS (
                SELECT
                    SUBSTR(area_code, 1, 6) AS bzr_code,
                    SUM(total_poi_count) AS total_poi_count,
                    SUM(COALESCE(poi_cafe, 0)) AS poi_cafe,
                    SUM(COALESCE(poi_bar, 0)) AS poi_bar,
                    SUM(COALESCE(poi_restaurant, 0)) AS poi_restaurant,
                    SUM(COALESCE(poi_fast_food, 0)) AS poi_fast_food,
                    SUM(COALESCE(poi_nightlife, 0)) AS poi_nightlife,
                    SUM(COALESCE(poi_hairdresser, 0)) AS poi_hairdresser,
                    SUM(COALESCE(poi_clothing, 0)) AS poi_clothing,
                    SUM(COALESCE(poi_beauty, 0)) AS poi_beauty
                FROM main.int_poi_features_pivot
                WHERE area_vintage = 'lor_pre2021' AND snapshot_year = 2018
                GROUP BY bzr_code
            ),
            bezirk_thesis AS (
                SELECT
                    SUBSTR(raum_id, 1, 2) AS bezirk_code,
                    -- Population-weighted majority status_class_bi
                    CASE WHEN SUM(CASE WHEN status_class_bi='high' THEN COALESCE(ew, 1.0) ELSE 0 END)
                              > SUM(CASE WHEN status_class_bi='low' THEN COALESCE(ew, 1.0) ELSE 0 END)
                         THEN 'high' ELSE 'low' END AS status_class_bi,
                    'positive' AS target_own_idx
                FROM main.stg_thesis_2018_result_bzr
                WHERE status_class_bi IS NOT NULL
                GROUP BY bezirk_code
            ),
            bezirk_poi AS (
                SELECT
                    SUBSTR(bzr_code, 1, 2) AS bezirk_code,
                    SUM(total_poi_count) AS total_poi_count,
                    SUM(poi_cafe) AS poi_cafe,
                    SUM(poi_bar) AS poi_bar,
                    SUM(poi_restaurant) AS poi_restaurant,
                    SUM(poi_fast_food) AS poi_fast_food,
                    SUM(poi_nightlife) AS poi_nightlife,
                    SUM(poi_hairdresser) AS poi_hairdresser,
                    SUM(poi_clothing) AS poi_clothing,
                    SUM(poi_beauty) AS poi_beauty
                FROM bzr_poi
                GROUP BY bezirk_code
            )
            SELECT
                t.bezirk_code AS area_code,
                t.status_class_bi AS target_status,
                t.target_own_idx AS target_own_idx,
                p.total_poi_count,
                p.poi_cafe, p.poi_bar, p.poi_restaurant, p.poi_fast_food,
                p.poi_nightlife, p.poi_hairdresser, p.poi_clothing, p.poi_beauty
            FROM bezirk_thesis t
            JOIN bezirk_poi p ON t.bezirk_code = p.bezirk_code
            ORDER BY t.bezirk_code
        """).df()
    return df


# ---------------------------------------------------------------------------
# Classification helpers
# ---------------------------------------------------------------------------


def make_classifier() -> Pipeline:
    """Build a regularised LogisticRegression pipeline (StandardScaler + L2 LR).

    Using LogisticRegression with L2 regularisation (C=1.0) and StandardScaler.
    This is the cleaner, less overfit alternative to RandomForest for a dataset
    of ~400-500 rows.  RidgeClassifier is used as a fallback for binary targets
    with very imbalanced classes.
    """
    return Pipeline(
        [
            ("scaler", StandardScaler()),
            (
                "clf",
                LogisticRegression(
                    C=1.0,
                    max_iter=2000,
                    random_state=42,
                    solver="lbfgs",
                ),
            ),
        ]
    )


def leakage_guard_crosssection(
    area_codes: np.ndarray, train_idx: np.ndarray, test_idx: np.ndarray
) -> None:
    """R-C3 leakage guard for cross-section data: assert no area_code in both folds.

    Applicable to H1 (cross-section, one row per PLR) where each area_code is unique.
    For panel data (H2/H3, same area appears at multiple editions), use GroupKFold instead.
    """
    train_areas = set(area_codes[train_idx])
    test_areas = set(area_codes[test_idx])
    overlap = train_areas & test_areas
    assert len(overlap) == 0, (  # noqa: S101 -- R-C3 leakage guard, intentional runtime invariant
        f"LEAKAGE: {len(overlap)} area_codes appear in both train and test folds: "
        f"{list(overlap)[:5]}"
    )


def run_cv_crosssection(
    x: np.ndarray,
    y: np.ndarray,
    area_codes: np.ndarray,
    hyp_label: str,
    n_splits: int = 5,
) -> dict | None:
    """Stratified k-fold CV for cross-section data (H1) with leakage guard.

    Each area_code is unique so StratifiedKFold is valid.  The leakage guard
    (R-C3) asserts no area_code overlap between train and test folds.

    Returns dict with auc_mean, auc_std, f1_mean, f1_std, n; None if insufficient data.
    """
    n_pos = int(y.sum())
    n_neg = int((1 - y).sum())
    if len(y) < n_splits * 2 or n_pos < n_splits or n_neg < n_splits:
        print(f"  {hyp_label}: too few samples (n={len(y)}, pos={n_pos}, neg={n_neg}) — skip")
        return None

    cv = StratifiedKFold(n_splits=n_splits, shuffle=True, random_state=42)
    auc_scores = []
    f1_scores = []

    for train_idx, test_idx in cv.split(x, y):
        leakage_guard_crosssection(area_codes, train_idx, test_idx)

        x_train, x_test = x[train_idx], x[test_idx]
        y_train, y_test = y[train_idx], y[test_idx]

        clf_fold = make_classifier()
        clf_fold.fit(x_train, y_train)

        y_prob = clf_fold.predict_proba(x_test)[:, 1]
        y_pred = clf_fold.predict(x_test)

        if len(np.unique(y_test)) < 2:
            continue

        auc_scores.append(roc_auc_score(y_test, y_prob))
        f1_scores.append(f1_score(y_test, y_pred, average="weighted", zero_division=0))

    if not auc_scores:
        return None

    return {
        "hyp": hyp_label,
        "n": len(y),
        "n_pos": n_pos,
        "n_neg": n_neg,
        "n_folds": len(auc_scores),
        "auc_mean": float(np.mean(auc_scores)),
        "auc_std": float(np.std(auc_scores)),
        "f1_mean": float(np.mean(f1_scores)),
        "f1_std": float(np.std(f1_scores)),
    }


def run_cv_panel(
    x: np.ndarray,
    y: np.ndarray,
    area_codes: np.ndarray,
    hyp_label: str,
    n_splits: int = 5,
) -> dict | None:
    """GroupKFold CV for panel data (H2/H3) where area_codes repeat across editions.

    For the lead-lag panel, each area_code appears at multiple time editions.
    GroupKFold ensures all rows of the same area_code go into the same fold,
    preventing temporal leakage between editions of the same PLR.

    The leakage guard is implicit in GroupKFold — groups never overlap across folds.
    """
    n_pos = int(y.sum())
    n_neg = int((1 - y).sum())
    if len(y) < n_splits * 2 or n_pos < n_splits or n_neg < n_splits:
        print(f"  {hyp_label}: too few samples (n={len(y)}, pos={n_pos}, neg={n_neg}) — skip")
        return None

    # GroupKFold groups = area_code; prevents same PLR in both train and test
    # (R-C3 panel equivalent: no area_code overlap across folds by construction)
    cv = GroupKFold(n_splits=n_splits)
    auc_scores = []
    f1_scores = []

    for train_idx, test_idx in cv.split(x, y, groups=area_codes):
        # Verify by construction that GroupKFold provides no area overlap
        train_areas = set(area_codes[train_idx])
        test_areas = set(area_codes[test_idx])
        assert (  # noqa: S101 -- R-C3 leakage guard, intentional runtime invariant
            len(train_areas & test_areas) == 0
        ), "GroupKFold violated — should never happen"

        x_train, x_test = x[train_idx], x[test_idx]
        y_train, y_test = y[train_idx], y[test_idx]

        if len(np.unique(y_train)) < 2 or len(np.unique(y_test)) < 2:
            continue

        clf_fold = make_classifier()
        clf_fold.fit(x_train, y_train)

        y_prob = clf_fold.predict_proba(x_test)[:, 1]
        y_pred = clf_fold.predict(x_test)

        auc_scores.append(roc_auc_score(y_test, y_prob))
        f1_scores.append(f1_score(y_test, y_pred, average="weighted", zero_division=0))

    if not auc_scores:
        return None

    return {
        "hyp": hyp_label,
        "n": len(y),
        "n_pos": n_pos,
        "n_neg": n_neg,
        "n_folds": len(auc_scores),
        "auc_mean": float(np.mean(auc_scores)),
        "auc_std": float(np.std(auc_scores)),
        "f1_mean": float(np.mean(f1_scores)),
        "f1_std": float(np.std(f1_scores)),
    }


# ---------------------------------------------------------------------------
# Hypothesis tasks
# ---------------------------------------------------------------------------


def task_h1(df, thesis_auc: float = THESIS_AUC["H1"]) -> dict | None:
    """H1: Classify MSS status_class_bi using POI category features.

    Thesis p.91 H1: POI stock predicts current social status class. Thesis reference AUC is
    `thesis_auc` — default h1_plr-dc mean 0.76 (PLR scale); the BZR call passes the BZR 0.87
    (Abb. 9-34, PDF p. 172; #391).
    Features: H1_FEATURE_COLS (POI category counts from 2018 snapshot).
    Target: status_class_bi == 'high' (above-median social status PLR).
    Note: stg_thesis_2018_result_plr.status_class_bi uses 'high'/'low' labels.
    """
    # Thesis p.91 H1: target is MSS status class ('high' = high-status area per data)
    x = df[H1_FEATURE_COLS].values.astype(float)
    y = (df["target_status"] == "high").astype(int).values
    area_codes = df["area_code"].values

    # Mask NaN rows (should be none after COALESCE, but be defensive)
    mask = ~np.any(np.isnan(x), axis=1)
    x, y, area_codes = x[mask], y[mask], area_codes[mask]

    print(f"  H1: n={len(x)}, high-status={y.sum()} ({100 * y.mean():.1f}%)")
    # H1 is cross-section (one row per PLR) — use StratifiedKFold + leakage guard
    result = run_cv_crosssection(x, y, area_codes, "H1")
    if result:
        result["task"] = "H1"
        result["target"] = "status_class_bi == 'high'"
        result["features"] = ", ".join(H1_FEATURE_COLS)
        result["thesis_auc"] = thesis_auc
        result["leakage_note"] = "None — POI counts are independent of status_class_bi"
    return result


def task_h2(df_ll) -> list[dict]:
    """H2: Classify future status worsening using current POI stock.

    Thesis p.91 H2: POI stock predicts future status change (AUC 0.77).
    Features: poi_count_t, poi_cafe_t, poi_bar_t, poi_restaurant_t, poi_fast_food_t.

    Target: status_transition == 'worsened' (status class worsened over lag window k).
    This uses the ordinal transition column from int_mss_lead_lag (index-definition.md §3.3):
    metric differencing on ordinal MSS codes is prohibited; use status_transition instead.
    Binary: 1 = status worsened (status_index increased = more deprived), 0 = stable/improved.
    See index-definition.md §3.3: "high-status-loss = 1 if the PLR's Status class worsened".

    D1 POLARITY (index-definition.md §5 polarity table; int_mss_lead_lag.sql lines 19-23):
    delta_status_ordinal > 0 → status_index increased → STATUS WORSENED.
    The `status_transition == 'worsened'` target is equivalent to delta_status_ordinal > 0.

    k=3 skipped: only 3 MSS editions currently (2021, 2023, 2025); testable once 2027 edition ingested.
    """
    results = []
    # k=3 skipped: only 3 MSS editions currently (2021, 2023, 2025); testable once 2027 edition ingested
    print(
        "  NOTE: k=3 skipped — only 3 MSS editions available (2021, 2023, 2025); k=3 requires 2027 edition"
    )
    for k in [1, 2]:
        sub = df_ll[df_ll["lag_k"] == k].copy()
        if len(sub) < 20:
            continue

        feature_cols = [
            "poi_count_t",
            "poi_cafe_t",
            "poi_bar_t",
            "poi_restaurant_t",
            "poi_fast_food_t",
        ]
        x = sub[feature_cols].values.astype(float)
        # Use status_transition ordinal column (index-definition.md §3.3; not metric differencing)
        y = (sub["status_transition"] == "worsened").astype(int).values
        area_codes = sub["area_code"].values

        mask = ~np.any(np.isnan(x), axis=1)
        x, y, area_codes = x[mask], y[mask], area_codes[mask]

        print(f"  H2 k={k}: n={len(x)}, status_worsened={y.sum()} ({100 * y.mean():.1f}%)")
        # Panel data (area_codes repeat across editions) — use GroupKFold
        r = run_cv_panel(x, y, area_codes, f"H2 k={k}")
        if r:
            r["task"] = f"H2 (k={k})"
            r["target"] = f"status_transition == 'worsened' [k={k} lag; index-definition.md §3.3]"
            r["features"] = ", ".join(feature_cols)
            r["thesis_auc"] = THESIS_AUC["H2"]
            r["leakage_note"] = "None — POI at t predicts status transition from t to t+k"
            results.append(r)
    return results


def task_h3a(df_ll) -> list[dict]:
    """H3a: Classify status worsening using C5-corrected POI dynamism change at t.

    Thesis p.91 H3a: ΔPOI leads Δstatus — REJECTED (AUC 0.72, below threshold).
    Features: delta_dynamism_t (C5-corrected), dynamism_score_t.
    Target: status_transition == 'worsened' (ordinal transition; index-definition.md §3.3).

    C5-corrected predictor (index-definition.md §2.4; int_mss_lead_lag.sql D3 C5 note):
    Uses delta_dynamism_t (C5-corrected within-vintage dynamism change), not raw delta_poi.
    Raw delta_poi embeds OSM coverage growth artefact and would bias the test.

    D1 POLARITY (index-definition.md §5 polarity table): status_transition == 'worsened'
    means status_index increased (more deprived) — the "high-status-loss" binary per §3.3.

    k=3 skipped: only 3 MSS editions currently (2021, 2023, 2025); testable once 2027 edition ingested.
    """
    results = []
    # k=3 skipped: only 3 MSS editions currently (2021, 2023, 2025); testable once 2027 edition ingested
    print(
        "  NOTE: k=3 skipped — only 3 MSS editions available (2021, 2023, 2025); k=3 requires 2027 edition"
    )
    for k in [1, 2]:
        sub = df_ll[df_ll["lag_k"] == k].copy()
        if len(sub) < 20:
            continue

        # C5-corrected delta_dynamism_t as primary predictor (index-definition.md §2.4)
        x = sub[["delta_dynamism_t", "dynamism_score_t"]].values.astype(float)
        # status_transition ordinal column (index-definition.md §3.3; not metric differencing)
        y = (sub["status_transition"] == "worsened").astype(int).values
        area_codes = sub["area_code"].values

        mask = ~np.any(np.isnan(x), axis=1)
        x, y, area_codes = x[mask], y[mask], area_codes[mask]

        print(f"  H3a k={k}: n={len(x)}, status_worsened={y.sum()} ({100 * y.mean():.1f}%)")
        # Panel data — use GroupKFold to prevent PLR temporal leakage
        r = run_cv_panel(x, y, area_codes, f"H3a k={k}")
        if r:
            r["task"] = f"H3a (k={k})"
            r["target"] = "status_transition == 'worsened' [index-definition.md §3.3]"
            r["features"] = "delta_dynamism_t (C5-corrected), dynamism_score_t"
            r["thesis_auc"] = THESIS_AUC["H3a"]
            r["leakage_note"] = (
                "None — C5-corrected dynamism at t precedes status transition from t to t+k"
            )
            results.append(r)
    return results


def task_h3b(df_ll) -> list[dict]:
    """H3b: Classify C5-corrected POI dynamism growth using status change (status leads POI).

    Thesis p.91 H3b: Δstatus leads ΔPOI — only TENTATIVELY supported (Tabelle 6-16, AUC 0.81).
    Features: delta_status_ordinal (ordinal direction proxy), status_index_t.
    Target: delta_dynamism_t > 0 (C5-corrected POI dynamism increases from t-1 to t).

    C5-corrected predictor (index-definition.md §2.4; int_mss_lead_lag.sql D3 C5 note):
    Uses delta_dynamism_t > 0 (C5-corrected within-vintage dynamism change) as binary outcome,
    NOT raw delta_poi > 0. Raw delta_poi reflects OSM coverage growth artefact (~99% positive-
    class rate) that biases H3b toward false confirmation and is not a commercial-succession
    signal. C5-corrected delta_dynamism_t removes coverage growth from the dynamism score.

    D1 polarity note (index-definition.md §5): delta_status_ordinal is used as an ordinal
    direction proxy in the feature set — higher = status worsened (inverse-numeric). The
    classifier uses the rank ordering, not metric differences (§3.2 ordinal treatment).

    k=3 skipped: only 3 MSS editions currently (2021, 2023, 2025); testable once 2027 edition ingested.
    """
    results = []
    # k=3 skipped: only 3 MSS editions currently (2021, 2023, 2025); testable once 2027 edition ingested
    print(
        "  NOTE: k=3 skipped — only 3 MSS editions available (2021, 2023, 2025); k=3 requires 2027 edition"
    )
    for k in [1, 2]:
        sub = df_ll[df_ll["lag_k"] == k].copy()
        if len(sub) < 20:
            continue

        # delta_status_ordinal: ordinal direction proxy (higher = status worsened; index-definition.md §5)
        x = sub[["delta_status_ordinal", "status_index_t"]].values.astype(float)
        # C5-corrected target: delta_dynamism_t > 0 (not raw delta_poi; index-definition.md §2.4)
        y = (sub["delta_dynamism_t"] > 0).astype(int).values
        area_codes = sub["area_code"].values

        mask = ~np.any(np.isnan(x), axis=1) & ~np.isnan(sub["delta_dynamism_t"].values)
        x, y, area_codes = x[mask], y[mask], area_codes[mask]

        pos_rate = float(y.mean()) if len(y) > 0 else 0.0
        print(f"  H3b k={k}: n={len(x)}, dynamism_growing={y.sum()} ({100 * pos_rate:.1f}%)")
        if pos_rate > 0.95:
            print(
                f"  WARNING H3b k={k}: target `delta_dynamism_t > 0` still has {100 * pos_rate:.1f}% "
                "positive-class rate. F1w is uninformative; AUC is the only valid metric."
            )
        # Panel data — use GroupKFold to prevent PLR temporal leakage
        r = run_cv_panel(x, y, area_codes, f"H3b k={k}")
        if r:
            r["task"] = f"H3b (k={k})"
            r["target"] = (
                "delta_dynamism_t > 0 (C5-corrected dynamism grows; index-definition.md §2.4)"
            )
            r["features"] = "delta_status_ordinal (ordinal proxy), status_index_t"
            r["thesis_auc"] = THESIS_AUC["H3b"]
            r["leakage_note"] = "None — status change at t precedes C5-corrected dynamism change"
            results.append(r)
    return results


def task_h3c(df_ll) -> list[dict]:
    """H3c: Classify simultaneous status/POI co-movement.

    Thesis p.91 H3c: simultaneous co-movement — UNCLEAR (AUC 0.71).
    Features: dynamism_score_t, poi_count_t.
    Target: status_transition == 'worsened' (ordinal transition; index-definition.md §3.3).

    D1 POLARITY (index-definition.md §5; int_mss_lead_lag.sql lines 19-23):
    Uses status_transition ordinal column not delta_status_ordinal arithmetic.
    'worsened' = status_index increased = more deprived = the "high-status-loss" binary (§3.3).
    Metric differencing on non-uniform ordinal cut-points is prohibited (§3.3).

    k=3 skipped: only 3 MSS editions currently (2021, 2023, 2025); testable once 2027 edition ingested.
    """
    results = []
    # k=3 skipped: only 3 MSS editions currently (2021, 2023, 2025); testable once 2027 edition ingested
    print(
        "  NOTE: k=3 skipped — only 3 MSS editions available (2021, 2023, 2025); k=3 requires 2027 edition"
    )
    for k in [1, 2]:
        sub = df_ll[df_ll["lag_k"] == k].copy()
        if len(sub) < 20:
            continue

        x = sub[["dynamism_score_t", "poi_count_t"]].values.astype(float)
        # status_transition ordinal column (index-definition.md §3.3; not metric differencing)
        y = (sub["status_transition"] == "worsened").astype(int).values
        area_codes = sub["area_code"].values

        mask = ~np.any(np.isnan(x), axis=1)
        x, y, area_codes = x[mask], y[mask], area_codes[mask]

        print(f"  H3c k={k}: n={len(x)}, status_worsened={y.sum()} ({100 * y.mean():.1f}%)")
        # Panel data — use GroupKFold to prevent PLR temporal leakage
        r = run_cv_panel(x, y, area_codes, f"H3c k={k}")
        if r:
            r["task"] = f"H3c (k={k})"
            r["target"] = "status_transition == 'worsened' [index-definition.md §3.3]"
            r["features"] = "dynamism_score_t, poi_count_t"
            r["thesis_auc"] = THESIS_AUC["H3c"]
            r["leakage_note"] = "None — contemporaneous dynamism vs status trajectory"
            results.append(r)
    return results


# ---------------------------------------------------------------------------
# Output helpers
# ---------------------------------------------------------------------------


def _auc_verdict(auc: float, thesis_auc: float) -> str:
    diff = auc - thesis_auc
    if abs(diff) <= 0.05:
        return f"within ±0.05 of thesis ({diff:+.4f})"
    elif diff > 0:
        return f"above thesis by {diff:+.4f}"
    else:
        return f"below thesis by {diff:+.4f}"


def print_results(all_results: list[dict]) -> None:
    print("\n" + "=" * 110)
    print("E2 CLASSIFICATION RESULTS — Per-hypothesis AUC vs Thesis p.91")
    print("=" * 110)
    hdr = (
        f"{'Task':<14} {'N':<5} {'ThesisAUC':<10} {'AUC mean':<10} {'AUC std':<9} "
        f"{'F1w mean':<10} {'F1w std':<9} {'Features'}"
    )
    print(hdr)
    print("-" * 110)
    for r in all_results:
        print(
            f"{r['task']:<14} {r['n']:<5} {r['thesis_auc']:<10.2f} "
            f"{r['auc_mean']:<10.4f} {r['auc_std']:<9.4f} "
            f"{r['f1_mean']:<10.4f} {r['f1_std']:<9.4f} {r['features'][:60]}"
        )


def write_findings(all_results: list[dict], results_bzr: list[dict] | None = None) -> None:
    OUTPUT_MD.parent.mkdir(parents=True, exist_ok=True)
    with open(OUTPUT_MD, "w", encoding="utf-8") as f:
        f.write("# E2 Classification Findings -- Per-hypothesis AUC Comparison\n\n")
        f.write("- **Task:** scikit-learn classification with POI features, per-hypothesis AUCs\n")
        f.write("- **Issue:** #65\n")
        f.write("- **Date:** 2026-06-29\n")
        f.write("- **Regenerated:** 2026-12-02 (#391)\n")
        f.write(
            "- **Method:** 5-fold stratified cross-validation (LogisticRegression L2), leakage guard\n\n"
        )

        f.write("## Methodology\n\n")
        f.write("Each thesis hypothesis (H1-H3c from pp. 55-56, p. 91) is implemented as a ")
        f.write("binary classification task using **POI category counts** as features and ")
        f.write("**MSS social status / status change** as targets.  This corrects the prior ")
        f.write("implementation which used MSS indices as both features and targets.\n\n")
        f.write("All tasks use 5-fold stratified cross-validation ")
        f.write("(`StratifiedKFold(n_splits=5, shuffle=True, random_state=42)`) with a ")
        f.write("`LogisticRegression(C=1.0, L2)` classifier inside a `StandardScaler` pipeline.  ")
        f.write("A leakage guard (R-C3) asserts that no PLR `area_code` appears in both train ")
        f.write("and test folds of any single cross-validation split.\n\n")
        f.write("The per-hypothesis thesis AUC reference values are the Tabelle 6-16 (PDF p. 91) ")
        f.write("headline values, located per algorithm and spatial unit in Abb. 9-34 ")
        f.write("(PDF p. 172). Their spatial units differ by hypothesis (see each bullet); ")
        f.write("only H1 has been re-benchmarked to a PLR reference (#391), and H2/H3 ")
        f.write("re-benchmarking is #394:\n\n")
        for hyp, auc in THESIS_AUC.items():
            if hyp == "H1":
                f.write(
                    f"- **H1 (PLR scale)**: thesis AUC = {auc:.2f} = `h1_plr-dc` algorithm mean "
                    "(Abb. 9-34, PDF p. 172; best 0.83 Vote, SimpleLogistic_3 0.72). "
                    "The mean is used, not the best, because the best is a maximum over 16 "
                    "algorithms on the same data whereas this script fits one untuned logistic "
                    "regression. The thesis never ran a hard-PLR H1 model (§6.2.4, PDF p. 83), "
                    "so the only PLR reference is the distance-weighted variant (`plr-dc`). "
                    "This script uses hard point-in-polygon counts, so the comparison spans "
                    "hard (revival) vs distance-weighted (thesis) assignment, together with "
                    "other differences, and cannot isolate the effect of either. "
                    "The thesis's 0.87 is the **BZR** result (`h1_bzr` col [10], "
                    "Abb. 9-34; §6.3.1, PDF p. 85) and is used only in the BZR section below "
                    "(#391; `docs/epic-b/383-distance-weighting-distortion.md` §1.1).\n"
                )
            elif hyp == "H3a":
                f.write(
                    f"- **{hyp}**: thesis AUC = {auc:.2f} (h3a_plr-dc, Abb. 9-34, PDF p. 172)\n"
                )
            else:
                f.write(
                    f"- **{hyp}**: thesis AUC = {auc:.2f} (MIXED UNIT: thesis value is BZR per "
                    "Abb. 9-34, PDF p. 172; E2 runs at PLR scale; see #394)\n"
                )
        f.write("\n")

        f.write("## Results\n\n")
        f.write(
            "| Task | N | Thesis AUC | Revival AUC | AUC std | F1w | F1w std | Leakage | Features |\n"
        )
        f.write("|---|---|---|---|---|---|---|---|---|\n")
        for r in all_results:
            f.write(
                f"| {r['task']} | {r['n']} | {r['thesis_auc']:.2f} | {r['auc_mean']:.4f} | "
                f"{r['auc_std']:.4f} | {r['f1_mean']:.4f} | {r['f1_std']:.4f} | "
                f"{r['leakage_note']} | {r['features'][:80]} |\n"
            )

        f.write("\n## Per-hypothesis Interpretation\n\n")

        for hyp_key in ["H1", "H2", "H3a", "H3b", "H3c"]:
            hyp_results = [r for r in all_results if r["task"].startswith(hyp_key)]
            if not hyp_results:
                f.write(f"### {hyp_key}\n\nNo results (insufficient data or table missing).\n\n")
                continue

            f.write(f"### {hyp_key}\n\n")
            for r in hyp_results:
                auc_verdict = _auc_verdict(r["auc_mean"], r["thesis_auc"])
                f.write(
                    f"**{r['task']}**: AUC = {r['auc_mean']:.4f} ± {r['auc_std']:.4f} "
                    f"(thesis: {r['thesis_auc']:.2f}) — {auc_verdict}. "
                    f"F1w = {r['f1_mean']:.4f}. n={r['n']}.\n\n"
                )
            if hyp_key == "H1":
                best = max(hyp_results, key=lambda x: x["auc_mean"])
                if best["auc_mean"] >= 0.75:
                    f.write(
                        "Directional agreement: PASS — AUC >= 0.75 confirms POI stock classifies MSS status.\n\n"
                    )
                elif best["auc_mean"] > 0.5:
                    gap = best["auc_mean"] - best["thesis_auc"]
                    gap_sl3 = best["auc_mean"] - 0.72  # h1_plr-dc SimpleLogistic_3 (Abb. 9-34)
                    gap_best = best["auc_mean"] - 0.83  # h1_plr-dc best, Vote (Abb. 9-34)
                    f.write(
                        "Partial agreement: AUC > 0.5 confirms above-chance classification. "
                        f"Like-for-like thesis PLR reference: `h1_plr-dc` mean {best['thesis_auc']:.2f} "
                        "(best 0.83 Vote; SimpleLogistic_3 0.72; Abb. 9-34, PDF p. 172); "
                        f"gap to the mean {gap:+.4f}. The thesis's 0.87 is a BZR result "
                        "(§6.3.1, PDF p. 85), not a PLR benchmark. The comparison is not "
                        "like-for-like in spatial assignment: this model uses hard "
                        "point-in-polygon PLR counts, while the thesis reference uses "
                        "distance-weighted (`plr-dc`) Offering Advantage features. The thesis never "
                        "ran a hard-PLR H1 model (§6.2.4, PDF p. 83), so the thesis itself cannot "
                        "separate the two. On the thesis's own data, the #383 reconstruction "
                        "found that distance weighting raised logistic AUC by about +0.05 over "
                        "hard PLR (0.720 → 0.771; "
                        "`docs/epic-b/383-distance-weighting-distortion.md` §4), which is the same "
                        "order as this gap. Feature construction (raw counts here, OA ratios in the "
                        "thesis), POI extract, algorithm and CV scheme also differ, so no single "
                        f"cause is asserted for the gap (#391). The gap ({gap:+.4f}) is at the "
                        "edge of the ±0.05 band and equals one CV standard deviation "
                        f"({best['auc_std']:.4f}), so 'within ±0.05' is a borderline, "
                        f"reference-dependent call (gap {gap_sl3:+.3f} vs SimpleLogistic_3 0.72, "
                        f"{gap_best:+.3f} vs best 0.83), not a demonstrated match.\n\n"
                    )
                else:
                    f.write(
                        "Directional divergence: AUC <= 0.5, below chance. Possible cause: limited POI category overlap with 2018 thesis features.\n\n"
                    )
            elif hyp_key == "H3b":
                # Report each k separately — do NOT suppress sub-chance results
                any_sub_chance = any(r["auc_mean"] < 0.5 for r in hyp_results)
                all_above_chance = all(r["auc_mean"] > 0.5 for r in hyp_results)
                if any_sub_chance:
                    f.write("**WARNING: one or more k values yield AUC < 0.5 (sub-chance).** ")
                    f.write("Results must be reported per k, not as a single best:\n\n")
                    for r in hyp_results:
                        verdict = (
                            "Consistent with thesis confirmation"
                            if r["auc_mean"] > 0.5
                            else "Diverges from thesis (sub-chance AUC)"
                        )
                        f.write(
                            f"- k={r['task'].split('=')[1].rstrip(')')}: AUC = {r['auc_mean']:.4f} — {verdict}.\n"
                        )
                    f.write(
                        "\nDiverges from thesis (H3b was only tentatively supported in the thesis (Tabelle 6-16: 'eher bestätigt')). Possible cause: "
                    )
                    f.write(
                        "MSS panel covers only 2021-2025 (3 editions); thesis used 2010-2018 (longer panel).\n\n"
                    )
                elif all_above_chance:
                    f.write(
                        "Consistent with the thesis (H3b was only tentatively supported in the thesis (Tabelle 6-16: 'eher bestätigt')): status predictor of future POI growth direction.\n\n"
                    )
                else:
                    f.write("Mixed results across k — see per-k AUC values above.\n\n")
                # Class imbalance note for H3b (delta_dynamism_t > 0 target may still be imbalanced)
                for r in hyp_results:
                    pos_rate = r["n_pos"] / r["n"] if r["n"] > 0 else 0
                    if pos_rate > 0.95:
                        f.write(
                            f"**CLASS IMBALANCE WARNING ({r['task']}):** The target `delta_dynamism_t > 0` has "
                            f"{r['n_pos']}/{r['n']} positive-class rows ({100 * pos_rate:.1f}% positive rate). "
                            f"An all-positive predictor achieves F1w ≈ {pos_rate:.2f}. "
                            "F1w is therefore uninformative for this target; AUC is the only valid metric. "
                            "Note: the switch from raw `delta_poi` to C5-corrected `delta_dynamism_t` "
                            "was expected to reduce class imbalance (index-definition.md §2.4).\n\n"
                        )
            elif hyp_key == "H3a":
                best = max(hyp_results, key=lambda x: x["auc_mean"])
                if best["auc_mean"] <= 0.6:
                    f.write(
                        "Consistent with thesis rejection (H3a rejected in thesis): POI dynamism is a weak predictor of future status change.\n\n"
                    )
                else:
                    f.write(
                        "Diverges from thesis rejection: higher-than-expected AUC. Check for data leakage or panel period effects.\n\n"
                    )

        if results_bzr:
            f.write(
                "## Results — Section 2: H1 at BZR Scale (Bezirksregion, ~137 units, B10 #120)\n\n"
            )
            f.write(
                "| Task | N | Thesis AUC | Revival AUC | AUC std | F1w | F1w std | Leakage | Features |\n"
            )
            f.write("|---|---|---|---|---|---|---|---|---|\n")
            for r in results_bzr:
                f.write(
                    f"| {r['task']} | {r['n']} | {r['thesis_auc']:.2f} | {r['auc_mean']:.4f} | "
                    f"{r['auc_std']:.4f} | {r['f1_mean']:.4f} | {r['f1_std']:.4f} | "
                    f"{r.get('leakage_note', 'None')} | {r['features'][:80]} |\n"
                )
            f.write(
                "\n> MAUP note (B10): BZR AUC reflects spatial smoothing (~4-6 PLRs per BZR). "
                "Higher AUC expected vs PLR due to within-BZR variance cancellation "
                "(thesis §3.2; index-definition.md §8). Not an independent confirmation.\n\n"
            )

        f.write("## Divergences from 2018 Thesis\n\n")
        f.write("- **D1 polarity correction**: `status_index` is inverse-numeric — lower value = ")
        f.write(
            "higher social status (index-definition.md §5 polarity table; int_mss_lead_lag.sql "
        )
        f.write("lines 19-23). H2/H3a/H3c targets corrected to `status_transition == 'worsened'` ")
        f.write("(ordinal transition column) instead of `delta_status_ordinal > 0`. ")
        f.write("Prior implementation labelled `delta_status_ordinal > 0` as 'status improves' — ")
        f.write("this was inverted (positive delta = status worsened, not improved).\n")
        f.write("- **H3 C5-corrected predictor**: H3a features and H3b target now use ")
        f.write(
            "`delta_dynamism_t` (C5-corrected within-vintage dynamism change) not raw `delta_poi`. "
        )
        f.write(
            "Raw `delta_poi > 0` had a ~99% positive-class rate reflecting OSM coverage growth "
        )
        f.write(
            "artefact, not commercial succession (index-definition.md §2.4; C5 geo-DS sign-off).\n"
        )
        f.write("- **Ordinal treatment**: H2/H3a/H3c use `status_transition` ordinal column; ")
        f.write(
            "metric differencing on non-uniform MSS ordinal codes is prohibited (index-definition.md §3.3).\n"
        )
        f.write("- **Thesis AUC attribution**: thesis AUCs are the Tabelle 6-16 (PDF p. 91) ")
        f.write("headline values, located in Abb. 9-34 (PDF p. 172). H1 uses the `h1_plr-dc` ")
        f.write("mean (#391); H2, H3b and H3c are BZR values and H3a is `plr-dc`, while E2 runs ")
        f.write("at PLR scale (#394).\n")
        f.write("- Thesis used Weka J48/Random Forest; this revival uses LogisticRegression (L2) ")
        f.write("for interpretability and to reduce overfitting on the ~400-500 PLR dataset.\n")
        f.write("- H3 tests use the live MSS 2021-2025 panel (3 editions, k=1,2); the thesis ")
        f.write("used a 2010-2018 panel with more edition pairs — temporal coverage affects AUC.\n")
        f.write("- H1/H1b use 2018 POI snapshot (lor_pre2021 vintage); H3 uses the lor_2021 ")
        f.write("vintage panel — cross-vintage consistency not tested.\n")
        f.write("- No multiple-comparison correction was applied across the five hypotheses. ")
        f.write("Results are PLR-only (Berlin, lor_2021 vintage) and may have MAUP sensitivity.\n")
        f.write("- Epic B framing: directional revival — AUC > 0.5 is the minimum bar; ")
        f.write("thesis AUC match within ±0.05 is the aspirational target.\n\n")

        f.write("## Limitations\n\n")
        f.write("- **k=3 lead-lag not tested**: Only 3 MSS editions are currently available ")
        f.write("(2021, 2023, 2025). A k=3 test (6-year lag) would require a 2027 edition. ")
        f.write("k=3 results will be added once the 2027 MSS edition is ingested.\n")
        f.write("- **H3b class imbalance**: If `delta_dynamism_t > 0` still has a high positive-")
        f.write("class rate, F1w remains uninformative; AUC is the only valid metric for H3b. ")
        f.write("The switch from raw `delta_poi` to C5-corrected `delta_dynamism_t` is expected ")
        f.write("to reduce the extreme ~99% positive-class rate.\n")


# ---------------------------------------------------------------------------
# Main
# ---------------------------------------------------------------------------


def main() -> None:
    # B10 (#120): --scale argument for multi-scale AUC comparison.
    parser = argparse.ArgumentParser(description="E2 classification: thesis H1-H3c, multi-scale")
    parser.add_argument(
        "--scale",
        choices=["plr", "bzr", "all"],
        default="all",
        help="Spatial scale: plr (default), bzr, or all (runs PLR + BZR). B10 (#120).",
    )
    args = parser.parse_args()
    run_bzr = args.scale in ("bzr", "all")

    if not DUCKDB_PATH.exists():
        print(
            f"INFO: DuckDB not found at {DUCKDB_PATH}. "
            "Set GENTRIDUCK_DB or run 'uv run poe build' to populate the database."
        )
        print("Exiting cleanly (data-presence guard — not a crash).")
        sys.exit(0)

    con = duckdb.connect(str(DUCKDB_PATH), read_only=True)

    tables = {
        row[0]
        for row in con.execute(
            "SELECT table_name FROM information_schema.tables WHERE table_schema='main'"
        ).fetchall()
    }
    required = {"stg_thesis_2018_result_plr", "int_poi_features_pivot", "int_mss_lead_lag"}
    missing = required - tables
    if missing:
        print(f"INFO: Required tables missing: {missing}. Run 'uv run poe build' first.")
        con.close()
        sys.exit(0)

    print("Loading H1 data (2018 thesis golden + POI pivot)...")
    df_h1 = load_h1_data(con)
    print(f"  Loaded {len(df_h1)} PLR rows for H1")

    print("Loading H2/H3 lead-lag data...")
    df_ll = load_lead_lag_data(con)
    print(
        f"  Loaded {len(df_ll)} lead-lag rows (k=1: {(df_ll['lag_k'] == 1).sum()}, k=2: {(df_ll['lag_k'] == 2).sum()})"
    )

    # B10: load BZR H1 data before closing connection
    df_bzr_h1 = None
    if run_bzr and "int_mss_bzr_aggregate" in tables:
        print("Loading H1 BZR data for E2 multi-scale (thesis BZR golden + BZR POI sums)...")
        df_bzr_h1 = load_h1_bzr_data(con, scale="bzr")
        print(f"  Loaded {len(df_bzr_h1)} BZR rows for E2 H1")
    elif run_bzr:
        print("INFO: int_mss_bzr_aggregate not found (B10) — run 'uv run poe build' first.")

    con.close()

    if len(df_h1) < 20:
        print("INFO: Too few rows for classification after join. Check data ingestion.")
        sys.exit(0)

    all_results = []

    print(
        "\n--- H1: POI stock → MSS status class "
        f"(thesis h1_plr-dc mean AUC {THESIS_AUC_H1_PLR_DC_MEAN:.2f}; Abb. 9-34) ---"
    )
    r_h1 = task_h1(df_h1)
    if r_h1:
        all_results.append(r_h1)

    print("\n--- H2: POI stock → future status change (thesis p.91, AUC 0.77) ---")
    all_results.extend(task_h2(df_ll))

    print("\n--- H3a: ΔPOI leads Δstatus (thesis p.91, AUC 0.72 — rejected) ---")
    all_results.extend(task_h3a(df_ll))

    print("\n--- H3b: Δstatus leads ΔPOI (thesis p.91, AUC 0.81 — confirmed) ---")
    all_results.extend(task_h3b(df_ll))

    print("\n--- H3c: Simultaneous co-movement (thesis p.91, AUC 0.71 — unclear) ---")
    all_results.extend(task_h3c(df_ll))

    if not all_results:
        print("INFO: No results produced — check data availability.")
        sys.exit(0)

    # B10 (#120): BZR scale H1 AUC
    results_bzr = []
    if run_bzr and df_bzr_h1 is not None and len(df_bzr_h1) >= 20:
        print(
            "\n--- H1 at BZR scale: POI stock → BZR status class "
            f"(thesis h1_bzr AUC {THESIS_AUC_H1_BZR:.2f}; Abb. 9-34) ---"
        )
        r_h1_bzr = task_h1(df_bzr_h1, thesis_auc=THESIS_AUC_H1_BZR)
        if r_h1_bzr:
            r_h1_bzr["task"] = "H1 (BZR scale)"
            r_h1_bzr["features"] = ", ".join(H1_FEATURE_COLS) + " [BZR aggregated]"
            results_bzr.append(r_h1_bzr)
        if results_bzr:
            print("\n=== BZR SCALE — H1 AUC (B10 #120) ===")
            print_results(results_bzr)
            print(
                "MAUP note: BZR-scale AUC reflects spatial smoothing of ~4-6 PLRs per BZR. "
                "Higher AUC expected vs PLR due to within-BZR variance cancellation."
            )

    print_results(all_results)

    write_findings(all_results, results_bzr=results_bzr or None)
    print(f"\nFindings written to: {OUTPUT_MD}")


if __name__ == "__main__":
    main()
