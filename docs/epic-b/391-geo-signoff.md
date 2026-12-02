# #391 geo-data-scientist sign-off: H1 AUC attribution erratum and E2 re-benchmark

Reviewer: geo-data-scientist (R-C1). Scope: `git diff develop...HEAD` on `feat/391-auc-attribution`
(402d08475, 307748be0, 7c9a72dc9; base 95ac59022).

## 1. Citations

The poppler PDF renderer is not available on this host, so I could not re-render the pages in this
session. I checked every citation against the page-level evidence I recorded in #383
(`docs/epic-b/383-distance-weighting-distortion.md` §1.1 and §6), and all of them match:

- Abb. 9-34, PDF p. 172: row `h1_bzr` col [10] SimpleLogistic_3 = 0.87; `h1_plr-dc` has mean 0.76, best 0.83 (Vote [18]) and SimpleLogistic_3 0.72. Correct.
- §6.3.1, PDF p. 85: "zweitbeste Klassifikator für die Bezirksregion", Abb. 6-4 "H1/BZR". Correct.
- §5.2.5.2, PDF p. 74: no weighting factor was computed for BZR. Correct.
- §6.2.4, PDF p. 83: H1 ran on plr-dc and BZR only, with no hard-PLR H1 model. Correct.

The errata in ADR-0010, `spatial-methods.md`, A6 and the PM review are additive notes. The accepted
text is left unchanged, and each note says the ADR decision is unaffected. This is the correct way to
amend these documents.

## 2. Benchmarking against the mean rather than the best: defensible

The best value (0.83) is a maximum over 16 Weka algorithms selected on the same CV data. That makes
it a winner's-curse estimate, so it is the wrong yardstick for one untuned L2 logistic regression.
The mean (0.76) is a reasonable algorithm-agnostic reference. The closest like-for-like figure is
actually SimpleLogistic_3 (0.72), which is a logistic model like ours. Against that figure the gap is
about −0.005. The text discloses all three numbers (mean, best and SimpleLogistic_3), so a reader can
re-benchmark. Accepted.

## 3. Is "within ±0.05 (−0.0454)" presented honestly? Not fully

- The gap equals one CV standard deviation (0.0454). The band is a fixed heuristic and not a
  statistical test. The verdict category also depends on the reference: the result is "within"
  against the mean and the SimpleLogistic_3 figure, but −0.115 against the best.
- The earlier run gave std 0.0194. The new run gives 0.0454 after only the row order changed. This
  shows how sensitive a single 5-fold split is. The ORDER BY fix makes the result reproducible but
  not more precise.
- The interpretation paragraph is careful: it says "Partial agreement" and asserts no cause.
  However, the headline line reads as a match. This needs a caveat (required change R1).
- "No part of the gap is attributable to hard-vs-weighted assignment" holds logically, because the
  thesis never ran a hard-PLR model. It is also consistent with #383, where hard and dc gave the same
  logistic AUC (0.768 vs 0.770). Accepted.

## 4. H2/H3 mixed-unit references: noted only in code

