# #400 domain sign-off (R-C1): matched-panel H1b "without döner/kebab-type outlets" row

Verdict: PASS

This PASS holds only after the edits marked **apply before integration** (F1-F3) are applied. They are text-only (R2: lint, regenerate the E1c outputs, no full build, no re-check spawn). F4 and F5 are optional. If F1-F3 are not applied, treat this file as `concerns`.

- **Spawn:** separate spawn, **not R4**. gentrification-domain-expert, Opus (R6: public anti-stigmatisation and ethics framing of a döner/kebab robustness result).
- **Scope:** branch `feat/400-matched-no-kebab`, HEAD 00ca72761, diff `a40efb398..HEAD` (code e8c55944c, generated docs fe4ea95a8). Read: `analysis/thesis_matched_panel.py` (`_no_kebab_row`, `write_matched_findings`), `analysis/thesis_hypothesis_suite.py` (`h1b_broad_note`, `_h1b_d3_text`, `_h1b_fail_text`, `_h1b_spatial_text`, `_h1b_robustness_md`), `docs/epic-e/E1c-matched-comparison-findings.md` §2, §5 "H1b robustness on the matched grain" and §6, `docs/epic-e/matched-comparison-{results.csv,metadata.json}`.
- **Independence:** I read `400-geo-signoff.md` because the task asks me to rule on geo F1 and G1. My own findings F1-F5 do not depend on geo's verdict.

```json
{ "verdict": "pass",
  "domain_rationale": "The matched row applies the pre-registered #366 rule unchanged at the matched grain. It removes a food format, not an origin label (D1). It publishes only city x snapshot totals (D5a). No banned string and no diagnostic value is published (D5d, D1a). The BER PASS and HH FAIL follow the rule as fixed before the run. Text defects remain: the HH FAIL has no construct statement or non-attribution guard (D4c, R8), the HH spatial-missingness pattern that bears on the FAIL is not disclosed, and the BER note omits the failing 2024 snapshot.",
  "theory_risks": [
    "The HH FAIL block is followed directly by §6, which shows HH K correlating 0.91 with the share of children with a migration background (S1). A reader can link the two and read a food-format sensitivity as an origin finding.",
    "BER PASS next to HH FAIL invites an untested city-difference reading ('the döner effect is a Hamburg thing').",
    "The SUPPORTED cell of the without-format row in the §5 sensitivity table next to the FAIL verdict invites either 'H1b refuted in Hamburg' or 'the check is meaningless'.",
    "In HH the coverage-status association rises over the snapshots (−0.23 in 2015, +0.25 in 2025) while the gated d grows. Tagging differences are a live alternative to any reading about where outlets are."
  ],
  "recommendations": ["F1-F3 apply before integration", "F4, F5 optional", "Mention the D1a extension (Q5) in the handoff commit"] }
```

## Checks on the new §5 block, CSV rows and metadata (task item 4)

| Rule | Result |
|---|---|
| D1 (food format, not origin) | Met. Same seed and mapping SHA 2932d7a8c, asserted at runtime. |
| D1a (diagnostic internal only) | Met. `diag_cuisine_tag_ambiguity_upper` values are printed only as `[log-only]`. `grep -i "diag\|ambiguity"` finds nothing in the three artefacts. The only `-0.09x` value in `h1b_robustness` metadata is HH 2021 `d_unmatched` (−0.093), which is a pre-registered-rule value. |
| D2 (label) | Met. "döner/kebab-type", the format list includes dürüm, shawarma and gyros. |
| D3 (verbatim) | Met, with the #366 F2/F3 slot and coverage amendments (BER 37%→79%, HH 33%→74%, correct per city). |
| D5a (no area-level counts or shares) | Met. The metadata `h1b_robustness.{BER,HH}` carries `coverage_by_snapshot` and `stability` with city × snapshot `n_tagged`/`n_doner_kebab`/coverage only. `spatial_missingness` holds one aggregate rho per snapshot. There are no area-id keys, and the tables have no area rows. `web/**` is untouched. |
| D5d (word ban) | Met. `grep -niP '\b(turkish|arab|migrant|ethnic)'` (word-start, case-insensitive, positive control returns a hit) gives **0 hits** in `E1c-matched-comparison-findings.md`, `matched-comparison-metadata.json` and `matched-comparison-results.csv`. All final texts below were checked against the same regex. |
| D4c (FAIL wording, non-attribution) | **Not met for HH.** Only "A FAIL reads: H1b is sensitive to removing one food format" remains. The R8 construct statement and the operator/resident guard were suppressed together with the per-city composite text. F1 fixes this. |
| D4b (spatial missingness) | Table published. The HH pattern is not discussed and the missing CIs are unexplained (geo F2). F2 fixes this. |

