# #376 trajectory-type display labels: proposal and domain sign-off

- **Author:** gentrification-domain-expert
- **Date:** 2026-12-02
- **Branch:** `feat/376-trajectory-labels` (proposal only; nothing implemented)
- **Measured against:** `transform/models/marts/fct_gentrification_trajectory.sql` (classification
  rule), `docs/methodology/index-definition.md` §3.5, the #358 stage vocabulary
  (`transform/macros/typology_stage_display.sql`, `docs/epic-g/358-domain-signoff.md`), the #358
  status-trend values (`gentrification_index.status_trend`), and the binding Hamburg window
  disclosure (`docs/epic-h/314-hh-trajectory-domain-signoff.md` §5, inherited from #159 Q1).
- **Warehouse check:** `data/gentriduck.duckdb`, opened read-only, table
  `main.fct_gentrification_trajectory`.

> **Correction (2026-12-02, #386).** Some counts in this proposal are wrong. The built warehouse
> (`main.fct_gentrification_trajectory`, read-only) has **3** Hamburg Gebiete with one reading in
> the window, not 2 (§1 window table, l.41; §3, l.131 "Today this affects 2 Hamburg Gebiete": read
> 3). Hamburg's 6 `mixed` rows are **3 with one reading + 3 with two or more readings**, not "2 with
> one reading, 4 with a swing" (§1, l.67). Of those 3, two (88003, 28012) swing by two classes, and
> one (100008: 3 → 3, range 1, mean 2.429) fails the "at least half the readings" guard without a
> larger swing. Berlin `lor_2021` has 1 PLR with 2 editions, not "a few" (l.39). Because of the
> guard case, the `No clear direction` description in §3 and the L3 legend ("after a larger swing")
> were replaced during implementation by "none of the above, for example back in its starting class
> after a larger swing, or not consistently in one band" (`docs/epic-g/376-domain-signoff.md`,
> re-check addendum §A; `web/components/TrajectoryLegend.svelte`). No label string changes and the
> Verdict stands. The original text below is left as signed.

```json
{
  "verdict": "pass",
  "domain_rationale": "The trajectory type is the net change in an area's official status class (D1, 1-4) between the first and latest edition of a recent window: Berlin 2021-2025 (3 editions), Hamburg 2019-2025 (up to 7). It is not a stage, not a long-run history and not a gentrification measure. The proposed labels say only what the rule checks (class rose / fell / stayed in a band / no clear direction / too few readings). They avoid 'deprived', 'established', 'stable', 'improving', 'declining' and 'long-run', so they cannot be confused with the #358 stage labels or the 'Improving / Stable / Worsening' status-trend values. 'Middle or high' is put first because 318 of the 389 Berlin areas in that type are middle status throughout, so the issue's example 'higher status' would overclaim.",
  "theory_risks": [
    "The issue's example title 'Long-run trajectory (2008-2025)' is wrong on the years (Berlin's site window is 2021-2025, Hamburg's 2019-2025) and contradicts the binding #159/#314 window disclosure and the #353 O4 removal of 'long-run'.",
    "Reusing 'Improving' / 'Stable' would collide with the #358 status-trend values, and 'Stable / established' with stage 6. The status trend is the official 2-year (Berlin) or 3-year (Hamburg) Dynamik; the trajectory is a first-to-latest class change over up to 6 years.",
    "'persistently-deprived' over 3 readings is a 4-year observation, not persistence; publicly it stigmatises and invites rent-gap targeting (the R-A8 sign-off's draft 'primary gentrification pressure zones' wording must not reach the site).",
    "The pages say 'Trajectory labels are explained on the methodology page', but /methodology has no trajectory section."
  ],
  "recommendations": ["L1 labels via a dbt macro", "L2 BigValue and column titles", "L3 TrajectoryLegend component", "L4 surrounding sentences", "L5 methodology section", "L6 tests"]
}
```

## 1. What the rule measures

**Input.** `status_index` is the official D1 status class from Berlin MSS or Hamburg
Sozialmonitoring: 1 = hoch (high), 2 = mittel (middle), 3 = niedrig (low), 4 = sehr niedrig (very
low). It is a position **relative to the whole city** in that edition. Uninhabited areas are
excluded.

**Window.** The window is each city/vintage's latest `trajectory_window_years` = 6 years (#159):

| City / vintage | Window | Editions | Shown on site? |
|---|---|---|---|
| Berlin `lor_2021` | 2021–2025 | 3 (2021, 2023, 2025); a few PLRs have 2 | yes: every Berlin page filters `area_vintage = 'lor_2021'` |
| Berlin `lor_pre2021` | 2013–2019 | 4 | no |
| Hamburg `current` | 2019–2025 | up to 7 annual; 2 Gebiete have 1 | yes |

**Rule.** The CASE is evaluated in this order, with `status_delta = last − first` (positive means
the area moved to a lower status class):

| # | Key | Exact rule | Plain reading |
|---|---|---|---|
| 1 | `mixed` | `n_editions <= 1` | only one reading in the window |
| 2 | `declining` | `status_delta >= 1` | latest class is lower status than the first, by 1 or more classes (observed: 1–2). Interior readings are ignored. |
| 3 | `improving` | `status_delta <= -1` | latest class is higher status than the first, by 1 or more classes (observed: 1–2). Interior readings are ignored. |
| 4 | `stable-established` | `first <= 2 AND last <= 2 AND mean <= 2.5 AND range <= 1` (delta is 0 by now, so first = last ∈ {1, 2}) | same high or middle class at both ends; never more than one class away in between; at least half the readings in classes 1–2 |
| 5 | `persistently-deprived` | `first >= 3 AND last >= 3 AND mean >= 2.5 AND range <= 1` (first = last ∈ {3, 4}) | same low or very low class at both ends; never more than one class away in between; at least half the readings in classes 3–4 |
| 6 | `mixed` | everything else (delta 0, but range ≥ 2, or the mean guard fails) | back in the starting class, after a two-class swing or after spending most readings one class away |

With range ≤ 1, the readings sit in two adjacent classes, so `mean <= 2.5` is the same as "at
least half the readings in classes 1–2" (and `mean >= 2.5` the same as "at least half in classes
3–4"). That condition only matters in Hamburg's longer series.

**What is published (warehouse):**

| Key | Berlin 2021–2025 (536) | Hamburg 2019–2025 (859) |
|---|---|---|
| `stable-established` | 389, of which **318 are middle (2) throughout**, 61 high (1) throughout, 10 in 1–2 or touching 3 | 627 (485 middle throughout) |
| `persistently-deprived` | 46 (33 very low throughout) | 93 |
| `improving` | 57 | 84 |
| `declining` | 44 | 49 |
| `mixed` | 0 | 6 (2 with one reading, 4 with a swing) |

Two consequences for the wording:

1. **`stable-established` is mostly middle status, not affluent.** The issue's example "steady,
   higher status" and the R-A8 sign-off's draft "Stable affluent areas" would overclaim for about
   80% of the type.
2. **The window is short.** On Berlin's pages it is 4 years and 3 readings, so "long-run" and
   "persistently" overclaim. The Hamburg disclosure (#159/#314, binding) already says "don't read
   it as a long-run verdict"; Berlin's window is shorter still.

## 2. Collision check with the #358 vocabulary

These sit on the same profile rows, side by side:

| Construct | Source | Values (public) | Measures |
|---|---|---|---|
| **Current stage** | `stage_label` (#358) | `1 · Pre-gentrification` … `6 · Stable / established` | current status class × current official Dynamik (D1×D2 cell) |
| **Status trend** | `status_trend` (#358) | `Improving` / `Stable` / `Worsening` / `No trend on record` | official Dynamik class: 2-year (Berlin) or 3-year (Hamburg) change relative to the city |
| **Most common stage** | `dominant_stage_label` (#358) | stage labels | modal stage across the window |
| **Status trajectory** (this ticket) | new `trajectory_label` | see §3 | net class change, first → latest edition, over up to 6 years |

So the trajectory labels must not use these words: *Improving, Stable, Worsening, established,
settled, pre-/pioneer/active/consolidation, gentrification*. They also must not have a number
prefix. The §3 labels use **rose / fell / stayed at / no clear direction**, and the "class" and
"status" nouns already used in the site's scale decoders ("Status rose the most (toward *less*
deprived)" on both time-series pages).

The stage and the trajectory can legitimately disagree. Example: a high-status area whose official
Dynamik is negative is `6 · Stable / established`, and its trajectory can be *Status class fell*.
The legend (L3) says so.

## 3. Proposed labels (L1)

The labels are city-agnostic: no city, no years, no source name. The years go in the title (L2).

| Key (data contract, unchanged) | Condition for the label | **Display label** | One-line description (legend / tooltip) |
|---|---|---|---|
| `improving` | — | **Status class rose** | The latest official status class is higher than the first in the window, by one class or more (for example 3 → 2). |
| `declining` | — | **Status class fell** | The latest official status class is lower than the first in the window, by one class or more (for example 2 → 3). |
| `stable-established` | — | **Stayed at middle or high status** | Classes 1–2: the same class at the start and end of the window, never more than one class away in between. Most areas with this label are middle status. |
| `persistently-deprived` | — | **Stayed at low or very low status** | Classes 3–4: the same class at the start and end of the window, never more than one class away in between. |
| `mixed` | `n_editions >= 2` | **No clear direction** | Back in its starting class at the end of the window, after a larger swing in between, so no single direction applies. |
| `mixed` | `n_editions <= 1` | **Too few readings** | Only one official reading falls in the window, so no direction can be classified. |

Why each choice:

- **"Status class rose / fell", not "Improving / Declining".** "Improving" already names a
  status-trend value. "Declining" carries a decay or "problem area" connotation about the place,
  and it reads as an outcome verdict. The rule only compares two class codes, and "class" signals
  an official, city-relative classification. The site's decoders already establish "status rose =
  toward less deprived", so the labels inherit that direction.
- **"Stayed at middle or high status", not "Stable / established" or "affluent".** This avoids
  stage 6's wording. It is accurate to classes 1–2, and putting "middle" first matches what the
  data holds (§1).
- **"Stayed at low or very low status", not "persistently deprived".** "Low" and "very low" are
  the literal official class names (niedrig / sehr niedrig in both cities' monitoring, and the
  #358 stage-2 label already uses "very low status"). They describe the indicator class, not the
  residents. "Persistently" would claim more than 3–7 readings show. The label deliberately does
  **not** call these areas a gentrification "frontier" or "pressure zone" (the R-A8 sign-off's
  draft §3 wording is superseded here). Publishing a list of low-status areas as "next to
  gentrify" is the rent-gap misuse the ethics framing guards against (Smith 1979; Holm 2010).
- **The `mixed` split** uses an already-published column (`n_editions`) and changes no
  classification. Without it, a Gebiet with a single reading would be labelled as if it had swung.
  Today this affects 2 Hamburg Gebiete and 0 Berlin PLRs.
- **"Stayed" is window-bound.** It means "stayed during the window shown", which the title years
  (L2) make explicit. Neither label says anything about the period before the window.

**Implementation shape (for the DE; recommendation, not code).** Mirror #358. Add a macro
`transform/macros/trajectory_type_display.sql` with
`trajectory_type_label(type_col, n_editions_col)`, and emit it as a new appended column
`trajectory_label` in `fct_gentrification_trajectory` (keep `trajectory_type` as the key).
Exact strings as in the table above, with the plain hyphen-free spelling shown. An unmapped key
yields NULL. No number or sort column: bar charts keep their current count order, which is
neutral. The R-C2 header comment should cite this document and `index-definition.md` §3.5.

## 4. Titles (L2)

| Where | Current | Proposed |
|---|---|---|
| BigValue, `berlin/area/[code].md:534` | `Overall trajectory` | `Status trajectory, 2021–2025` |
| BigValue, `berlin/area-detail.md:198` | `Overall trajectory` | `Status trajectory, 2021–2025` |
| BigValue, `hamburg/area/[code].md:426` | `Overall trajectory` | `Status trajectory, 2019–2025` |
| BigValue, `hamburg/area-detail.md:194` | `Overall trajectory (2019–2025)` | `Status trajectory, 2019–2025` |
| DataTable columns, `berlin/time-series.md:98, 127`; `hamburg/time-series.md:95, 111` | `Trajectory` | `Status trajectory` (the table headings already carry the years) |
| BarChart `yAxisTitle`, both time-series pages | `Trajectory type` | `Status trajectory` |
| BigValue `Confidence` (all four pages) | `Confidence` | `Trajectory confidence`. This is optional: it stops "Confidence: high" being read as confidence in a gentrification call. |

**Not "Long-run trajectory (2008–2025)".** The years are wrong for every published window, and
"long-run" contradicts the binding #159/#314 disclosure and #353 O4. "Overall" also implies a
whole-history view and should go.

The years must match the data. Hard-coding is acceptable because these are per-city pages and
Hamburg already hard-codes 2019–2025 throughout. Deriving the years from
`first_edition`–`last_edition` would avoid drift when the 2027 editions land; that choice is the
DE's. If the years are derived, the fallback title is `Status trajectory (recent editions)`.

## 5. Where the key appears and the surrounding wording (L3–L5)

Every place the raw `trajectory_type` key reaches a reader is listed below. The SQL filters on
keys (for example `where trajectory_type in ('improving', 'declining')`) stay as they are, because
the key is the data contract.

### L3: shared legend component (new, city-agnostic)

Add `web/components/TrajectoryLegend.svelte`, styled like `StatusTrendLegend`. Show it directly
under the `StatusTrendLegend` on both area profiles and both area-detail spotlights, and under the
trajectory bar chart on both time-series pages. Exact text:

> **Status trajectory** compares an area's official status class (1 = least deprived … 4 = most
> deprived) at the first and the latest edition of a recent window of up to six years, given with
> the years. It is a different measure from the stage. The stage combines the current status class
> with the current official trend. The trajectory shows only where the status class ended up
> compared with where it started, so the two can disagree. *Status class rose* or *fell*: the
> latest class is higher or lower than the first. *Stayed at middle or high status* or *Stayed at
> low or very low status*: the same class at both ends, never more than one class away in
> between. *No clear direction*: back in its starting class after a larger swing. *Too few
> readings*: only one edition in the window. Status is measured relative to the whole city. A
> trajectory says nothing about who moved, why, or whether anyone was displaced, and it does not
> describe the area before the window.

The words "least deprived … most deprived" here are the site-wide **scale decoder** (storytelling
guide rule 7). They describe the scale, not an area, so they stay.

### L4: sentences around the label

1. **`web/pages/berlin/area/[code].md:317–329` and `web/pages/hamburg/area/[code].md:301–315`
   (pace sentence).** The direction phrases and pace bands need replacing. `status_delta` is an
   integer, so the 0.4 / 1.2 bands only ever give "only gradually" (delta 0), which produces
   "it has stayed consistently low-deprivation, only gradually". Delta 2 gives "quickly, moving
   several status steps", which overclaims for 2. Replace the `direction` map with:

   | key | phrase |
   |---|---|
   | `improving` | `moved to a higher status class` |
   | `declining` | `moved to a lower status class` |
   | `stable-established` | `stayed at middle or high status` |
   | `persistently-deprived` | `stayed at low or very low status` |
   | `mixed` | `shown no clear direction` |

   Replace the `pace` clause with a class count, used only for `improving` and `declining`:
   `, by one status class` (|delta| = 1) or `, by ${n} status classes` (|delta| ≥ 2). Other types
   get no clause. The rest of each sentence is unchanged apart from the comparison clause, which
   becomes:
   `` ` ${same.n} of ${total} other areas in ${bezirkName} with a usable trajectory show the same "${traj.trajectory_label}" trajectory.` ``
   (Hamburg: `other Gebiete in this Stadtteil`). The `trajectory_summary` and sibling/district mix
   queries need to select `trajectory_label` alongside the key.

2. **"Improving" caveat line.** This is at `berlin/area/[code].md:542–544`,
   `berlin/area-detail.md:219–221`, `hamburg/area/[code].md:443–445` and
   `hamburg/area-detail.md:209–211`. Replace:

   > "Trajectory labels are explained on the [methodology page](/methodology) — an "improving"
   > label does not by itself mean the change was good for existing residents; rising status can
   > reflect displacement as easily as incumbent social mobility."

   with:

   > "A *Status class rose* trajectory does not by itself mean the change was good for existing
   > residents; rising status can reflect displacement as easily as incumbent social mobility. More
   > on the [methodology page](/methodology)."

   This keeps storytelling rule 4 and the R-A8 binding condition 1.

3. **`web/components/HamburgTrajectoryNote.svelte` (binding #314 disclosure; keep both points).**
   - In l. 35, replace `classified <b>persistently-deprived</b> or <b>stable-established</b>` with
     `labelled <b>Stayed at low or very low status</b> or <b>Stayed at middle or high status</b>`.
   - In l. 38–40, replace
     `<code>stable-established</code>, <code>persistently-deprived</code>, <code>improving</code>, <code>declining</code>, and <code>mixed</code> describe how`
     with
     `The trajectory labels (<i>Status class rose</i>, <i>Status class fell</i>, <i>Stayed at middle or high status</i>, <i>Stayed at low or very low status</i>, <i>No clear direction</i>, <i>Too few readings</i>) describe how`.
   - Everything else stays verbatim, including "recent window, not full history" and "never a
     claim about who moved, why, or whether any resident was displaced".

4. **Hamburg district and Stadtteil takeaways.** These are `hamburg/area/district/[code].md:217–219`
   and `hamburg/area/subarea_l1/[code].md:233–235`. `top_type` must come through as the label
   (select `trajectory_label` in `trajectory_mix_summary`'s `top` CTE). Replace:

   > "`<b>${trajMix.top_type}</b>` is the only trajectory type holding a majority (…)" / "no single
   > trajectory type holds a majority" / "… Gebiete here show a clear `<b>improving</b>` or
   > `<b>declining</b>` trajectory over the 2019–2025 window; …"

   with:

   > "`<b>${trajMix.top_label}</b>` is the only trajectory holding a majority (…)" / "no single
   > trajectory holds a majority" / "… Gebiete here moved to a higher or lower status class over
   > the 2019–2025 window; …"

   The rest of the sentence is unchanged.

5. **Bar charts** (`berlin/time-series.md:147`, `hamburg/time-series.md:131`,
   `hamburg/area/district/[code].md:331`, `hamburg/area/subarea_l1/[code].md:335`). Set
   `x=trajectory_label` and group by the label. Chart titles stay; they already carry the years.

6. **No change needed:** the Berlin Bezirk/BZR/Ortsteil/PGR pages (no trajectory type shown), the
   "Social status & trajectory" section headings, the time-series scale alerts, and the stage and
   trend legends.

### L5: methodology page (`web/pages/methodology.md`)

Four pages promise "trajectory labels are explained on the methodology page", but `/methodology`
has no trajectory section. That also leaves open the R-A8 binding condition 1 and the #314 §5
G2 disclosure. Add a short subsection under §3 (stages), headed **"Status trajectory (not a
stage)"**. It should contain:

- the L3 legend text;
- this sentence: "On this site the window is 2021–2025 for Berlin (three editions, current
  boundaries) and 2019–2025 for Hamburg (up to seven annual editions). An area that was low status
  only in recent years and one that has been low status for decades get the same label.";
- this sentence: "A rise in status class can reflect improved conditions for existing residents,
  a change in who lives there, or early upgrading; the official data cannot tell which, and no
  trajectory label is a gentrification or displacement verdict."

### L6: tests (recommendation)

Mirror `test_358_stage_display_mapped.sql`: add `not_null` on `trajectory_label`, plus a singular
test that every key maps to a label and that `Too few readings` occurs only where
`n_editions <= 1`.

## 6. Out of scope, for a follow-up

These are not blocking. Flag them to the PM.

- `index-definition.md` §3.5 prose says the stable-end mean bound is "≤ 2.0", but the rule and code
  use ≤ 2.5. It also calls `mixed` "structurally vacuous", which no longer holds for Hamburg (6
  cases). It also uses a class-code **mean**, which §3.1 forbids in general. Here the mean only acts
  as a "half the readings" guard (§1), which is ordinally equivalent, but the doc should say so.
  This needs a geo-DS look.
- The `fct_gentrification_trajectory.sql` header comments ("outer-city affluent areas",
  "chronic deprivation zones") are internal only, but should not be copied into public text.
- The R-A8 sign-off §3 draft public descriptions are **superseded** by §3 of this document.

## 7. Gate note

This proposal is my domain sign-off for the strings above. The macro and mart column are display
only and change no classification. However, the labels encode threshold semantics ("one class or
more", "never more than one class away", "classes 1–2 / 3–4", the `n_editions` split). If the PM
treats the mart change as methodology-bearing under R-C1, the geo-data-scientist should co-sign
that these descriptions match the rule (§1 table) before integration.

Verdict: PASS. This applies to implementing the exact strings in §3 (labels and descriptions),
§4 (titles) and §5 L3–L5 (surrounding wording) verbatim. Any change to these strings needs a
domain re-check.
