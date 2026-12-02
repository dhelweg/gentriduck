# #376 trajectory display labels: domain sign-off (implementation)

- **Reviewer:** gentrification-domain-expert
- **Date:** 2026-12-02
- **Branch:** `feat/376-trajectory-labels`, commits `b0201024f` (dbt) and `65e548c2f` (web), on
  `develop` at `070689520`
- **Measured against:** `docs/epic-g/376-trajectory-label-proposal.md` (§3 labels, §4 titles,
  §5 L3–L6), which binds these strings verbatim
- **Evidence:** `git diff 070689520..65e548c2f`; the built site in `web/build/` (536 Berlin PLR
  pages and 859 Hamburg Gebiet pages, plus the district, Stadtteil, area-detail, time-series and
  methodology pages); `data/serving/fct_gentrification_trajectory.parquet` and
  `data/serving/mart_area_hierarchy.parquet`, read-only. I did not open the warehouse.

```json
{
  "verdict": "pass",
  "domain_rationale": "Every public string in proposal §3–§5 is implemented verbatim: the six labels (dbt macro, mart column, accepted_values and a singular key-to-label test), the four BigValue titles and the 'Trajectory confidence' rename, the DataTable and axis titles, the TrajectoryLegend text (whitespace-normalised diff against proposal L3 is empty), the rewritten pace and comparison sentences on both area profiles, the 'Status class rose' caveat on all four pages, both HamburgTrajectoryNote edits, the Hamburg district and Stadtteil takeaways, and the methodology subsection 'Status trajectory (not a stage)' with its two extra sentences. In the built site no raw key is shown to readers and none of the old phrases remain ('Overall trajectory', 'become less/more deprived', 'consistently low-/high-deprivation', the three pace bands, 'Trajectory labels are explained…'). The only matches for raw keys are SQL comments embedded in Evidence's page payload, which readers do not see. No new stage, 'gentrifying', 'long-run' or 'persistently' wording was added. Rendered label counts match the serving data exactly: Berlin 57 rose, 44 fell, 389 middle/high, 46 low/very low; Hamburg 84, 49, 627, 93, 3 'No clear direction' and 3 'Too few readings'. Both reported deviations are acceptable.",
  "theory_risks": [
    "Pre-existing, not caused by #376: the comparison clause 'N of M other areas/Gebiete … show the same … trajectory' counts the area itself in both N and M. On Hamburg 100008 it reads '1 of 8 other Gebiete … show the same \"No clear direction\" trajectory', but that 1 is the Gebiet itself.",
    "Hard-coded window years ('2021–2025', '2019–2025') will be wrong once the 2027 editions move the #159 6-year window. The serving data matches them today.",
    "Latent: the sibling/district mix is grouped by (key, label), but the comparison row is still found by key. A `mixed` area could therefore pick up the other `mixed` split's count. No Bezirk or Stadtteil holds both splits today."
  ],
  "recommendations": [
    "F1 (follow-up, priority): exclude the area itself from the comparison clause on both area profiles",
    "F2 (follow-up): add a guard so the hard-coded title years cannot drift from the data",
    "F3 (follow-up): find the comparison row by trajectory_label, not by key",
    "F4 (optional): add TrajectoryLegend under the Hamburg district and Stadtteil trajectory bar charts"
  ]
}
```

## 1. String-by-string check