## Rulings

### Q3: matched-grain wording for the Hamburg FAIL → F1 (final text below)

**What the FAIL means:** removing this food format lowers the matched Hamburg rank correlation between fast food and K by more than the pre-registered 0.05. Without it the association stays positive and clearly non-zero.

**What it does not mean:**
- It does not mean that H1b is refuted.
- It does not mean that this format causes, signals or follows disadvantage.
- It does not say anything about operators, workers, customers or residents.
- It does not read any area.
- It is not a city difference.

**Construct naming (R8 at the matched grain):** the matched K is unemployment, transfer receipt and child poverty (371 PR §3, core-3H). It does not contain the migration-background indicator, so the #366 R8 sentence about "the seven-indicator Sozialmonitoring composite" is wrong here, and suppressing it was correct. However, §6 of the same document shows that HH K correlates 0.905 with S1, so an "it is only labour-market data" reading would be false comfort. The text therefore says that K moves together with other area characteristics and that the check cannot say which of them the change relates to. It does not name S1 and does not point to §6, because pointing to §6 would create the very link we are guarding against.

### Q4: matched BER neutral note → confirmed, with one addition (F3)

- The wording is the #366 F1 note that the maintainer approved on 2026-12-04, with "matched Berlin (2025)" substituted.
- "Close to the tolerance" is accurate: d is −0.044 against 0.05.
- The note publishes no diagnostic value. It is rendered only when the matched diagnostic actually fails, because `h1b_broad_note` returns "" when `diag_verdict == "PASS"`.
- The note omits the one failing primary snapshot (2024, d −0.054): the "every snapshot passes" sentence drops out and nothing replaces it. Because the BER PASS is borderline, the note should disclose that symmetrically with the HH "8 of 12". F3 adds this.

### Geo F1 → confirmed in substance, merged into my F1

Geo F1's content ("concerns the size", "sign unchanged", "not re-scored") is all in the F1 text below. Use F1 instead of geo F1, so the HH block does not carry two overlapping paragraphs. Geo F1's "0.08 against 0.05" becomes "by 0.080, more than the pre-registered tolerance of 0.05", taken from the metadata.

### Geo G1 → confirmed with one added sentence (F4)

Geo's text is correct. I add one sentence because the HH table (PASS until 2018, FAIL from 2019) invites a "this format matters more and more" trend reading, and tagging coverage and the matched area count also change between rows. The final text is in F4. It is optional (low), but if G1 is applied, apply it in this form.

### Geo F2 → merged into my F2

The CI explanation belongs in the same paragraph as the HH pattern disclosure. See F2.

### Q5: D1a extension to the matched BER row → agree, faithful

- The 2026-12-04 decision fixed three things:
  1. the pre-registered result stands;
  2. the evaluation rule is not changed after the fact;
  3. one neutral sentence discloses the broader-definition sensitivity of the modern Berlin result, with the diagnostic values kept internal.
- The matched BER row is the same city, the same 2025 snapshot, the same rule and the same diagnostic. The diagnostic fails the same way (geo: d about −0.10). Only the grain differs (BZR instead of PLR).
- The decision leaves two alternatives, and both are worse:
  - publishing the PASS without the note would hide a sensitivity the maintainer chose to disclose;
  - changing the verdict would breach (2).
- "PASS + neutral note" is therefore the only reading consistent with both the pre-registration and the decision.
- Condition (as geo says): name the extension in the handoff commit. A fresh maintainer call is needed only if a matched or per-city row that the diagnostic fails on stops passing the primary rule, or if the note is reworded beyond F3.

## Findings ID list

All findings are text-only edits to generator strings, followed by a regeneration of E1c, the CSV and the metadata. Numbers come from the metadata, not from literals (ADR-0005). The values in braces below are rendered from the current run.

### F1 (high, apply before integration): HH FAIL lacks the D4c/R8 construct statement and the non-attribution guard

