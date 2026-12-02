# Geo-data-scientist sign-off — #386 + #388 (index-definition §1.4 / §5 / §3.5)

**Branch:** `feat/386-388-index-definition` (64fc69216, 23473d7b4, 33f8b1da2 on develop c34f0827c)
**Reviewer:** geo-data-scientist (R-C1)
**Date:** 2026-12-02

## 1. #388 — D1 polarity vs the 2018 thesis

- Source check: `reference/system/50_lor_mss_idx_bzr_idx.sql` l.12–18 maps z < −1 to `hoch` and
  z > 1.5 to `sehr niedrig`, so higher thesis `status_index` = lower status. The live MSS ordinal
  (1 = hoch … 4 = sehr_niedrig) runs the same way. The old "INVERSE, must flip" claim was false. The
  correction is right.
- Independent recomputation (read-only `data/gentriduck.duckdb`; `stg_thesis_2018_result_plr`, zeit
  201612, joined on the 8-char-padded `raum_id` to `stg_berlin_mss`, `lor_pre2021`, Spearman with
  average ranks for ties):
  - 2017 edition: n = 436, **ρ = +0.857**. This matches the doc.
  - 2015 edition: ρ = +0.840 in my run against the DE's +0.852. One PLR has a null live status, and
    tie and null handling move the third decimal. The 2015 figure does not appear in the changed docs,
    so this is not a finding.
  - Crosstab, 2017: live class 1 is 75/75 thesis `high`, classes 3 and 4 are 83/83 thesis `low`, and
    class 2 splits 176 `high` / 102 `low`. The "every class 3/4 is low, every class 1 is high"
    statement holds.
- §5 D1 worked example: it is now internally consistent. Class 4 means the most deprived and the
  highest value on the vulnerability-positive scale, and a high thesis z means `sehr niedrig`.
  Directions agree, the scales differ, and no flip is applied. The orientation column ("No flip
  required … same orientation as D2") agrees with the Note column and with §1.4. The trajectory
  narrative ("D1 numeric falls as a PLR gentrifies") is unchanged and still correct.
- `backtest.md` polarity paragraph: correct.

## 2. #386 — §3.5 trajectory rule

- Rule table: the code bound is 2.5 on both sides, and the CASE order in the table matches the
  stated CASE order.
- Guard equivalence: proof checked. Rows 4–5 are reached only after rows 2–3 fail, so
  `status_delta = 0` and first = last.
  - Row 4: with range ≤ 1 and first ≤ 2, the readings lie in {1,2} (mean ≤ 2, so the guard holds
    trivially) or in {2,3} with first = last = 2. In the second case mean = 2 + p₃, so mean ≤ 2.5 ⇔
    p₃ ≤ ½ ⇔ 2·count(≤2) ≥ n.
  - Row 5 is the mirror: {3,4} holds trivially; {2,3} gives mean = 3 − p₂ ≥ 2.5 ⇔ 2·count(≥3) ≥ n.
  - The equivalence holds conditional on the other row conditions, which the text implies ("in
    rows 4–5"). Treating the mean as an ordinal count guard is a defensible, documented exception to
    §3.1.
- Data check on `data/serving/fct_gentrification_trajectory.parquet`:
  - The parquet has 1,831 rows.
  - `mixed` rows are HH only, 6 in total: 3 with n = 1, 2 with range 2, and 1 that passes range ≤ 1
    but fails the guard.
  - Exactly 1 row has delta = 0, range ≤ 1, and a mean on the wrong side of 2.5. This matches the
    "decides only one Hamburg row" claim.
- #376 label table and the R-A8 superseded note: consistent with the domain-approved strings, and
  the original sign-off text is preserved. This is good audit practice.

## 3. Historical "inverse" wording — erratum now or follow-up?

A **follow-up** ticket, not this change. Reasons:

1. Most historical uses are *not wrong*. "Inverse-numeric" in the E1/E2/E5 findings, the B10
   domain sign-off, C1 and B2-OA means "higher number = worse status". That is true, and their
   expected signs are correct.
2. The documents that carry the false *vs-thesis flip* claim are `docs/epic-e/R-A2-domain-signoff.md`
   l.40, plus possibly R-A1, R-A3 and R-B2-geo. Each one needs individual triage, so adding the
   pointers here would widen a gated diff.
3. No numbers depended on a flip, because no model or script ever applied one. The risk is reader
   confusion only.

The follow-up should add a one-line erratum pointer to index-definition §1.4 (#388) in each sign-off
that asserts a vs-thesis flip. It should leave the signed text intact, as the R-A8 note does here,
and should not touch the correct "inverse-numeric = higher is worse" uses.

## 4. JSON

```json
{
  "verdict": "pass",
  "rationale": "Thesis SQL confirms higher z = lower status, the same direction as the live MSS ordinal. Independent Spearman rho = +0.857 (n=436, 2017) reproduces the DE figure. The §5 D1 example and polarity row are now consistent. The §3.5 rule matches the code. The mean-as-half-the-readings guard is proven equivalent given delta=0, range<=1 and first/last in band. Mart counts (1,831 rows; 6 HH mixed; 1 guard-decided row) verified.",
  "risks": [
    "Historical sign-offs (R-A2 domain l.40, possibly R-A1/R-A3/R-B2-geo) still assert a vs-thesis flip; risk is reader confusion only, no computation depended on it.",
    "2015-edition rho differs in the third decimal (0.840 here vs 0.852) because of tie/null handling; it is not cited in the changed docs."
  ],
  "recommendations": [
    "Open a follow-up to add erratum pointers (index-definition §1.4, #388) to the sign-offs that claim a vs-thesis flip, without rewriting signed text or touching correct 'inverse-numeric = higher is worse' usages.",
    "If the 2015 rho is ever published, state the tie method and null exclusion."
  ]
}
```

Verdict: PASS
