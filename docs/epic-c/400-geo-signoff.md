# #400 geo sign-off: matched-panel H1b "without doner/kebab-type outlets" row

Verdict: PASS

Lens: geo-data-scientist (methodology). Separate session, not R4. Reviewed `git diff a40efb398 fe4ea95a8`
(code e8c55944c, docs fe4ea95a8); files `analysis/thesis_matched_panel.py`,
`analysis/thesis_hypothesis_suite.py` (move only), `docs/epic-e/E1c-matched-comparison-findings.md` §5,
`docs/epic-e/matched-comparison-{results.csv,metadata.json}`. I did not re-run the build; I read the code
paths, the rule text and the published tables.

## Rationale

The row applies the #366 rule to the matched grain. I found no new choice:

- Same mapping (`seed_fast_food_cuisine_map`, sha check), same 60% gate, same sign / |d| <= 0.05 / CI /
  |rho_full| < 0.05 conditions, same S-first definition and 80% "not comparable" rule
  (366-design-consult.md "Pre-registration clarification" items 1-4).
- Statistic is the matched panel's own estimator, block bootstrap and seed, against K_2025.
- The recomputed Fast Food LQ is asserted equal to the panel's own OA (R-C3 guard), so the row cannot
  drift from the primary matched H1b. The suite change is a pure move to module level.
- Wording keeps D1a/D3/D5a/D5d: no origin-type labels, descriptive, no causal or displacement claim,
  diagnostic values not published.

## Rulings on the open questions

- **Q1, per-city coverage gate at city-wide 2025: ruled correct.** The pre-registration defines coverage
  "per city x snapshot, over the whole city". The matched set is a subset of units, but the tagging
  process is city-wide, so the gate follows the pre-registered definition. BER 78.9%, HH 73.7%, both
  well above 60%. Spatial missingness is reported on the matched subset as report-only.
- **Q2, no BER-HH difference row: ruled correct.** The pre-registration is silent on a cross-city row.
  Adding one would be a new choice and would need a pre-registration under R4-excluded rules.
  Each city is read on its own. The doc already says so.
- **Q5, stability table with OA snapshots 2015-2026 against K_2025: acceptable.** It is the
  pre-registered "stability table" form (other primary snapshots at the same H1 outcome) and matches the
  suite (E1b lists 2026 against the same outcome). Table rows are descriptive and not gated, and the H1
  evaluation is at 2025, so the R-C3 ordering guard on the primary row is unaffected. The 2026 row is
  predictor-after-outcome and the HH 2015-2019 rows are a 6-10 year lag, so they read as a tolerance
  stability check, not as prediction. One disclosure sentence is recommended (G1).
- **Q7, bound lose areas on reduced base: accepted.** Existing suite behaviour, bounds are not gated and
  are masked to S. Recommend (optional) that the bound's own n is carried in metadata, as in #366 F5.
- **D1a "PASS + neutral note" for the matched BER row: faithful application, no fresh maintainer call
  needed.** The decision of 2026-12-04 fixed the pre-registered result as PASS, left the evaluation
  rule unchanged, and asked for one neutral public sentence. The matched BER row is the same
  pre-registered rule at a new grain, the diagnostic fails by the same magnitude (d about -0.10), and the
  note reuses that decision's constraints. It does not change a verdict, a rule or a threshold.
  Two cautions, neither blocking. (a) The sentence is the domain expert's text, so the domain gate must
  confirm the matched variant (it adds "close to the tolerance"). (b) Mention it in the handoff so the
  maintainer sees the extension. A fresh call would be needed only if the matched BER d crossed the
  tolerance or the note were extended to a row that FAILs; the HH row FAILs on the rule itself and needs
  no D1a note.
- **Reading of the results.** BER PASS is borderline (d -0.044 against 0.05; 2024 snapshot FAILs at
  -0.054; bound -0.073, not gated). The doc says "close to the tolerance". HH FAIL is stable (8 of 12
  snapshots; from 2019 on, every snapshot) and is reported with the pre-registered FAIL wording.
  Neither result is tuned, and neither is a displacement finding.

## Reviewer findings F1-F3

- **F1 (HH headline SUPPORTED vs robustness FAIL): optional but recommended; text-only.** No rule
  conflict: SUPPORTED is the primary H1b, FAIL is the pre-registered sensitivity of its magnitude.
  Sign and CI stay (rho 0.593 without, 0.673 full). A reader could still take the FAIL as refuting H1b.
  Replacement text, after the HH verdict table: "This FAIL means the size of the association moves by
  more than the pre-registered tolerance (0.08 against 0.05) when this food format is removed. The sign
  is unchanged and the association stays positive (rho 0.593); the headline H1b verdict is not
  re-scored by this row."
- **F2 (HH spatial-missingness CI shown as "-"): optional but recommended; text-only.** Replacement,
  under the HH missingness table: "Confidence intervals are not computed for the Hamburg rows (the
  report-only check has no bootstrap on the matched units there); rho and n are shown, and no verdict
  depends on them." Check this against the code first; if the intervals can be computed, compute them
  instead.
- **F3 (no test of the matched "not comparable" path): optional.** The 80% rule is pre-registered, but
  neither city reaches it (S/n >= 96%). A unit test with a synthetic S < 80% is cheap and worth adding
  at the next touch. Not required to integrate.

## Findings ID list

- **G1 (low, optional, text-only):** add under each city's stability table: "Snapshots are read against
  the same K_2025 outcome. Earlier snapshots precede it by several years and the 2026 snapshot follows
  it, so the table shows how stable the gated change is, not predictive ordering; the verdict is taken
  at 2025 only."
- **G2 (low, optional):** carry the bound's own n in the metadata (#366 F5).
- F1, F2, F3 as ruled above.

No finding blocks integration. If the text-only fixes are applied, lint is enough; no re-check needed
(R2).

## Sources (R-C2)

- `docs/epic-c/366-design-consult.md` (pre-registration, clarification, 2026-12-04 D1a decision),
  `366-geo-signoff.md`, `366-domain-signoff.md`.
- Spearman rank correlation with block bootstrap (matched panel's existing estimator, ADR-0004 and
  Epic E1c method); mapping `seed_fast_food_cuisine_map` (commit 2932d7a8c).
- Thesis (2018) H1 hypotheses as framed in Epic B (directional revival); OSM mapping-completeness bias
  per Epic C5 (coverage gate, bounds).