**Where:**
- `analysis/thesis_hypothesis_suite.py`, `_h1b_robustness_md`, the line `fail_txt = "" if matched else _h1b_fail_text(...)`. For `matched=True`, call a new `_h1b_fail_text_matched(metas, city)` (or `_h1b_fail_text` with a `matched` branch).
- Rendered in E1c §5 "Hamburg: H1b robustness check…", directly after the D3 paragraph and before "**Hamburg matched**, evaluated at…".
- The text is emitted only for a FAILing row with rho_full > 0 and rho_without > 0. It is city-agnostic (the city name comes from `CITY[c].label`), so a future matched BER FAIL gets the same text.

**Final text (prose):**

> Without this format the {Hamburg} association stays positive (rho {0.593} [{0.405}, {0.725}], against {0.673} on the same {66} areas), but it is smaller by {0.080}, more than the pre-registered tolerance of 0.05; {8 of the 12} primary snapshots give the same reading. The FAIL concerns the size of the association, not its direction, and it does not re-score H1b: the H1b verdict in §2 is read from the primary row, and the SUPPORTED entry for this row in the sensitivity table means only that the association without this format is still positive. The status measure here is the matched index K, built from unemployment, transfer receipt and child poverty (§1). Like any area index, K moves together with other characteristics of the same areas, so this check cannot say which of them the change relates to. The result says nothing about who runs, works at or visits these outlets, or about the people who live in these areas, and it is not a reading of any single area.

Placeholders:
- `{0.080}` = `abs(meta["d"])`.
- `{8 of the 12}` = the count of `stability` rows with verdict FAIL, then "of the", then `len(stability)`. If every row fails, render "every primary snapshot gives the same reading".
- Use 3-decimal formatting as in `_h1b_fail_text`.

**Final text (CSV `notes` short form):** append it to the HH matched H1b robustness row, after the coverage note, in `_no_kebab_row` (`analysis/thesis_matched_panel.py`, `spec["notes"]`), only when the verdict is FAIL.

> {HH} {2025}: FAIL concerns the size of the association only; sign unchanged and the association without this format stays positive; the H1b verdict is not re-scored; says nothing about operators, visitors or residents.

**Verify:** the HH block contains "not re-scored" and "who runs, works at or visits". The BER block does not contain this paragraph. The D5d regex still gives 0 hits.

### F2 (medium, apply before integration): HH spatial-missingness pattern and missing CIs not disclosed

This merges geo F2.

**Where:**
- `_h1b_robustness_md`, after the spatial-missingness table, for `matched=True`, using a matched variant of `_h1b_spatial_text`.
- Trigger: same rule as the suite. The row FAILs, and every recent (≥ 2021) rho is > 0. HH meets it: +0.076, +0.054, +0.112, +0.218, +0.245, +0.008.
- Unit word: "Stadtteile" for HH, "Bezirksregionen" for BER. Status phrase: "a higher K (more disadvantage)".
- **Code fix needed:** in `_h1b_spatial_text`, `ci0 = all(...)` is True on an empty list. With no CI at all, the current text would claim "every reported CI includes 0". Branch on `len(cis) == 0`.

**Final text (HH, no CIs available):**

> From {2021} to {2026}, cuisine-tag coverage is higher in Stadtteile with a higher K, that is, more disadvantage (rho +{0.01} to +{0.25}, {45} to {49} areas). No confidence interval is shown for these rows: {reason}. Differences in tagging between areas may therefore contribute to the FAIL; the check cannot separate them from differences in where outlets of this format actually are. The {Hamburg} rows rest on few areas ({58} to {67} matched), so they are imprecise. None of this says anything about who runs, works at or visits these outlets.

**`{reason}`:**
- The implementer must state the actual cause from the code. Geo F2 asks for this check first.
- If the cause is too few blocks for the cluster bootstrap, use: "these areas occupy too few blocks for the block bootstrap".
- If the CIs can be computed, compute them and use the suite wording instead: "every reported CI includes 0" / "some reported CIs exclude 0".
- If some rows have CIs and others do not, keep the suite's ", and some snapshots have too few clusters for a CI".

### F3 (medium, apply before integration): BER neutral note omits the failing 2024 snapshot

**Where:** `h1b_broad_note` in `analysis/thesis_hypothesis_suite.py`, in the `span` assignment.
- The `all_pass` branch stays verbatim, so the suite's per-city outputs do not change. Verify that the suite BER/HH regeneration is byte-identical in the H1b note.
- Replace the `else ""` branch.

