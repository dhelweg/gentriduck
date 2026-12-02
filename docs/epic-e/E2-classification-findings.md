# E2 Classification Findings -- Per-hypothesis AUC Comparison

- **Task:** scikit-learn classification with POI features, per-hypothesis AUCs
- **Issue:** #65
- **Date:** 2026-06-29
- **Regenerated:** 2026-12-02 (#391)
- **Method:** 5-fold stratified cross-validation (LogisticRegression L2), leakage guard

## Methodology

Each thesis hypothesis (H1-H3c from pp. 55-56, p. 91) is implemented as a binary classification task using **POI category counts** as features and **MSS social status / status change** as targets.  This corrects the prior implementation which used MSS indices as both features and targets.

All tasks use 5-fold stratified cross-validation (`StratifiedKFold(n_splits=5, shuffle=True, random_state=42)`) with a `LogisticRegression(C=1.0, L2)` classifier inside a `StandardScaler` pipeline.  A leakage guard (R-C3) asserts that no PLR `area_code` appears in both train and test folds of any single cross-validation split.

The per-hypothesis thesis AUC reference values are the Tabelle 6-16 (PDF p. 91) headline values, located per algorithm and spatial unit in Abb. 9-34 (PDF p. 172). Their spatial units differ by hypothesis (see each bullet); only H1 has been re-benchmarked to a PLR reference (#391), and H2/H3 re-benchmarking is #394:

- **H1 (PLR scale)**: thesis AUC = 0.76 = `h1_plr-dc` algorithm mean (Abb. 9-34, PDF p. 172; best 0.83 Vote, SimpleLogistic_3 0.72). The mean is used, not the best, because the best is a maximum over 16 algorithms on the same data whereas this script fits one untuned logistic regression. The thesis never ran a hard-PLR H1 model (§6.2.4, PDF p. 83), so the only PLR reference is the distance-weighted variant (`plr-dc`). This script uses hard point-in-polygon counts, so the comparison spans hard (revival) vs distance-weighted (thesis) assignment, together with other differences, and cannot isolate the effect of either. The thesis's 0.87 is the **BZR** result (`h1_bzr` col [10], Abb. 9-34; §6.3.1, PDF p. 85) and is used only in the BZR section below (#391; `docs/epic-b/383-distance-weighting-distortion.md` §1.1).
- **H2**: thesis AUC = 0.77 (MIXED UNIT: thesis value is BZR per Abb. 9-34, PDF p. 172; E2 runs at PLR scale; see #394)
- **H3a**: thesis AUC = 0.72 (h3a_plr-dc, Abb. 9-34, PDF p. 172)
- **H3b**: thesis AUC = 0.81 (MIXED UNIT: thesis value is BZR per Abb. 9-34, PDF p. 172; E2 runs at PLR scale; see #394)
- **H3c**: thesis AUC = 0.71 (MIXED UNIT: thesis value is BZR per Abb. 9-34, PDF p. 172; E2 runs at PLR scale; see #394)

## Results

| Task | N | Thesis AUC | Revival AUC | AUC std | F1w | F1w std | Leakage | Features |
|---|---|---|---|---|---|---|---|---|
| H1 | 436 | 0.76 | 0.7146 | 0.0454 | 0.6215 | 0.0588 | None — POI counts are independent of status_class_bi | total_poi_count, poi_cafe, poi_bar, poi_restaurant, poi_fast_food, poi_nightlife |
| H2 (k=1) | 1071 | 0.77 | 0.7426 | 0.0408 | 0.9113 | 0.0146 | None — POI at t predicts status transition from t to t+k | poi_count_t, poi_cafe_t, poi_bar_t, poi_restaurant_t, poi_fast_food_t |
| H2 (k=2) | 535 | 0.77 | 0.7286 | 0.0775 | 0.8785 | 0.0278 | None — POI at t predicts status transition from t to t+k | poi_count_t, poi_cafe_t, poi_bar_t, poi_restaurant_t, poi_fast_food_t |
| H3a (k=1) | 535 | 0.72 | 0.6290 | 0.1066 | 0.9443 | 0.0196 | None — C5-corrected dynamism at t precedes status transition from t to t+k | delta_dynamism_t (C5-corrected), dynamism_score_t |
| H3b (k=1) | 535 | 0.81 | 0.4506 | 0.0625 | 0.4167 | 0.0145 | None — status change at t precedes C5-corrected dynamism change | delta_status_ordinal (ordinal proxy), status_index_t |
| H3c (k=1) | 1071 | 0.71 | 0.6998 | 0.0454 | 0.9113 | 0.0146 | None — contemporaneous dynamism vs status trajectory | dynamism_score_t, poi_count_t |
| H3c (k=2) | 535 | 0.71 | 0.6924 | 0.1142 | 0.8785 | 0.0278 | None — contemporaneous dynamism vs status trajectory | dynamism_score_t, poi_count_t |

## Per-hypothesis Interpretation

### H1

**H1**: AUC = 0.7146 ± 0.0454 (thesis: 0.76) — within ±0.05 of thesis (-0.0454). F1w = 0.6215. n=436.

Partial agreement: AUC > 0.5 confirms above-chance classification. Like-for-like thesis PLR reference: `h1_plr-dc` mean 0.76 (best 0.83 Vote; SimpleLogistic_3 0.72; Abb. 9-34, PDF p. 172); gap to the mean -0.0454. The thesis's 0.87 is a BZR result (§6.3.1, PDF p. 85), not a PLR benchmark. The comparison is not like-for-like in spatial assignment: this model uses hard point-in-polygon PLR counts, while the thesis reference uses distance-weighted (`plr-dc`) Offering Advantage features. The thesis never ran a hard-PLR H1 model (§6.2.4, PDF p. 83), so the thesis itself cannot separate the two. On the thesis's own data, the #383 reconstruction found that distance weighting raised logistic AUC by about +0.05 over hard PLR (0.720 → 0.771; `docs/epic-b/383-distance-weighting-distortion.md` §4), which is the same order as this gap. Feature construction (raw counts here, OA ratios in the thesis), POI extract, algorithm and CV scheme also differ, so no single cause is asserted for the gap (#391). The gap (-0.0454) is at the edge of the ±0.05 band and equals one CV standard deviation (0.0454), so 'within ±0.05' is a borderline, reference-dependent call (gap -0.005 vs SimpleLogistic_3 0.72, -0.115 vs best 0.83), not a demonstrated match.

### H2

**H2 (k=1)**: AUC = 0.7426 ± 0.0408 (thesis: 0.77) — within ±0.05 of thesis (-0.0274). F1w = 0.9113. n=1071.

**H2 (k=2)**: AUC = 0.7286 ± 0.0775 (thesis: 0.77) — within ±0.05 of thesis (-0.0414). F1w = 0.8785. n=535.

### H3a

**H3a (k=1)**: AUC = 0.6290 ± 0.1066 (thesis: 0.72) — below thesis by -0.0910. F1w = 0.9443. n=535.

Diverges from thesis rejection: higher-than-expected AUC. Check for data leakage or panel period effects.

### H3b

**H3b (k=1)**: AUC = 0.4506 ± 0.0625 (thesis: 0.81) — below thesis by -0.3594. F1w = 0.4167. n=535.

**WARNING: one or more k values yield AUC < 0.5 (sub-chance).** Results must be reported per k, not as a single best:

- k=1: AUC = 0.4506 — Diverges from thesis (sub-chance AUC).

Diverges from thesis (H3b was only tentatively supported in the thesis (Tabelle 6-16: 'eher bestätigt')). Possible cause: MSS panel covers only 2021-2025 (3 editions); thesis used 2010-2018 (longer panel).

### H3c

**H3c (k=1)**: AUC = 0.6998 ± 0.0454 (thesis: 0.71) — within ±0.05 of thesis (-0.0102). F1w = 0.9113. n=1071.

**H3c (k=2)**: AUC = 0.6924 ± 0.1142 (thesis: 0.71) — within ±0.05 of thesis (-0.0176). F1w = 0.8785. n=535.

## Results — Section 2: H1 at BZR Scale (Bezirksregion, ~137 units, B10 #120)

| Task | N | Thesis AUC | Revival AUC | AUC std | F1w | F1w std | Leakage | Features |
|---|---|---|---|---|---|---|---|---|
| H1 (BZR scale) | 137 | 0.87 | 0.7383 | 0.0811 | 0.6506 | 0.0601 | None — POI counts are independent of status_class_bi | total_poi_count, poi_cafe, poi_bar, poi_restaurant, poi_fast_food, poi_nightlife |

> MAUP note (B10): BZR AUC reflects spatial smoothing (~4-6 PLRs per BZR). Higher AUC expected vs PLR due to within-BZR variance cancellation (thesis §3.2; index-definition.md §8). Not an independent confirmation.

## Divergences from 2018 Thesis

- **D1 polarity correction**: `status_index` is inverse-numeric — lower value = higher social status (index-definition.md §5 polarity table; int_mss_lead_lag.sql lines 19-23). H2/H3a/H3c targets corrected to `status_transition == 'worsened'` (ordinal transition column) instead of `delta_status_ordinal > 0`. Prior implementation labelled `delta_status_ordinal > 0` as 'status improves' — this was inverted (positive delta = status worsened, not improved).
- **H3 C5-corrected predictor**: H3a features and H3b target now use `delta_dynamism_t` (C5-corrected within-vintage dynamism change) not raw `delta_poi`. Raw `delta_poi > 0` had a ~99% positive-class rate reflecting OSM coverage growth artefact, not commercial succession (index-definition.md §2.4; C5 geo-DS sign-off).
- **Ordinal treatment**: H2/H3a/H3c use `status_transition` ordinal column; metric differencing on non-uniform MSS ordinal codes is prohibited (index-definition.md §3.3).
- **Thesis AUC attribution**: thesis AUCs are the Tabelle 6-16 (PDF p. 91) headline values, located in Abb. 9-34 (PDF p. 172). H1 uses the `h1_plr-dc` mean (#391); H2, H3b and H3c are BZR values and H3a is `plr-dc`, while E2 runs at PLR scale (#394).
- Thesis used Weka J48/Random Forest; this revival uses LogisticRegression (L2) for interpretability and to reduce overfitting on the ~400-500 PLR dataset.
- H3 tests use the live MSS 2021-2025 panel (3 editions, k=1,2); the thesis used a 2010-2018 panel with more edition pairs — temporal coverage affects AUC.
- H1/H1b use 2018 POI snapshot (lor_pre2021 vintage); H3 uses the lor_2021 vintage panel — cross-vintage consistency not tested.
- No multiple-comparison correction was applied across the five hypotheses. Results are PLR-only (Berlin, lor_2021 vintage) and may have MAUP sensitivity.
- Epic B framing: directional revival — AUC > 0.5 is the minimum bar; thesis AUC match within ±0.05 is the aspirational target.

## Limitations

- **k=3 lead-lag not tested**: Only 3 MSS editions are currently available (2021, 2023, 2025). A k=3 test (6-year lag) would require a 2027 edition. k=3 results will be added once the 2027 MSS edition is ingested.
- **H3b class imbalance**: If `delta_dynamism_t > 0` still has a high positive-class rate, F1w remains uninformative; AUC is the only valid metric for H3b. The switch from raw `delta_poi` to C5-corrected `delta_dynamism_t` is expected to reduce the extreme ~99% positive-class rate.
