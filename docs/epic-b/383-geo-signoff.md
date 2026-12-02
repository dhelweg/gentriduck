# #383 — Geo-data-scientist methodology sign-off (R-C1)

Branch `feat/383-distweight-distortion`. The changes are uncommitted at the time of writing.

**Scope.** This signs off `docs/epic-b/383-distance-weighting-distortion.md`, a read-only divergence
note. It changes no model, seed, analysis script or site page. The analysis scripts live in the
session scratchpad and are reproduced in the note's appendix.

**Nature of this record.** This is the author's self-attestation. The geo-DS both wrote and signed
off the note. An independent `gentrification-domain-expert` review is still required before
integration (R-C1).

## Checks performed

| Check | Result |
|---|---|
| Kernel taken verbatim from the thesis Java (`max(3^(−d) − 0.1·d, 0)`, Abb. 9-30, PDF p. 166) and consistent with the §5.2.5.1 prose (53 % at 0.5 km, 23 % at 1 km, 0 from about 1.64 km) | OK. Zero crossing at 1.6406 km |
| Distance basis: bbox centre and haversine, as in `LorCalculator` (Abb. 9-29) | OK. Implemented as written, and flagged as a divergence from true centroids |
| Reconstruction reproduces the golden weighted stocks | r = 0.9993, median total ratio 1.0000 (436 PLR) |
| Reconstructed OA reproduces the golden OA | hard r = 0.9998, dc r = 0.9989 |
| Reconstructed per-capita correlations reproduce Tabelle 6-12 | cafés: hard −0.135 vs thesis −0.14 (plr row), dc −0.072 vs thesis −0.07 |
| No target leakage | Partialling regresses features on log W and log F only. CV is stratified and repeated, with fixed seeds |
| Hard vs reconstructed numbers labelled | Yes, see note §2 and §4 |
| Polarity of `status_index` (higher = worse) | Applied per #375 |
| The "best H1 AUC 0.87" premise checked against the source | It is **BZR** (Tabelle 6-16, PDF p. 91; Abb. 9-34 `h1_bzr` column [10], PDF p. 172). The best plr-dc value is 0.83. The note records this as an ADR-0010 erratum candidate and does not edit the ADR |
| R-C2 citations | Every method statement cites a thesis page/section or a `reference/system` SQL line |

## Risks (non-blocking)

- Our AUCs come from sklearn, not Weka, and sit about 0.01–0.02 below the thesis values. Only the
  differences are interpreted.
- The partialling bound conflates the artefact with genuine centrality signal. It is reported as an
  upper bound, not as a point estimate.
- The 11 PLR missing from the goldens enter as zero POIs. The validation above bounds the resulting
  error as negligible.
- H2 and H3 were not recomputed. The scale-invariance argument covers their OA-only inputs.

## Recommendations

1. The PM should open a follow-up ticket to correct ADR-0010 l.19 and l.318 (0.87 = BZR, not
   plr-dc). That edit is methodology-gated.
2. Keep ADR-0010's per-POI normalized kernel as the default. §5 of the note shows that the thesis
   weighting does bias level and per-capita features.

## Verdict

The reconstruction is validated against the goldens, the numbers are labelled by provenance, and
the conclusions are bounded and directional.

Verdict: PASS

## Addendum 2026-12-02: domain review D-1 to D-5 applied

`docs/epic-b/383-domain-signoff.md` (FAIL, wording and citations only) required D-1 to D-5. All
five are applied to the note. R-1 (§6.3.1, PDF p. 85), R-2 (hedged MAUP reading) and R-3 (no
public per-PLR F/W listing next to status classes) are applied as well. In this file, the
Tabelle 6-12 check row now reads −0.14 (plr row).

**D-3 math confirmed, with one precision added.** For receiving PLR i, let num_i and den_i be the
weighted counts that enter an OA feature. Then OA_i = (num_i/den_i) / (Σ_k num_k / Σ_k den_k).

- For a per-receiving-PLR scalar c_i, such as 1/W_i or the per-capita 1/ee_i, the local ratio
  (c_i·num_i)/(c_i·den_i) = num_i/den_i, so c_i cancels exactly.
- The city reference becomes Σ c_k num_k / Σ c_k den_k. In general that differs from the original,
  but it is a single constant per feature: a column rescale. It does not change any rank-based AUC
  or any standardized or tree model.
- F_i is not a scalar applied to hard counts. Per-POI (column) normalization w_ij/W_j changes the
  relative weight of the source PLR j inside each mix, so it does not cancel. It had to be tested
  empirically, and it is (§4, C vs B: Δ AUC −0.003 / 0.000).

The domain's replacement wording is therefore correct. I added the city-reference precision to
note §1.3 and §4.

Verdict: PASS