**Final text (`not all_pass` branch, inserted where `{span}` stands):**

> {Five} of the {six} {matched Berlin} snapshots from {2021} to {2026} pass on the matched set; {2024} does not.

Rendering rules:
- Use "do not" when more than one year fails, with the years comma-separated.
- Use digits instead of words if simpler, for example "5 of the 6".
- Add no d value here; the stability table carries it.

**Resulting full note for matched BER (E1c §5 Berlin D3 paragraph and metadata `sensitivity_note`):**

> For matched Berlin (2025), this PASS is close to the tolerance: on the matched set d is −0.044 against a tolerance of 0.05; on each row's own areas (130 and 125) it is −0.062, and the bound that treats every untagged outlet as this format gives −0.073 (bounds are not gated). 5 of the 6 matched Berlin snapshots from 2021 to 2026 pass on the matched set; 2024 does not. The result is also sensitive to how broadly the format is defined: under a broader definition that also removes some outlets on the basis of a cuisine label rather than a food format, the change exceeds the pre-registered tolerance. The pre-registration rejected that broader definition before the run, because a cuisine label is not a food format, so the pre-registered result stands. This note describes a limit of the check, not a finding about any kind of outlet.

The CSV short form stays as generated ("BER 2025: close to the tolerance; …; pre-registered PASS stands.").

### F4 (low, optional): geo G1 stability disclosure, domain form

**Where:** `_h1b_robustness_md`, directly under each stability table, for `matched=True` (both cities).

**Final text:**

> Snapshots are read against the same K_2025 outcome. Earlier snapshots precede it by several years and the 2026 snapshot follows it, so the table shows how stable the gated change is, not predictive ordering; the verdict is taken at 2025 only. Tagging coverage and the matched areas also change between rows, so a change in d across snapshots is not a trend in this food format.

### F5 (low, optional): no cross-city reading of the two verdicts

**Where:** the §5 intro paragraph in `write_matched_findings` (`analysis/thesis_matched_panel.py`). Replace the last sentence "No Berlin-Hamburg difference row is defined for this check; each city is read on its own." with:

> No Berlin-Hamburg difference row is defined for this check, so each city is read on its own: a PASS in one city and a FAIL in the other is not a tested city difference, and it says nothing about how outlets of this format differ between the cities.

### Not a finding (recorded for follow-up)

- The §5 HH block is followed directly by §6 "Hamburg S1 (children with a migration background)… correlated with K". That section is pre-existing binding context (371 D4) and out of scope for #400. F1 handles the adjacency risk without pointing to §6.
- If a later site rendering puts the döner/kebab row and the §6 context on one screen, it needs domain review (D4c/R8).
- Site copy stays unchanged until integration, as in #366 consult §6.

## Overall public framing

Once F1-F3 are applied, this is acceptable as a descriptive robustness check:
- the row is labelled by food format;
- it publishes only city aggregates;
- the verdicts are the pre-registered ones;
- the HH FAIL is bounded to its meaning (magnitude, not direction or attribution);
- the BER borderline PASS is disclosed symmetrically.

No sentence in the block makes a causal or displacement claim, reads an area, or names an origin.

## Sources (R-C2)

- `docs/epic-c/366-design-consult.md`: pre-registration, clarification items 1-4, D1-D5d, D4b/D4c, and the maintainer decision on the D1a escalation (2026-12-04).
- `docs/epic-c/366-domain-signoff.md`: F1 note, F2 slot, F3 coverage, F4 FAIL text, and the R8 construct ruling.
- `docs/epic-c/400-geo-signoff.md`: Q1/Q2/Q5/Q7, D1a extension, F1/F2/G1.
- `docs/methodology/371-matched-comparison-preregistration.md`: status construct core-3H (U unemployment, T transfer receipt, C child poverty), K higher = more disadvantage; S1/S7 context only (D4).
- R8 Hamburg construct rule (#355, b4e56487f); R7/E9 binding page wording (E1c §1).
- Wacquant, L. (2007). Territorial stigmatization in the age of advanced marginality. *Thesis Eleven* 91(1), 66-77. Area-level labels attach to residents.
- Zukin, S. et al. (2009). New retail capital and neighborhood change: boutiques and gentrification in New York City. *City & Community* 8(1), 47-64. Commercial-format indicators as neighbourhood signals, and their misreading.
- Thesis (2018) H1b as framed in Epic B (directional revival, descriptive association, not causal).