The `THESIS_AUC` comments in `analysis/e2_classification.py` correctly mark H2, H3b and H3c as BZR
values and H3a as plr-dc. The public findings file `docs/epic-e/E2-classification-findings.md` still
says "reconstructed from p.91 narrative" for these rows and gives no mixed-unit warning. The code
comment also says "Follow-up ticket pending", but the ticket exists (#394). Required change R2.

## 5. Determinism

The ORDER BY keys are unique per row: `raum_id` for PLR and BZR, `bezirk_code` for Bezirk, and the
composite key `(area_code, lag_k, edition_t, edition_tk)` for lead-lag. With `random_state=42`, the
folds are now reproducible. Accepted.

## Required changes (exact text)

**R1.** In `write_findings` in `analysis/e2_classification.py`, at the H1 partial-agreement
paragraph, append the following sentence after "No cause is asserted for the gap (#391).", then
regenerate the findings:

> "The gap (-0.0454) is at the edge of the ±0.05 band and equals one CV standard deviation (0.0454),
> so 'within ±0.05' is a borderline, reference-dependent call (gap -0.005 vs SimpleLogistic_3 0.72,
> -0.115 vs best 0.83), not a demonstrated match."

Write the numbers from the result variables (`gap`, `best['auc_std']`) and do not hard-code them.

**R2.** In the reference list in `write_findings`, render the H2, H3b and H3c bullets as
`- **{hyp}**: thesis AUC = {auc:.2f} (MIXED UNIT: thesis value is BZR per Abb. 9-34, PDF p. 172;
E2 runs at PLR scale; see #394)`. Render the H3a bullet as `(h3a_plr-dc, Abb. 9-34, PDF p. 172)`.
In the `THESIS_AUC` comment block, replace "Follow-up ticket pending." with "Follow-up: #394.".

When R1 and R2 are applied and the findings are regenerated, this sign-off converts to PASS
without further methodological review. Only a check that the text was applied is needed.

```json
{"verdict":"concerns","rationale":"Citations correct; benchmarking against the mean is defensible; the errata are handled additively. The H1 'within ±0.05' headline lacks a caveat that the gap equals one CV std and depends on the chosen reference; the H2/H3 mixed-unit references are flagged only in code comments and not in the public findings.","risks":["Readers take 'within ±0.05' as a reproduction of H1 PLR","H2/H3 comparisons with BZR values presented as like-for-like PLR","Single 5-fold CV std is unstable (0.019 to 0.045 from a row-order change alone)"],"recommendations":["R1 caveat sentence","R2 mixed-unit labels in findings plus #394 reference","Later: repeated stratified CV (e.g. 10x5) for E2 AUC intervals"]}
```

## Addendum 2026-12-02: response to domain D-1

**I agree with D-1 and withdraw the §3 acceptance** of the sentence "no part of the gap is
attributable to hard-vs-weighted assignment". I misread the #383 §4 table. The figures I cited,
0.768 vs 0.770, are variant C vs B2, which is the per-POI mass-normalisation test. They are not the
hard-vs-dc comparison. The hard-vs-dc comparison is A 0.720 vs B 0.771 (logistic), an uplift of
about +0.05. The revival uses hard `ST_Within` counts, so E2 H1 is a hard-vs-weighted comparison.
Assignment is a plausible contributor of the same order as the −0.0454 gap. The other differences
are confounded with it (raw counts vs OA ratios, POI extract, algorithm, CV), so its share cannot be
quantified here. One caveat applies: variant A uses OA features, while the revival uses raw counts.
The closeness of 0.720 and 0.7146 is therefore suggestive, not a like-for-like match. The domain's
wording ("same order", "no single cause is asserted") already respects this.

**Agreed single text.** The data-engineer applies one combined change set:
- the domain's D-1/D-2 H1 paragraph (`391-domain-signoff.md`). It already contains my R1 caveat
  verbatim, so it **replaces R1**. One text is fine;
- the domain's D-1b reference-bullet replacement, endorsed as written;
- the domain's D-3 intro and Divergences replacements, endorsed;
- my R2 (mixed-unit labels for H2/H3b/H3c, the plr-dc label for H3a, and "Follow-up: #394.").
  R2 is compatible with D-3.

When this set is applied and the findings are regenerated, the sign-off converts to PASS after a
check that the text was applied.

## Addendum 2026-12-02 (2): re-review of 04e3e1c9d

I checked `git show 04e3e1c9d` and the regenerated `docs/epic-e/E2-classification-findings.md`.
The change set is applied as agreed:
- the D-1/D-2 H1 paragraph, including the R1 caveat (l.41);
- the D-1b bullet (l.17);
- the D-3 intro (l.15) and the Divergences bullet (l.84);
- R2, verbatim: H2, H3b and H3c are marked MIXED UNIT with #394, H3a is labelled
  `h3a_plr-dc`, and the code comment reads "Follow-up: #394.".

The run-dependent numbers (gap, std, gap vs SimpleLogistic_3, gap vs best) are computed from
variables. The 0.72 and 0.83 are cited constants. Three runs produce an identical sha256, and the
H1 and BZR values are unchanged.

**DE note on the fixed clause "equals one CV standard deviation".** This is acceptable now. The
output is deterministic on fixed data (identical sha256 across runs). Both numbers are printed next
to the clause, so a reader can check it, and today it is true (0.0454 = 0.0454). It is a latent
staleness risk, however. A data rebuild such as a new OSM extract could change the gap or the std,
and the clause would silently become false. The same applies to "at the edge of the ±0.05 band".
Non-blocking recommendation (fold into #394): make both clauses conditional. Write "equals
approximately one CV SD" only when |gap|/std is between 0.8 and 1.25, and otherwise state the ratio
"(≈ {abs(gap)/std:.1f} CV SD)". Write "at the edge of" only when |gap| is at least 0.04.

Verdict: PASS
