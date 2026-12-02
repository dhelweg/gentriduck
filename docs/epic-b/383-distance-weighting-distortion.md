# #383 — Mass distortion in the 2018 thesis's distance weighting (divergence note)

Epic B, directional revival. This is a read-only analysis and changes nothing on the site or in the
warehouse. It answers the ADR-0017 C-1 question raised from the ADR-0010 geo sign-off: the thesis's
distance weighting does not conserve mass. Could that inflation, which differs from PLR to PLR,
carry part of the thesis's H1 result?

**Page convention.** "PDF p." is the page index of
`data/raw/mt2018/Helweg_Masterarbeit_final.pdf`. The printed page number is 12 lower; earlier
Epic B records cite printed pages, for example Tabelle 6-16 as "p. 78/79".

## 1. Bottom line

1. **The premise needs a correction.** The thesis's best H1 result, AUC 0.87 (Tabelle 6-16, PDF
   p. 91, `SimpleLogistic_3`, F1 0.79), was obtained on **Bezirksregionen (BZR)**. It was not obtained
   on the distance-weighted PLR data. Abb. 9-34 (PDF p. 172) row `h1_bzr`, column [10]
   (SimpleLogistic_3) reads AUC 0.87 and F1 0.79. The best `h1_plr-dc` value is **0.83** (Vote,
   column [18]). The thesis also states that BZR received **no** weighting factor ("Für die
   Bezirksregionen wurde kein Gewichtungsfaktor berechnet", §5.2.5.2, PDF p. 74). The plainest
   textual proof is §6.3.1 (PDF p. 85): "Der zweitbeste Klassifikator für die Bezirksregion ist ein
   sehr einfaches logistisches Regressionsmodell", with Abb. 6-4 captioned "H1/BZR". The 0.87 headline
   therefore cannot carry any distance-weighting artefact. ADR-0010 l.19 and l.318 and the #383
   issue text attribute the 0.87 to the distance-weighted data. That attribution is an erratum, and
   §6 lists the follow-up.
2. **The thesis never ran a hard-PLR H1 model.** The algorithm comparison was run only for `bzr` and
   `plr-dc` (§6.2.4, PDF p. 83: "einmal auf Basis der Planungsräume mit distanzgewichteten Daten,
   einmal auf Basis der Bezirksregionen"). The only hard-vs-weighted evidence in the thesis is
   Tabelle 6-6 (PDF p. 82). It counts AUC grades over all 486 experiments and all targets: `plr`
   B/C/D/F = 0/10/21/131, `plr_distcalc` = 2/19/44/97. The hard-vs-dc H1 AUC gap below is therefore
   **our reconstruction**, not a thesis number.
3. **The mass inflation is large and uneven**, but the OA design shields H1 from most of it. The per-PLR factor
   F = Σweighted ÷ hard has a median of 2.0 and ranges from 1.0 to 54.5. It correlates with
   centrality, POI density and MSS status (§3). However, every H1 feature is an **Offering Advantage
   (OA) ratio** (`71_oa_distcalc.sql`). Any per-receiving-PLR scale factor, such as dividing by the
   PLR's total weight, cancels out of every OA ratio exactly. (Precisely: it cancels in the local
   ratio num_i/den_i. The city reference Σnum/Σden can shift, but only by one constant per feature,
   which is a column rescale that leaves rank-based AUC and standardized models unchanged.) The
   thesis F_i itself is not such a scalar, because weighted counts are not hard counts × F_i. The
   mass-conserving fix, per-POI normalization, does not cancel, because it reweights each source
   PLR inside the neighbourhood mix. That channel has to be tested empirically, and it leaves the
   reconstructed H1 AUC unchanged: 0.768 vs 0.770 (logistic) and
   0.810 vs 0.810 (RF).
4. **Estimate.** Distance weighting raises the reconstructed H1 AUC by about +0.05 (logistic,
   0.720 → 0.771) and +0.04 (RF, 0.768 → 0.810). We attribute **≈ 0 of that gain** to the
   non-normalization artefact. The gain comes from spatial smoothing of neighbourhood composition.
   A conservative upper bound comes from partialling out log W and log F, which also removes
   genuine centrality signal: **≤ 6 % (logistic) to ≤ 14 % (RF)** of the gain. Both bounds fall
   within about 1 CV standard error.
5. **Where the artefact does bite: per-capita stock correlations (H1a–c).** The thesis's
   `plr_distcalc` correlation rows in Tabelle 6-12 to 6-14 (PDF p. 87–88) use non-OA per-capita
   stocks. Those values *are* scaled approximately by F, and F correlates with status. §5 gives the reconstructed
   effect, which is small and attenuating, not sign-flipping.

**Directional verdict.** The distance-weighting artefact does not undermine the thesis's H1
headline. The AUC 0.87 (`SimpleLogistic_3`; best 0.88, Vote) was obtained on BZR, where the thesis
applied no weighting (§5.2.5.2, PDF p. 74; §6.3.1, PDF p. 85), so it cannot contain this artefact.
This concerns the 2016 thesis result only. It is not a re-test of H1 on current data. The BZR
figures are also best-of-16-algorithm maxima on 137 units (the mean across algorithms is 0.80),
and the BZR status target was recomputed by the thesis, not taken from the official MSS. For the
plr-dc H1 models (best 0.83), the evidence is our sklearn reconstruction, not Weka. In that
reconstruction, weighting adds +0.04 to +0.05 AUC over a hard-PLR baseline that the thesis itself
never ran. Per-POI normalization removes none of that uplift, and the artefact accounts for at
most 6–14 % of it (§4). We read the uplift as neighbourhood smoothing rather than double-counted
mass. The ADR-0010 criticism remains valid for any **level/per-capita** use of the thesis
weighting (§5), and ADR-0010's per-POI normalized Gaussian kernel stays the right default.

## 2. Reconstruction of the thesis weighting

| Element | Thesis source | Reconstruction |
|---|---|---|
| Kernel `dist_weighted = max(3^(−d) − 0.1·d, 0)`, d in km. Gives 100 % at 0, 53 % at 0.5 km, 23 % at 1 km, 0 from ≈ 1.64 km | Java `AreaDistance` constructor, Abb. 9-30 (PDF p. 166); prose §5.2.5.1 and Abb. 5-14 (PDF p. 73) | Implemented verbatim. Zero crossing at 1.6406 km. |
| Distance = haversine between **bounding-box centres** of the PLR polygons (`getBounds2D().getCenterX/Y()`), not true centroids | `LorCalculator`, Abb. 9-29 (PDF p. 164–165) | Bbox centre of the pre-2021 PLR polygons (`data/raw/berlin/lor/pre2021_plr.parquet`, 448 PLR, reprojected EPSG:25833 → 4326), haversine with R = 6371 km |
| Self-weight 1 (d = 0); full 447 × 447 cross join; filter `dist_weighted > 0` | Tabelle 9-11 (PDF p. 168); `45_osm_poi_features_domain_piv_distcalc.sql` l.56–57 | Same |
| Weighted count `Σ_j anz_j · w_ij`, grouped by `fromareaname`, **no normalization** | `45_osm_poi_features_domain_piv_distcalc.sql` l.54–57 (the same pattern appears in `46_…` and `47_…_distcalc.sql`) | `S = W · N` |
| Per-capita: weighted count ÷ (**receiving** PLR's `ee`/1000) | `80_result_full_distcalc_plr.sql` l.235–247 | Hard counts recovered as `stock · ee / 1000` from the hard golden |
| OA = (num/den)_PLR ÷ (Σnum/Σden)_city | `71_oa_distcalc.sql` with `70_oa_helper_disctcalc.sql` | Parsed from the SQL. All 85 H1 features resolved. |

**Validation against the thesis goldens** (`reference/goldens/20180909_result_full_plr{,_distcalc}.csv`,
`zeit = 201612`, 436 PLR):

- Reconstructed vs golden weighted domain stocks: Pearson r = **0.9993**, median ratio of PLR totals
  = **1.0000**.
- Reconstructed vs golden OA over the 85 H1 features: hard r = **0.9998**, dc r = **0.9989**.

The small residual comes from the 11 PLR that have POIs but are absent from the goldens (fewer
than 300 residents or no EWR row). Their POIs are unknown here and were set to 0. **Reconstructed:**
the kernel matrix, W, and all reconstructed OA. **Taken from the thesis:** the golden stocks, golden
OA, the class labels `status_klasse_prj_bi` and `status_index`, and the Weka AUCs quoted in §1.

## 3. Inflation factor: distribution and correlates

Two measures are reported:

- **F_i = Σ_d dc_stock ÷ Σ_d hard_stock** per receiving PLR, using the 13 domain stocks; `ee`
  cancels. This is the quantity the issue asked for, computed directly from the **goldens**.
- **W_j = Σ_i w_ij**, the number of times one POI located in PLR j is counted city-wide. The matrix
  is symmetric, so W_j is also j's row sum. This is the pure non-normalization artefact and does
  not depend on the POI data.

| Quantile | 0 | 5 % | 25 % | 50 % | 75 % | 95 % | max |
|---|---|---|---|---|---|---|---|
| F (golden) | 1.00 | 1.00 | 1.37 | 2.01 | 3.31 | 5.96 | 54.49 |
| W (reconstructed) | 1.00 | 1.00 | 1.44 | 1.96 | 2.70 | 3.61 | 4.51 |
| centroids within 1.64 km | 0 | 0 | 3 | 6 | 9 | 13 | 17 |

City-wide, the weighted variant carries **2.20×** the real POI mass. A uniform 2.2 would be harmless
after z-scoring or OA; the problem is the spread around it. The F tail (max 54) comes from PLR with
very few own POIs surrounded by POI-rich neighbours.

Correlations (n = 436). For F, the Pearson value is computed on log F. `status_index` is the MSS
Status index, where **higher = worse** (#375).

| | Spearman F | Pearson log F | Spearman W | Pearson W |
|---|---|---|---|---|
| POI per km² (hard) | +0.38 | +0.21 | +0.70 | +0.59 |
| POI per 1000 residents (hard) | −0.13 | −0.05 | +0.13 | +0.07 |
| distance to Alexanderplatz (km) | −0.46 | −0.42 | −0.61 | −0.57 |
| centroids within 1.64 km | — | — | +0.94 | +0.94 |
| PLR area (km²) | — | — | −0.80 | −0.49 |
| **MSS status_index** | **+0.28** | **+0.24** | **+0.30** | **+0.22** |
| F ~ W | +0.81 | +0.74 | | |

The inflation is a **centrality/compactness artefact**. Small PLR with many nearby
bbox-centres get up to 4.5× multiplicity. It also correlates with a *lower* MSS status (MSS 2017, data as of
31.12.2016). This is an area-level association in the index, not a statement about residents, and
we have not decomposed it causally. It is not confined to a few inner-city districts. Among the
top-quartile-W PLR, the share in the low status class is 88 % in Neukölln (17 PLR), 62 % in
Friedrichshain-Kreuzberg (16) and 50 % in Mitte (18), but 23 % in Charlottenburg-Wilmersdorf (31).
W also correlates positively with status_index within 10 of the 12 Bezirke. It is better read as a
property of urban form in the PLR geography (small, densely built PLR; ρ(W, area) = −0.80) than as
a feature of particular neighbourhoods. Used on its own,
the artefact predicts the binary status class at AUC ≈ 0.61, the same as POI density (0.61) or
distance to the centre (0.59).

## 4. How much of the H1 hard → distance-weighted gain could be artefact?

Setup (reconstructed, not Weka):
- Target: `status_klasse_prj_bi` (251 hoch / 185 niedrig).
- Features: the 85 OA stock features of the thesis's own H1 file
  `data/raw/mt2018/data/ready_4_ML/20180909_h1_plr-dc_oa_bi.arff`.
- Validation: 10-fold stratified CV, repeated 10× (logistic) or 5× (RF), seed 42. Mean AUC ± SE
  over folds.
- Models: logistic regression (L2, C = 0.1, standardized) and random forest (300 trees).
- Partialling out: each feature is OLS-residualized on [1, log W, log F]. This step does not use
  the target, so it introduces no label leakage.

| Variant | Logistic AUC | RF AUC |
|---|---|---|
| A — hard PLR OA (golden) | 0.720 ± 0.006 | 0.768 ± 0.010 |
| B — dc OA (golden = thesis data) | **0.771** ± 0.005 | **0.810** ± 0.010 |
| B2 — dc OA (reconstructed) | 0.770 ± 0.006 | 0.810 ± 0.009 |
| C — dc OA, **per-POI normalized** (w_ij / W_j, mass-conserving) | 0.768 ± 0.006 | 0.810 ± 0.009 |
| D — B with log W and log F partialled out | 0.743 ± 0.006 | 0.797 ± 0.010 |
| E — A with log W and log F partialled out | 0.695 ± 0.007 | 0.761 ± 0.010 |
| artefact only [log W, log F] | 0.609 | 0.580 |

Our sklearn RF on the thesis dc data gives 0.81. The thesis's Weka RandomForest on the same file
gives 0.82 (Abb. 9-34, `h1_plr-dc` column [2], PDF p. 172). The two agree directionally.

Reading the table:
- **Gain from distance weighting:** +0.051 (logistic) and +0.042 (RF).
- **Per-POI normalization (C − B):** −0.003 and 0.000, which is within one SE. OA is invariant to a
  receiving-PLR scale factor (up to one constant per feature), so the only channel left for non-normalization is the *relative* weight
  of source PLR inside each neighbourhood mix. That channel is empirically negligible here.
- **Gap after partialling (D − E):** +0.048 and +0.036. At most 6 % and 14 % of the gain could be
  linear W/F signal. This is an upper bound: W is collinear with genuine centrality and density
  (ρ = 0.70 with POI/km²), so partialling also removes real urban-structure signal. It lowers the
  hard variant too (A → E).

**Conclusion.** For the thesis's H1 models, the non-normalization artefact explains about 0 of the
plr-dc uplift, with an upper bound of 0.006 AUC. The uplift itself (+0.04 to +0.05) is
consistent with a spatial-smoothing / MAUP effect. One reading is that a 1.64 km neighbourhood is closer to the scale
at which offering structure and status co-vary, which is consistent with BZR scoring higher still
(Abb. 6-3, PDF p. 84). The higher BZR scores also reflect aggregation of the target itself
(ecological aggregation, MAUP; Openshaw 1984), so BZR and PLR AUCs are not directly comparable.

## 5. Where the artefact is not neutral: per-capita stock features

Non-OA features such as `c_cafe_stock` divide the inflated neighbourhood count by the receiving
PLR's own residents (`80_result_full_distcalc_plr.sql` l.235–247). That makes them scale with F,
and F correlates with status. Pearson r with `status_index` (reconstructed; hard and dc reproduce the plr and plr_distcalc rows of Tabelle 6-12, PDF p. 87:
−0.14 and −0.07 for cafés; the −0.13 in that table is the bzr row):

| Feature | hard | dc (thesis) | dc ÷ W (multiplicity removed) |
|---|---|---|---|
| c_cafe_stock | −0.135 | −0.072 | −0.096 |
| c_fast_food_stock | −0.038 | +0.005 | −0.036 |
| d_sport_und_erholung_stock | −0.069 | −0.043 | −0.077 |
| d_gastronomie_stock | −0.149 | −0.082 | −0.110 |

The artefact **attenuates** these already weak correlations by about 0.02–0.04. It biases them toward
0 or slightly positive, because the inflation sits in small, dense PLR, which on average have a lower MSS status. It does not
create any of the thesis's reported effects. The H1b fast-food result rests on the OA feature,
which is unaffected. The thesis's undecided verdicts for H1a ("weder gestützt noch verworfen", PDF p. 87) and H1c
("weder verworfen noch bekräftigt", PDF p. 88) stand.

## 6. Divergences, risks and follow-ups

- **Erratum candidate (not applied here).** ADR-0010 ("Context", l.19, and "References", l.318) says
  the AUC 0.87 ran on distance-weighted data. Per Tabelle 6-16 and Abb. 9-34, it was BZR. Fixing
  this touches `docs/adr/**`, so it needs a separate methodology-gated edit, which the PM should
  ticket. The substance of ADR-0010, a per-POI normalized Gaussian kernel, is unaffected and is
  reinforced by §5.
  The same misattribution appears in `docs/assessment/tickets/A6-spatial-weighting.md` l.7 and
  `docs/assessment/2026-06-19-pm-architect-review.md` l.137. It also has a substantive downstream
  effect. `analysis/e2_classification.py` (l.77, l.794) and
  `docs/epic-e/E2-classification-findings.md` (l.16, l.26, l.38) benchmark a hard-PLR H1 AUC
  (n = 436) against 0.87 and attribute the gap to a narrower feature set. The like-for-like thesis
  reference for a PLR result is `h1_plr-dc` (mean 0.76, best 0.83, `SimpleLogistic_3` 0.72;
  Abb. 9-34). The thesis has no hard-PLR H1 value. Tabelle 6-16 also mixes spatial units across
  hypotheses: H1 0.87, H2 0.77 and H3b 0.81 are BZR, while H3a 0.72 is plr-dc (Abb. 9-34). Any
  per-hypothesis benchmark must therefore take its unit from Abb. 9-34.
  `analysis/thesis_hypothesis_suite.py` l.131 already labels 0.87 as BZR. Fixes to `analysis/*.py`
  and `docs/adr/**` are methodology-gated and belong in follow-up #391, not in #383.
- **Public use (R-3).** If this finding reaches the G2 methodology page or other public text, keep
  it to "the thesis's H1 headline is not explained by the distance-weighting artefact". Do not
  publish per-PLR F/W listings next to status classes.
- Bbox centres, not polygon centroids, drive the thesis distances. For elongated or concave PLR the
  two differ. The revival's point-to-polygon approach (ADR-0010 §1) removes this.
- The reconstruction is not Weka: our absolute AUCs sit about 0.01–0.02 below the Weka figures.
  Only the *differences* are used.
- Single time slice (2016-12) and single target (H1). H2 and H3 also use OA-only feature files
  (`*_oa_bi.arff`). The scale-invariance argument carries over, but no AUCs were recomputed for
  them.

## Appendix — reproduction

Scripts (scratchpad, not committed; deterministic, existing venv libraries only):
`C:\Users\denni\AppData\Local\Temp\claude\4cd1cbf2f8a74905\0119692c-aef8-4adb-b9dd-49634b459f9d\scratchpad\383\recon.py`
and `corr_addon.py`, run as `uv run python recon.py <repo> <outdir>`. Key steps:

```sql
-- PLR bbox centres in lon/lat (thesis LorCalculator, Abb. 9-29) — DuckDB spatial
select cast(area_code as integer) raum_id,
       (ST_XMin(g4)+ST_XMax(g4))/2 lon, (ST_YMin(g4)+ST_YMax(g4))/2 lat
from (select area_code,
             ST_Transform(ST_GeomFromWKB(geometry_wkb),'EPSG:25833','EPSG:4326',true) g4
      from 'data/raw/berlin/lor/pre2021_plr.parquet');
```

```python
D  = haversine(lat_i, lon_i, lat_j, lon_j)            # km, R = 6371
Wm = np.maximum(3.0 ** (-D) - 0.1 * D, 0)              # AreaDistance, Abb. 9-30
N  = golden_hard_stock * ee / 1000                     # counts per PLR × feature
S  = Wm @ N                                            # 45_…_distcalc.sql l.54–57 (thesis)
S_poi = Wm @ (N / Wm.sum(1)[:, None])                  # per-POI normalized (ADR-0010 style)
F  = golden_dc[dom].sum(1) / golden_hard[dom].sum(1)   # inflation factor, from goldens
OA = (num/den)_i / (Σnum/Σden)                         # 71_oa_distcalc.sql
```

```sql
-- thesis original, reference/system/45_osm_poi_features_domain_piv_distcalc.sql l.49-61
select fromareaname as planungsraum, timeslice, domain, poi_state,
       sum(anz * dist_weighted) as anz
from osm_poi_features_domain osm
join lor_dist_planungsraum lor on lor.toareaname = osm.planungsraum
where dist_weighted > 0
group by fromareaname, timeslice, domain, poi_state
```
