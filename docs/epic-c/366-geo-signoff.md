# #366 geo-DS sign-off (R-C1)

Verdict: PASS

Produced in a **separate spawn (not R4)**. HEAD 2eddc83a9, diff ad4acb135..2eddc83a9. Mapping SHA 2932d7a8c.

## Rationale

- **(a) Matched-set logic: verified in code.** In `evaluate()` S = areas with finite LQ in both the full and the
  without-format row, fixed before any bound is computed (S comes from `xf`/`xn` only). rho_full is
  recomputed on S with the same `rho` estimator and seed. The bounds and the without row are masked to S.
  `h1b_robustness_verdict` applies sign, |d| <= 0.05, CI and |rho_full| < 0.05 on S, and "not comparable" when
  |S| < 80% of n_full (n_full = the unmatched primary n). The stability table calls the same `evaluate()` per
  snapshot. Matches the clarification. All displayed S/n pairs are >= 90%.
- **Results vs pre-registration.** BER 2025 PASS (d -0.041), BER 2017 PASS (-0.043), HH 2025 FAIL (-0.076);
  stability BER all PASS, HH 2015-18 PASS and 2019-26 FAIL. These follow from the fixed rule. The tolerance, the
  60% threshold and the FAIL wording are unchanged. The D1a diagnostic stays log-only, and the maintainer's
  PASS-plus-neutral-note decision does not change the rule.
- **Seed** matches consult §3 (turkish/arab and german require a format token; italian unmapped; precedence
  1-5; dürüm/durum, shawarma/schawarma, gyro/gyros). The audit variants added are format tokens, so they are
  acceptable. Each row has an R-C2 source. The dbt build PASS=1338 and the invariance file (14 models unchanged)
  show that no shared taxonomy or mart moved. Coverage and reconciliation tests exist. ADR-0005: the model and
  seed are city-keyed.
- **OSM tag drift.** The caveat in the docs plus the pre-registered 60% rule, the two bounds and the D4b
  diagnostic are adequate. No seed_poi_tag_drift row is needed, because the cuisine tag feeds only this
  robustness row and not int_osm_poi_harmonized.
- **Tie-order flip (HH metadata, +/-0.0406): accepted by inference.** The results CSV changed only in the four
  H1b rows, and the clause says it is metadata only and reproducible. I do not require the unrounded proof.
  One residual question remains: why the unrounded values moved at all, when #366 does not touch H1 features.
  See F5 (optional).
- **HH D4b +0.235** (n 29, CI [-0.074, 0.561]) is shown in the table, but it is not discussed. See F4.

## Findings ID list (all non-blocking text edits; lint-only delta, R2)

- **F1 (low-medium, HH doc): Berlin numbers in the HH text.** The mandated D3 sentence says "about 37% ... to
  about 79%" and is correct for Berlin only. Add after it in the HH H1b section: "In Hamburg the share was
  32.7% in 2010 and 73.9% in 2026." Keep D3 verbatim.
- **F2 (low, HH doc): wrong boundary sentence.** The HH stability section carries "A panel on the 2021 Berlin
  boundaries therefore starts in 2021". Replace it for HH with: "The table lists only snapshots for which the
  panel's own area boundaries are available for each outlet; earlier outlet positions were assigned to different
  boundaries and re-allocating them would need area weights rather than outlet counts."
- **F3 (medium, E1b doc): borderline PASS must be visible in plain words.** After the BER 2025 result add: "This
  PASS is close to the tolerance. On the pre-registered matched set d is -0.041 against a tolerance of 0.05. On
  each row's own n (260 vs 241) it is -0.064, and the all-untagged bound gives -0.080 (bounds are not gated).
  Every Berlin snapshot 2021-2026 passes on the matched set." Do not name the internal diagnostic value.
- **F4 (medium, HH doc): D4b disclosure.** Add under the HH spatial-missingness table: "Coverage and status are
  positively associated in Hamburg in 2021-2026 (up to +0.235, 29 areas, CI includes 0; more areas have CIs
  n/a). Differential tagging may therefore contribute to the FAIL, and the check cannot separate this from a true
  format effect. This says nothing about who runs outlets." Also state that HH has few areas (n 50-99
  matched), so the rows are imprecise.
- **F5 (optional): bound n.** Bounds are masked to S but may lose further areas (smaller reduced parent). Report
  the bound's own n in the table or metadata. For the tie-order clause, one log line with the unrounded
  coefficients of the 10th and 11th Hamburg features would close the inference at no cost. Neither is required for PASS.

## Checks without findings

The 60%-literal clause (BER 2014 at 62.7% qualifies; HH 2015 at 60.9%) is present. No ethnic or migrant wording
was seen in the published rows (D5d), and the diagnostic values are not published (D1a). I did not run the
tests, the build or the doc string scan on the full MD files. I relied on the stated evidence for those.