| Proposal item | Where | Result |
|---|---|---|
| §3 labels (6) | `transform/macros/trajectory_type_display.sql`, `fct_gentrification_trajectory.trajectory_label` | Verbatim. `mixed` is split on `n_editions` (≥ 2 / ≤ 1). An unmapped key or NULL `n_editions` gives NULL, which `not_null` catches. |
| §3 R-C2 citation | mart comment, macro header | Present. It cites the proposal and `index-definition.md` §3.5, and the stated rule matches the CASE. |
| L6 tests | `schema.yml` (`not_null`, `accepted_values` with the 6 strings); `test_376_trajectory_label_matches_key.sql` | Present. 'Too few readings' is pinned to `n_editions` 0–1. |
| §4 BigValue titles | `berlin/area/[code].md`, `berlin/area-detail.md` → `Status trajectory, 2021–2025`; `hamburg/area/[code].md`, `hamburg/area-detail.md` → `Status trajectory, 2019–2025` | Verbatim. The rendered title is on all 536 Berlin and 859 Hamburg area pages. |
| §4 `Trajectory confidence` | all four pages | Done |
| §4 DataTable column / `yAxisTitle` | both time-series pages → `Status trajectory` | Done. Chart titles are unchanged, as specified. |
| L3 legend | `web/components/TrajectoryLegend.svelte` | Verbatim (empty whitespace-normalised diff). Rendered on both area profiles, both area-detail pages, both time-series pages and /methodology. |
| L4.1 pace sentence | `berlin/area/[code].md`, `hamburg/area/[code].md` | Direction map, class-count clause and comparison clause are verbatim. Sample renders are below. |
| L4.2 caveat | four pages | Verbatim: "A *Status class rose* trajectory does not by itself mean …" |
| L4.3 `HamburgTrajectoryNote` | component | Both edits are verbatim. "not necessarily … full history", "long-run verdict" and "never a claim about who moved, why, or whether any resident was displaced" are kept. |
| L4.4 Hamburg takeaways | district + Stadtteil `[code].md` | Verbatim. `top_label` now comes from the `top` CTE. Renders as, for example, "Stayed at middle or high status is the only trajectory holding a majority (78%)". |
| L4.5 bar charts | both time-series pages, Hamburg district and Stadtteil | `x=trajectory_label` |
| L5 methodology | `web/pages/methodology.md`, `### Status trajectory (not a stage)` placed under §3, before §4 | Legend plus both sentences, verbatim |

**Rendered samples** (from `web/build/`):

- BER 01200625 (rose, Δ −2): "Across the 2021–2025 editions on record, it has moved to a higher
  status class, by 2 status classes (trajectory confidence: high). 16 of 49 other areas in Mitte
  with a usable trajectory show the same "Status class rose" trajectory."
- BER 10100101 (fell, Δ +2): "… it has moved to a lower status class, by 2 status classes …"
- BER 12200411 (middle/high, 2 readings): "Across the 2021–2023 editions on record, it has stayed
  at middle or high status (trajectory confidence: medium). …"
- HH 48005 / 42004 (rose / fell by 2): "Within the 2019–2025 window (editions 2019–2025 on record),
  it has moved to a higher [lower] status class, by 2 status classes …"
- HH 100008 (no clear direction): "… it has shown no clear direction (trajectory confidence:
  low). 1 of 8 other Gebiete in this Stadtteil … show the same "No clear direction" trajectory."
  (See F1.)
- HH 10001 (too few readings): "Only one annual Sozialmonitoring reading is on record for this
  Gebiet within the 2019–2025 window, so its pace of change can't be assessed yet." The BigValue
  shows "Too few readings".

