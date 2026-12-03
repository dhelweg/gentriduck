# #390 build determinism: geo-data-scientist sign-off (R-C1)

- **Date:** 2026-12-03. **Branch:** `feat/390-build-determinism` (code `860f6630a`, note `5ddc62bbb`).
- **Reviewed:** `docs/epic-c/390-rounding-note.md` (full), `transform/macros/exact_sum.sql`,
  diff `eea057436..HEAD` (stat), and spot-checks of `berlin_poi_kernel_weighted_counts.sql`
  and the `exact_sum` call sites.

**Verdict: PASS**

## Reasoning

1. **Kernel neutrality.** In `berlin_poi_kernel_weighted_counts` only the two `sum(...)` calls
   (`total_weight`, `weighted_count`) are swapped for `exact_sum(...)`. The bandwidth, the
   distance computation and CRS, the raw-weight function, the per-POI normalisation
   (`raw_weight / total_weight`) and the leakage guard are all unchanged. The only numerical
   effect is quantisation at 1e-18 per term, which is below double ULP at the observed magnitudes,
   plus a removed order dependence. The weights still sum to 1 per POI, up to float precision.
   This is methodologically neutral: an exact sum is closer to the mathematical value than a
   parallel float sum, so it is a numerical-fidelity fix, not a method change (Goldberg 1991).
2. **F1, the z-score moments.** Accept as documented. `avg` / `stddev_pop` over about 500 PLR
   (or about 140 Bezirksregionen) rows carry drift around 1e-16 relative, and the result is then
   rounded to 9 decimals. A flip needs a value within that noise of a 5e-10 half-step. The
   reviewer's rough 1e-5 per-row figure is plausible, and a flip would move a z by 1e-9, which is
   inferentially irrelevant: no flag or class threshold is that close. The note must still say
   plainly that the z-score columns are statistically stable, not structurally stable
   (finding G1). An exact-moment follow-up is optional (G2).
3. **F2, the `oa_type` pair 8.3e-10 apart.** Accept under the #363 §7 flag-1 precedent. Both
   values are mathematically distinct, and a merge into a tie would only change Spearman average
   ranks by 0.5 on one pair. Exact sums upstream now make the bucket assignment deterministic for
   this code, so a merge could only come from a code or input change, not from build noise.
4. **F4, the unrounded columns.** Accept. Rounding these to 9 decimals would merge 13 genuine
   pairs in [1e-12, 1e-9), which would destroy real ordering information. Because their inputs are
   exact-summed, they are already bit-stable. Leaving them unrounded is the more faithful choice.
5. **The note's own questions.** (1) Yes, accepted, see point 3. (2) Yes, accepted, see point 4.
   (3) Yes, `exact_sum` is accepted as the single structural addition. Its documented limits
   (finite terms, |term| < 2e20) are satisfied by every current call site: counts, weights,
   resident totals and prices.

The cross-build evidence supports the claim: 0 differing rows over 20 serving parquets, 0 inverted
or genuinely merged pairs, 0 flag or class changes, and a max shift of 1.3e-9. The evidence rests
on one build pair. That is acceptable given the structural argument for every exact-summed
column. G1 scopes the claim for the z-score columns, where that structural argument does not hold.

## Findings ID list (ADR-0027 R5: complete, single pass)

- **G1 (low, required text change, non-blocking).** Add this paragraph to
  `docs/epic-c/390-rounding-note.md` directly before the closing sign-off paragraph:
  > "Scope of the determinism claim. Columns derived only from `exact_sum` inputs are bit-stable
  > by construction. The z-score columns in `int_ewr_socioeco`, `mart_price_rent_dimension` and
  > `int_poi_status_dynamism` still use parallel `avg` / `stddev_pop`. Their stability after
  > `round(..., 9)` is statistical (about 1e-5 per-row chance that a value near a half-step flips
  > by 1e-9 between builds) and is evidenced by one build pair. Such a flip cannot change any
  > flag, class or rank inversion. Geo-DS accepted this in `390-geo-signoff.md` (F1)."
- **G2 (info, optional follow-up, not required for this PASS).** If strict bit-identity of the
  z-scores is ever needed (for example, for a published checksum), compute the moments from
  `exact_sum(x)`, `exact_sum(x*x)` and `count(*)` with a two-pass centred form:
  `exact_sum((x - mean)^2)`, using the exact mean. This avoids the cancellation of the one-pass
  formula. Track it as a separate ticket rather than in #390.
- **G3 (info, no change).** F2 and F4 are accepted as written in the note. No text change.