The old, overclaiming "it has stayed consistently low-deprivation, only gradually" no longer
appears anywhere. The class-count clause is used only for rose/fell (94 + 128 pages say "by one
status class"; 7 + 5 say "by 2 status classes").

## 2. Framing check

- **No stage or gentrification language crept in.** The added lines mention "stage" only in the
  legend's "different measure from the stage" and in the methodology heading "(not a stage)".
  They mention "gentrification" only in "no trajectory label is a gentrification or displacement
  verdict". There is no "gentrifying", "frontier" or "pressure zone".
- **The labels describe the indicator class, not residents.** The data says "low or very low
  status", not "deprived". The scale decoder "least deprived … most deprived" appears only in the
  legend, as specified.
- **"Trajectory type" still appears** in the time-series intro prose ("classified into a
  trajectory type … across those types") and on the Hamburg district and Stadtteil index pages.
  It is a generic noun, not a raw key, and the proposal left section prose unchanged. Acceptable.

## 3. The DE's reported deviations

**(1) Legend placement on area-detail pages, and no legend on Hamburg district and Stadtteil
pages. Accepted.**
On both area-detail pages, the `StatusTrendLegend` sits under the browse table, and that table has
no trajectory column. The trajectory label appears only in the spotlight BigValues, so the legend
belongs there. This is a better reading of L3's intent ("where a trajectory label appears") than
the literal "under StatusTrendLegend". L3 did not list the Hamburg district and Stadtteil pages. On
those pages, `HamburgTrajectoryNote` now names all six labels, carries the binding #314
window and status-only disclosure, and links to /methodology, which now defines them. That
meets the binding conditions. F4 is a consistency nicety, not a requirement.

**(2) Hard-coded BigValue years. Accepted.**
Proposal §4 explicitly allowed hard-coding. Today the serving data agrees: 535 of 536 Berlin
`lor_2021` rows span 2021–2025, and 845 of 859 Hamburg rows span 2019–2025. For the few areas
with a shorter span (for example BER 12200411, 2021–2023, and a few Hamburg Gebiete), the title
correctly names the *window*. The pace sentence beside it gives that area's actual editions, and
the legend says "a recent window of up to six years". The risk is future drift (F2).

## 4. Follow-ups (non-blocking; flag to PM)

- **F1 (pre-existing; fix soon).** `district_trajectory_mix` (Berlin) and `sibling_trajectory_mix`
  (Hamburg) include the area itself, but the sentence says "other". The serving data confirms
  this: Mitte has 49 PLRs in total and 16 rose, matching "16 of 49 other areas". For singleton
  types the sentence is plainly false (HH 100008: the "1" is itself). Domain-approved fix, with
  the string unchanged: render `${same.n - 1} of ${total - 1}`. Alternatively, keep the counts
  and change "other areas in X" to "areas in X (including this one)". Either fix is pre-approved.
  This bug predates #376, so it does not block this integration.
- **F2.** Add a singular dbt test, or a build-time assertion, that the modal
  `first_edition`/`last_edition` per city and vintage shown on the site equals the hard-coded
  title years (BER `lor_2021` 2021/2025, HH `current` 2019/2025). It then fails loudly when the
  2027 editions shift the #159 window. Alternatively, derive the years, with fallback title
  `Status trajectory (recent editions)` (proposal §4).
- **F3.** On both area profiles, use `siblingRows.find(r => r.trajectory_label ===
  traj.trajectory_label)` (and the Berlin equivalent). The mix is now grouped by (key, label), so
  a `mixed` area would otherwise take whichever `mixed` split comes first. This is latent today:
  no Bezirk or Stadtteil holds both splits.
- **F4 (optional).** Add `<TrajectoryLegend />` under the Hamburg district and Stadtteil
  trajectory bar charts.
- The proposal §6 follow-ups still stand (the `index-definition.md` §3.5 "≤ 2.0" vs 2.5 bound,
  "structurally vacuous" `mixed`, the mean-as-half-guard note, and the internal header phrases
  in `fct_gentrification_trajectory.sql`).

## 5. Gate note

This is the domain half of the R-C1 gate. The mart column encodes threshold semantics, so the
geo-data-scientist should co-sign that the label descriptions match the §1 rule before
integration (proposal §7).

Verdict: PASS

---

## Re-check addendum, 2026-12-02 (after the geo-DS review round)

- **Scope:** `git diff 65e548c2f..4c97e9936` on `feat/376-trajectory-labels` (commits `407932124`,
  `4c97e9936`, `bed314aed`); the rebuilt `web/build/`;
  `data/serving/fct_gentrification_trajectory.parquet`, read-only. I did not open the warehouse.
- **Why:** after my PASS above, public wording changed: two legend strings, the pace phrase, the
  Hamburg takeaways and the time-series intros.

```json
{
  "verdict": "concerns",
  "domain_rationale": "The geo-DS was right that 'higher or lower than the first' read as reversed on the 1 = least deprived scale, and that the 'No clear direction' definition was too narrow. The fix for the second is accurate and passes. The fix for the first swaps an ambiguity for an evaluative register: 'better/worse status class' appears in the legend, on every rose/fell area profile (141 + 93 built pages) and in the Hamburg district and Stadtteil takeaways (106 pages). Each area profile then carries, a few lines lower, the binding caveat that a 'Status class rose' trajectory 'does not by itself mean the change was good for existing residents; rising status can reflect displacement'. A sentence that says 'better' next to a caveat that says 'not necessarily good' contradicts itself. That is the exact framing this ticket set out to remove. The official direction (class 1 is high status) is not in dispute. But the official Berlin MSS and Hamburg Sozialmonitoring name the classes by level ('hoch / mittel / niedrig / sehr niedrig' status, and 'positiv / stabil / negativ' dynamics). Our own labels already use that level vocabulary ('Status class rose', 'middle or high status'). Level wording fixes the geo-DS ambiguity without valuing anything. F1, F2, F3 and F4 and the other changes all pass.",
  "theory_risks": [
    "'Better status class' for status upgrading repeats the 'neighbourhood improvement' framing that critical gentrification research warns hides displacement (Slater 2006; Lees, Slater & Wyly 2008; Holm 2010). Status upgrading through replacement of incumbent residents is the textbook gentrification outcome, so calling it 'better' prejudges the very question the caveat leaves open.",
    "'Worse status class' attaches a negative evaluation to areas with high transfer-receipt and unemployment shares. That invites the territorial stigmatisation (Wacquant 2007) the labels deliberately avoid. The labels say 'low or very low status', not 'deprived'.",
    "Register inconsistency: the label says 'Status class rose', the sentence beside it says 'better', and the caveat says 'not necessarily good'. Three registers for one fact."
  ],
  "recommendations": [
    "R1-R3 below, verbatim (pre-approved; the next re-check is a string match only)"
  ]
}
```

### A. Changed strings, item by item

| # | Change | Result |
|---|---|---|
| 1 | Legend: "the latest class is better (a lower number) or worse (a higher number) than the first" | **Concerns.** The ambiguity is fixed, but the register is evaluative. Replace with R1. |
| 2 | Legend: "*No clear direction*: none of the above, for example back in its starting class after a larger swing, or not consistently in one band." | **Pass.** It matches the rule (`mixed`, `n_editions >= 2` = delta 0 and fails both stay conditions) and all three current cases. HH 100008 is 3 → 3, range 1, mean 2.429, so its average sits in the middle-or-high band ("not consistently in one band"). HH 88003 (3 → 3, range 2) and HH 28012 (2 → 2, range 2) are the "larger swing" cases. "Band" reads naturally as the two groups the previous sentence names. "For example" keeps the list open, and "none of the above" is the exact definition. |
| 3 | Pace phrase "moved to a better/worse status class"; Hamburg district and Stadtteil "moved to a better or worse status class" | **Concerns.** Same issue as #1, and more exposed, because it is the main sentence on 234 area profiles and sits directly above the "not … good for existing residents" caveat. Replace with R2 and R3. |
| 4 | Time-series intros: "classified into a status trajectory … distribute across those trajectories" | **Pass.** This also clears my earlier "trajectory type" note on those two pages. |
| 5 | F1: "N of M other" excludes the area itself | **Pass.** Both mix queries include every row of the area's district or Stadtteil, so the area is always counted once, and `-1` on both terms is correct. Built-site checks: BER 01100101 reads "24 of 48 other areas in Mitte" (Mitte has 25 middle/high out of 49); BER 01200625 reads "15 of 48" (16 rose); HH 100008 reads "0 of 7 other Gebiete"; HH 42004 reads "0 of 15"; HH 48005 reads "3 of 24". The clause is omitted when there is no other area. |
| – | F3: lookup by label | **Pass** (both profiles). |
| – | F4: legend on Hamburg district and Stadtteil pages | **Pass.** Rendered under both bar charts. |
| – | F2: warn-severity `test_376_trajectory_title_years_current.sql` | **Pass.** Citywide min/max per (city, vintage) is a sound proxy for the window. Today it returns zero rows (BER `lor_2021` 2021/2025, HH `current` 2019/2025). Warn rather than error is the right severity for legitimate new editions. |
| – | Methodology links to `#status-trajectory-not-a-stage` | **Pass.** The anchor exists in `web/build/methodology/index.html`. |
| – | Chart axis titles; singular "Gebiet" | **Pass.** No domain content. |

### B. Exact replacement text (pre-approved)

These keep the geo-DS fix (each says which end of the number scale is meant) but use the level
vocabulary of the labels and of the official classification.

- **R1** `web/components/TrajectoryLegend.svelte`, replace the rose/fell sentence with:
  > `<i>Status class rose</i> or <i>fell</i>: the latest class is a higher-status class (a lower number) or a lower-status class (a higher number) than the first.`
- **R2** `web/pages/berlin/area/[code].md` and `web/pages/hamburg/area/[code].md`, `direction` map:
  > `improving: 'moved to a higher-status class',`
  > `declining: 'moved to a lower-status class',`

  Rendered: "… it has moved to a higher-status class, by 2 status classes (trajectory confidence: high)."
  The hyphen ties "higher" to *status*, not to the class number. Leave the pace clause unchanged.
- **R3** `web/pages/hamburg/area/district/[code].md` and `web/pages/hamburg/area/subarea_l1/[code].md`
  takeaway, replace "moved to a better or worse status class" with:
  > `moved to a different status class`

  `n_trending` counts improving + declining, which is exactly delta ≠ 0, so "different" is exact
  and needs no direction. Everything else in the sentence stays.
- Update the `TrajectoryLegend.svelte` header comment to cite this addendum instead of "better …
  worse".

Do not change any other string. No dbt or data change is needed.

### C. Non-blocking notes

- **F5 (new, minor).** The comparison clause says "other Gebiete … with a usable trajectory", but
  `sibling_trajectory_mix` also counts 'Too few readings' Gebiete (3 in Hamburg; none in Berlin).
  Either filter the mix to `n_editions >= 2` or drop "with a usable trajectory". This is a follow-up,
  not a blocker.
- `web/pages/hamburg/thesis-recheck.md:291` ("where the Sozialmonitoring status is better") was
  there before #376 and is outside this diff. For consistency, it could later read "higher".

### D. Re-check outcome

Item 2, item 4, F1–F4 and the other changes pass. Items 1 and 3 ("better/worse") do not keep the
non-normative framing this ticket set and that the page's own caveat relies on. Apply R1–R3
verbatim. The next re-check is a string match only, and I expect to pass it without further
review.

Verdict: FAIL

---

## Final re-check addendum, 2026-12-02 (R1–R3 and F5 applied)

- **Scope:** `git diff 4c97e9936..64978460e` on `feat/376-trajectory-labels` (commit `64978460e`);
  the built site in `web/build/` (`.build-source`: commit `64978460e`, `dirty: false`);
  `data/serving/fct_gentrification_trajectory.parquet` and `data/serving/mart_area_hierarchy.parquet`,
  read-only. I did not open the warehouse.

```json
{
  "verdict": "pass",
  "domain_rationale": "R1, R2 and R3 are applied verbatim in source and in the built site. The legend now uses level vocabulary that matches the labels and the official MSS / Sozialmonitoring class names, and keeps the geo-DS number-scale anchor. The area-profile sentence no longer contradicts the displacement caveat beneath it. F5 is fixed: both comparison mixes now count only areas with n_editions >= 2, so 'with a usable trajectory' is accurate, and the '-1' self-exclusion is still correct because an area that reaches the clause always has n_editions >= 2 and so is in the filtered mix exactly once. No 'better/worse status' wording is left in the built HTML or in web/pages and web/components.",
  "theory_risks": [],
  "recommendations": [
    "Carry forward from the previous addendum (non-blocking): web/pages/hamburg/thesis-recheck.md:291 'where the Sozialmonitoring status is better' predates #376 and could later read 'higher'."
  ]
}
```

| Item | Source (`64978460e`) | Built site | Result |
|---|---|---|---|
| R1 legend | `TrajectoryLegend.svelte`: "the latest class is a higher-status class (a lower number) or a lower-status class (a higher number) than the first." Header comment updated to cite the domain re-check. | Same string rendered (e.g. `berlin/area/01200625`) | **Pass** (verbatim) |
| R2 direction map | `berlin/area/[code].md` and `hamburg/area/[code].md`: `improving: 'moved to a higher-status class'`, `declining: 'moved to a lower-status class'` | 141 pages say "moved to a higher-status class", 93 say "moved to a lower-status class" (same counts as the earlier better/worse pages). BER 01200625: "it has moved to a higher-status class, by 2 status classes (trajectory confidence: high)"; HH 42004: "it has moved to a lower-status class, by 2 status classes …" | **Pass** (verbatim; pace clause unchanged) |
| R3 Hamburg takeaways | district and Stadtteil `[code].md`: "moved to a different status class"; rest of sentence unchanged | 106 district/Stadtteil pages (the same 106 as before). Stadtteil 02104: "**1** of **8** Gebiete here moved to a different status class over the 2019–2025 window; …" | **Pass** (verbatim) |
| F5 comparison counts | `and n_editions >= 2` added to the Berlin district mix and the Hamburg sibling mix | HH 4002 (Stadtteil 02104) reads "4 of 6 other Gebiete in this Stadtteil with a usable trajectory show the same "Stayed at middle or high status" trajectory." Serving data: 02104 has 8 Gebiete, of which 4001 is 'Too few readings' (n_editions = 1); of the 7 usable, 5 are middle/high, so 5 − 1 = 4 of 7 − 1 = 6 is correct (it read "4 of 7" before the fix). Berlin has no `n_editions <= 1` rows, so the Berlin filter is a no-op today and guards the future. | **Pass** |
| Too-few early return | Both profiles still return before the comparison clause when `n_editions <= 1` (Hamburg line 302, Berlin line 318) | All three Hamburg 'Too few readings' Gebiete (1005, 4001, 10001) render "Only one annual Sozialmonitoring reading is on record …" with no comparison clause | **Pass** |
| Residual better/worse | `grep` over `web/build`, `web/pages`, `web/components` for "better/worse status class", "better or worse status class", "better (a lower" / "worse (a higher" | No matches. The remaining "better"/"worse" hits in built HTML are pre-existing and outside #376: the `StatusTrendLegend` sentence ("can mean better conditions … or a change …", balanced by its own caveat), the POI-mix "doesn't mean an area is 'better' or 'worse'" disclaimer, and thesis-recheck findings prose ("slightly worse, not better, social standing"). None describes a trajectory class. | **Pass** |

The `R3` denominator ("of 8 Gebiete") counts every Gebiet with a trajectory row, including a 'Too few readings' one. This is fine: the takeaway does not say "usable", and a Gebiet with one reading did not move class, so the numerator is exact.

No other changes in the diff carry domain content (`xAxis: { minInterval: 1 }` on four bar charts is presentational only).

The build provenance notes a `sources_problem` (Evidence sources extracted on the `407932124` tree, built on `64978460e`). The diff touches no `web/sources/` file and no dbt model, so the extracted data is unaffected. I record it here for the PM; it is not a domain issue.

This closes the domain half of the R-C1 gate for #376. The geo-data-scientist sign-off is recorded separately.

Verdict: PASS
