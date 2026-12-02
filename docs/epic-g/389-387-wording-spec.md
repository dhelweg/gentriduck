# #389 + #387 public wording spec (domain, one round)

Author: `gentrification-domain-expert`, 2026-12-02. Base: `develop` at 88bd0af2b.
Use: the `web-engineer` copies every **Replacement** string verbatim. Only the strings, palette stops, domain
rule and SQL filter below are binding. How they are wired up is the implementer's choice.
Line numbers are from 88bd0af2b. Where a string spans source lines, the line break in the replacement
may differ. Only the words are binding.

## 0. Factual basis (why "speed" is wrong)

- **What Dynamik measures.** The MSS Dynamik-Index is built from the **2-year change** in the status
  indicators (unemployment, long-term unemployment, transfer receipt, child transfer receipt). Each
  change is z-standardised against all areas, the z-scores are summed and the sum is standardised
  again. Thesis §4.2.1.3, p. 31 ("Der Dynamik-Index basiert jeweils auf der Veränderung der letzten
  zwei Jahre"); `reference/system/50_lor_mss_idx_bzr_z.sql` l.20–28; `docs/epic-b/B5-findings-check.md` §2.
  Hamburg's Sozialmonitoring Dynamik uses the same logic over a **3-year** window (methodology §6
  point 1; H3/#237).
- **The scale on the maps is the 1–3 class, not the z-score.** Its order is
  `1 = positiv` (improving), `2 = stabil`, `3 = negativ` (worsening). The WFS codes `{1,3,5}` map to
  `{1,2,3}` (`docs/methodology/index-definition.md` §1.4, §3.4).
- **Why "speed" misreads this scale.** Classes 1 and 3 are the two *opposite directions* of relative
  change, and class 2 is "no notable relative change". A "speed" reading would make 1 the slowest and
  3 the fastest. That is wrong: a class-1 area changed as much as a class-3 area, in the other
  direction. B5 §2 also shows the class is **not a monotone gentrification-pressure gauge**. A
  "speed of change" label invites the reading "slow vs. fast gentrification", which the measure
  cannot carry.
- **Vocabulary.** The replacements reuse the site's existing terms: "Status trend", "improving /
  stable / worsening", "relative to the city" (`StatusTrendLegend.svelte`; the PLR/Gebiet table
  columns "Status trend class (1 = improving, 2 = stable, 3 = worsening)" at `berlin/maps.md:764` and
  `hamburg/maps.md:621`).
- **The option name "Dynamism" stays.** The maps' "How to read" Alerts (`berlin/maps.md:293–297`,
  `hamburg/maps.md:218–222`), the caveats and `indicatorShortLabel` all refer to the option by that
  name and already define it as "the official status-trend class". Only the speed descriptor after
  the dash is replaced, so no cross-reference breaks.
- **Direction is anchored to numbers.** Every new direction statement carries its number (or its
  sign, on the z-score map), so it cannot be read against the scale the other way round. This is the
  #376 geo-DS lesson.

## 1. #389: "speed" / "how fast" applied to Dynamik

Grep scope: `web/pages`, `web/components` (`speed|how fast|pace|faster|slower|velocity`). Excluded as
instructed: `berlin/area/[code].md` l.37–48 and l.308–359 and the matching `hamburg/area/[code].md`
pace sentence (l.295–318, l.446). These are about the status-class *trajectory*, not Dynamik.
`thesis-recheck.md` l.37 and l.366 say "not speed" / "not a speed", which is correct, and they are
handled in §2. W8 is an extra hit that the ticket did not list.

| ID | file:line | Current | Replacement | Rationale |
|---|---|---|---|---|
| W1 | `web/pages/berlin/maps.md:350` | `<DropdownOption value="dynamism_index" valueLabel="Dynamism — how fast that status is changing"/>` | `<DropdownOption value="dynamism_index" valueLabel="Dynamism — status trend vs. Berlin, 2-year window (1 = improving, 2 = stable, 3 = worsening)"/>` | It is a direction class, not a rate (§0). This valueLabel is also the map title (`effectiveIndicatorLabel`). The legend shows a bare 1–3 ramp, so the numbers are anchored here. Adding "2-year window" matches the Hamburg option's "3-year window" (thesis p.31). |
| W2 | `web/pages/berlin/maps.md:701` | `<Column id=dynamism_index title="Speed of change — mean ordinal class (mean rank), population-weighted where population data is complete and equal-weighted otherwise"/>` | `<Column id=dynamism_index title="Status trend — mean ordinal class (mean rank; 1 = improving … 3 = worsening), population-weighted where population data is complete and equal-weighted otherwise"/>` | Same name as the PLR column at l.764. The scale anchor matches the sibling status column at l.700 ("mean rank; 1=least deprived … 4=most deprived"), so a mean like 2.3 has a direction. |
| W3 | `web/pages/berlin/maps.md:799` | `- **The rollup "Social status"/"Speed of change" figures are a mean ordinal class (a mean rank),` | `- **The rollup "Social status"/"Status trend" figures are a mean ordinal class (a mean rank),` | The caveat must name the column W2 renames. The rest of the bullet (l.800–803) is unchanged. |
| W4 | `web/pages/hamburg/maps.md:286` | `<DropdownOption value="dynamism_index" valueLabel="Dynamism — how fast that status is changing (3-year window)"/>` | `<DropdownOption value="dynamism_index" valueLabel="Dynamism — status trend vs. Hamburg, 3-year window (1 = improving, 2 = stable, 3 = worsening)"/>` | As W1. Hamburg's Dynamik is relative to Hamburg over 3 years. |
| W5 | `web/pages/hamburg/maps.md:553` | `<Column id=dynamism_index title="Speed of change — mean ordinal class (mean rank; 3-year window), population-weighted where population data is complete and equal-weighted otherwise"/>` | `<Column id=dynamism_index title="Status trend — mean ordinal class (mean rank; 1 = improving … 3 = worsening; 3-year window), population-weighted where population data is complete and equal-weighted otherwise"/>` | As W2, and the same name as the Gebiet column at l.621. |
| W6 | `web/pages/hamburg/maps.md:656` | `- **The rollup "Social status"/"Speed of change" figures are a mean ordinal class (a mean rank),` | `- **The rollup "Social status"/"Status trend" figures are a mean ordinal class (a mean rank),` | As W3. The rest of the bullet (l.657–659) is unchanged. |
| W7 | `web/pages/hamburg/area/[code].md:292` (fragment inside the `stageSentence` template literal) | `(Hamburg measures Dynamik over 3 years, Berlin over 2, so the same name can mark a different speed of change; see <a href="/methodology">methodology §6</a>).` | `(Hamburg measures Dynamik over 3 years, Berlin over 2, so the same name rests on a status trend measured over a different window; see <a href="/methodology">methodology §6</a>).` | The difference is the *window*, not a speed. The rest of the template literal, including the literal `href="/methodology"` (base-path note at l.288–289), is unchanged. |
| W8 | `web/pages/methodology.md:315–317` (end of §6 point 1) | `each city's own source methodology: a Hamburg Gebiet coded "improving" over 3 years captures slower-moving change than a Berlin PLR coded "improving" over 2 years, so the same typology label encodes a different underlying velocity threshold in each city's own classification.` | `each city's own source methodology: a Hamburg Gebiet coded "improving" is one whose social-status indicators improved relative to Hamburg as a whole over 3 years, a Berlin PLR coded "improving" one whose indicators improved relative to Berlin as a whole over 2 years. The two windows are not interchangeable (the same development can be classed differently over 3 years than over 2), so the same typology label rests on a different change measurement in each city's own classification.` | "slower-moving change" and "velocity threshold" are speed framings, and they are not supported. Both classes are z-standardised against their own city's change distribution for the window, so a Hamburg "improving" is not "slower". The replacement claims only what holds: a different window and a different reference city. The text before "each city's" on l.312–315 is unchanged. |

## 2. #389 optional: diverging palette on `/thesis-recheck`: **YES**

**Decision: yes.** The signed Dynamik z-score is a *two-directional* relative measure. 0 means "in
line with the Berlin average". Below 0 means unemployment and benefit receipt developed better, above
0 means they developed worse (B5 §2). A single-hue sequential ramp encodes "more of one thing" and
puts 0 at about 53% of the ramp (the data run from −3.33 to +2.96), where it shows as mid-blue. That
contradicts the page's own prose ("around 0 = in line with the city"). A diverging scale centred on 0
encodes exactly the semantics the page states. It also fixes the dark-mode problem: `#00008B` against
the dark base `#09090b` has a contrast ratio of about 1.3:1, while the new dark end `#5e3c99` has
about 2.5:1 and the orange end about 5:1.

**Palette (binding).** ColorBrewer **PuOr-5**: `['#e66101', '#fdb863', '#f7f7f7', '#b2abd2', '#5e3c99']`.
These are the same stops as `/berlin/poi-map`'s `divergingPalette` (#233), so the site keeps one diverging
scheme. ColorBrewer rates it colour-blind safe. **No red.** "Worse" is purple. Stop order maps onto
`min → max`:
- `#e66101` (orange) at `min`, i.e. most negative = developed most **better** than Berlin;
- `#f7f7f7` (near-white) at **0** = in line with the Berlin average;
- `#5e3c99` (purple) at `max`, i.e. most positive = developed most **worse** than Berlin.

**Domain (binding).** Symmetric about 0: `min = −m`, `max = +m`, where
`m = max |dynamism_index|` over the rendered `thesis_areas` rows (non-null). If there are no rows,
use `m = 1`. This follows the `symmetricDomain(rows, col, 0)` pattern in `/berlin/poi-map`.
Currently `m = 3.327`, so the legend ends read `-3.3` and `3.3`. With a symmetric domain, 0 sits
exactly at the `#f7f7f7` stop. On a data-driven `[−3.33, 2.96]` domain it would be off-centre.

**Known trade-off (accepted).** In light mode the near-white midpoint polygons sit on a white page.
They stay legible through the polygon outline, as they already do on `/berlin/poi-map`. The
"No data" grey hatch (Forst Grunewald) stays distinct from the flat near-white fill.

| ID | file:line | Current | Replacement | Rationale |
|---|---|---|---|---|
| P1 | `web/pages/thesis-recheck.md:37–40` (HTML comment) | `scalar) -- the signed MSS Dynamik z-score (direction relative to Berlin, not speed; #375)` / `with the scalar-legend convention (no colorPalette,` / ``Evidence's default single-hue sequential ramp, `legendType="scalar"`) /berlin/maps already uses`` / ``for this indicator. `status_class`'s own `high`/`medium`/`low` labelling was left for a future`` | `scalar) -- the signed MSS Dynamik z-score (direction relative to Berlin, not speed; #375).` / `#389: shaded with a diverging palette centred on 0 (ColorBrewer PuOr-5, the same stops as` / ``/berlin/poi-map's `divergingPalette`; symmetric `min`/`max` = -/+ the largest absolute`` / ``value), so 0 ("in line with Berlin") is the neutral midpoint. This is NOT /berlin/maps'`` / ``convention: there `dynamism_index` is the live 1-3 ordinal status-trend class (1 = improving,`` / ``3 = worsening) on the default sequential ramp, a different scale from this z-score.`` / ```status_class`'s own `high`/`medium`/`low` labelling was left for a future`` | The old comment said `/berlin/maps` uses this convention "for this indicator". That page shows the 1–3 ordinal, not the z-score (issue #389). The last line rejoins l.41 ("pass rather than bolted on …") unchanged. ` / ` marks a source line break. |
| P2 | `web/pages/thesis-recheck.md:347–350` (script comment, not public; l.346 unchanged) | ``// why that rendered blank for `standard`/`bzr`). Now `dynamism_index`, a scalar -- so no`` / ``// categorical palette is needed here; /berlin/maps' scalar indicators use Evidence's default`` / ``// single-hue sequential ramp (light -> dark blue), reused here unmodified via `legendType` `` / ``// alone (no `colorPalette` prop, see the <PolygonMap> below; #351 replaced AreaMap).`` | ``// why that rendered blank for `standard`/`bzr`). Now `dynamism_index`, the signed Dynamik`` / ``// z-score. #389: shaded with ColorBrewer PuOr-5 on a domain symmetric about 0 (orange = below 0 =`` / ``// developed better than Berlin, purple = above 0 = developed worse; #351 replaced AreaMap).`` | Keeps the code comment true after P4. ` / ` marks a source line break. |
| P3 | `web/pages/thesis-recheck.md:355` (tooltip) | `{ id: 'dynamism_index', title: 'Dynamik score (higher = worse than Berlin)', fmt: 'num1' },` | `{ id: 'dynamism_index', title: 'Dynamik score (above 0 = developed worse than Berlin, below 0 = better)', fmt: 'num1' },` | "worse than Berlin" without "developed" can be read as a *status level* (lower status than Berlin). Dynamik is a change measure (B5 §2). The sign anchor matches the diverging scale. |
| P4 | `web/pages/thesis-recheck.md:398–407` (`<PolygonMap>`) | `legendType="scalar"` with no `colorPalette`, `min`, `max` or `legendTitle` | Keep every existing prop, **including `title` (l.405) unchanged**, and add: `colorPalette` = the PuOr-5 array above; `min` = `−m`; `max` = `+m` (rule above); `legendTitle="Dynamik score, changes 2014–2016: below 0 (orange) = developed better than the Berlin average, near 0 (near-white) = in line, above 0 (purple) = developed worse"` | Binding stops and domain as specified above. The legend renders `title · -3.3 [ramp] 3.3`, and the title reads left to right in the same order as the ramp. Colour names and signs are both given, so a reader who cannot tell the hues apart still gets the direction from the sign. The 2014–2016 window matches the #375-approved prose at l.364. |
| P5 | `web/pages/thesis-recheck.md:366–367` | `the Berlin average. It shows a direction, not a speed: **darker = developed worse than Berlin**,` / `lighter = developed better, around 0 = in line with the city. Developing better than the city is` | `the Berlin average. It shows a direction, not a speed: **purple = developed worse than Berlin**` / `(above 0), orange = developed better (below 0), near-white = in line with the city (around 0).` / `Developing better than the city is` | "darker/lighter" is false under the diverging scale. Everything after "Developing better than the city is" (l.367–371) is unchanged. |

Note on "the Berlin average": the thesis z-standardises across the 137 Bezirksregionen without
weighting (`50_lor_mss_idx_bzr_z.sql`), so 0 is strictly the mean across areas. Calling that "the
Berlin average" is the MSS's own convention and is already in the #375-approved prose (l.365). It is
kept here for consistency and is not reopened.

## 3. #387

| ID | file:line | Current | Replacement | Rationale |
|---|---|---|---|---|
| K1 (item 1) | `web/pages/hamburg/area/district/[code].md:214`, `web/pages/hamburg/area/subarea_l1/[code].md:230` | `` `<b>${nAdvanced}</b> of <b>${nTotal}</b> Gebiete with a current stage here are classified …` `` | **Mechanical; confirmed, no domain wording.** Noun follows `nTotal` (`gebietNoun = nTotal === 1 ? 'Gebiet' : 'Gebiete'`, the #376 pattern) and the verb follows `nAdvanced` (`nAdvanced === 1 ? 'is' : 'are'`). Renders "0 of 1 Gebiet with a current stage here are classified …", "1 of 8 Gebiete … is classified …". Nothing else in the sentence changes. | Grammar only. The verb agreement is part of the same mechanical fix ("1 of 8 Gebiete … are" is the same class of error). |
| K2 (item 2) | `web/pages/hamburg/thesis-recheck.md:291–292` (H1a) | `make up a larger share of the gastronomy mix where the Sozialmonitoring status is better (ρ −0.27, a` / `small effect). This is significant …` | `make up a larger share of the gastronomy mix where the Sozialmonitoring status is higher (ρ −0.27,` / `a small effect; the sign is negative because the status classes are numbered from 1 = high to` / `4 = very low). This is significant …` | Uses #376's level register ("higher-status", R1/R2) and the official class names (hoch … sehr niedrig). The suite's outcome is the "Sozialmonitoring Statusindex class 2025" (`docs/epic-e/thesis-hypothesis-suite-results.csv` row 123). The number anchor stops a negative ρ next to "higher" from reading as a contradiction (#376 geo-DS lesson). |
| K3 (item 2, same fix) | `web/pages/hamburg/thesis-recheck.md:303` (H1b) | `larger share of the gastronomy mix where the Sozialmonitoring status is worse (ρ 0.42, moderate), as` | `larger share of the gastronomy mix where the Sozialmonitoring status is lower (ρ 0.42, moderate), as` | The same evaluative "worse" for a status class that #376 rejected (Wacquant 2007 stigmatisation). The positive ρ fits the numbering given in K2 two paragraphs above. This is included so no second round is needed. |
| K4 (item 2, same fix) | `web/pages/hamburg/thesis-recheck.md:315` (H1c) | `sport and leisure facilities go slightly with a worse Sozialmonitoring status (Hamburg's composite index, which includes migration background and` | `sport and leisure facilities go slightly with a lower Sozialmonitoring status (Hamburg's composite index, which includes migration background and` | As K3 (row 127, ρ +0.13 on the same class scale). |
| K5 (item 4) | `web/pages/hamburg/area/district/[code].md:228`, `web/pages/hamburg/area/subarea_l1/[code].md:244` | `` `<b>${nTrending}</b> of <b>${nTotal}</b> ${gebietNoun} here moved to a different status class over the 2019–2025 window; ${majorityClause} — …` `` | **Decision: yes, exclude.** `` `<b>${nTrending}</b> of <b>${nTotal}</b> ${gebietNoun} with at least two Sozialmonitoring readings here moved to a different status class over the 2019–2025 window; ${majorityClause} — …` `` The rest of the sentence is unchanged. **SQL (binding):** in `trajectory_mix_summary` only, add `and t.n_editions >= 2` to the `mix` CTE `where`, so `n_total`, the top-trajectory share and `n_trending` share one base. Leave `trajectory_mix` (the bar chart) **unfiltered**, so the "Too few readings" bar stays visible. | A Gebiet with one reading cannot have "moved", so it does not belong in the base of a "moved" count. This aligns with the profile pages (F5, `n_editions >= 2`) and with the stage takeaway's own scoping ("Gebiete with a current stage"). Effect: Stadtteile 02101 (4→3), 02104 (8→7), 02108 (16→15) and district 1. No Stadtteil drops to 0. The scope phrase states the denominator, so no reader takes M to be all Gebiete. |
| K6 (item 4, empty state) | `web/pages/hamburg/area/district/[code].md:338`, `web/pages/hamburg/area/subarea_l1/[code].md:342` | `No Gebiet trajectory data available for this district within the 2019–2025 window.` (Stadtteil: `… for this Stadtteil …`) | `No Gebiet in this district has at least two Sozialmonitoring readings within the 2019–2025 window, so there is no trajectory to summarise.` (Stadtteil page: replace "district" with "Stadtteil") | After K5 this alert also fires when every Gebiet has one reading (none do today). The new text is true both in that case and when there is no data at all (e.g. Stadtteil 02118: 3 Gebiete, no Sozialmonitoring rows). It does not decide #387 item 5. |

Out of scope (follow-up only): the Berlin coarse stage takeaways (`berlin/area/{bezirk,bzr,ortsteil,pgr}/[code].md`,
"`N` of `M` neighbourhoods (Planungsräume) here are classified …") have the same verb-agreement
issue when N = 1. Berlin has no "Too few readings" areas, so K5 needs no Berlin counterpart.

## 4. Sign-off

```json
{
  "verdict": "pass",
  "domain_rationale": "MSS / Sozialmonitoring Dynamik is a three-class direction of change relative to the city over a fixed window (Berlin 2 years, thesis §4.2.1.3 p.31; Hamburg 3 years), coded 1 = improving, 2 = stable, 3 = worsening (index-definition §1.4). It is not a rate, and B5 §2 shows it is not a monotone pressure gauge. Every 'speed / how fast / slower-moving / velocity' framing is replaced with the site's existing status-trend vocabulary, and each replacement is anchored to the numbers or signs shown on screen. Status classes use the #376 level register (higher/lower status) and never better/worse. The thesis-recheck z-score map moves to the site's colour-blind-safe diverging PuOr-5 palette centred on 0, with no red for 'worse'.",
  "theory_risks": [
    "'Speed of change' invites a slow-vs-fast gentrification reading of an ordinal whose ends are opposite directions; removed (W1-W8).",
    "Evaluative better/worse for status classes risks territorial stigmatisation (Wacquant 2007) and the 'improvement' framing that hides displacement (Slater 2006); removed on Hamburg H1a-c (K2-K4).",
    "Orange marks 'developed better than Berlin' on the z-score map. The page already states that this is not proof of gentrification (l.367-368), and no hotspot framing is added."
  ],
  "recommendations": [
    "Implement W1-W8, P1-P5 and K1-K6 verbatim. Rebuild the web site before integrating (web/ edit).",
    "Geo-DS check: confirm m = max|dynamism_index| = 3.327 renders as -3.3 / 3.3 and that 0 lands on #f7f7f7.",
    "Follow-up ticket: verb agreement in the Berlin coarse stage takeaways."
  ]
}
```

Verdict: PASS

## 5. Geo-DS accuracy check

Author: `geo-data-scientist`, 2026-12-02. Read-only checks against `data/serving/*.parquet` (DuckDB)
and `docs/epic-e/thesis-hypothesis-suite-results.csv`.

- **W1–W7, Dynamik scale.** In `gentrification_index`, `variant = 'live_data'`, `dynamism_index` takes only
  {1, 2, 3} in both cities, with `dynamism_class`/`status_trend` = 1 positive/Improving, 2 neutral/Stable,
  3 negative/Worsening (BER 384/2628/336, plus 63 null "No trend on record"; HH 681/9589/732). The
  direction anchors in W1/W2/W4/W5 are correct. The 2-year (Berlin) and 3-year (Hamburg) windows and the
  "vs. Berlin"/"vs. Hamburg" reference are correct.
- **W2/W3/W5/W6, "mean ordinal class (mean rank …)".** The anchor the spec adds is correct. Note, not
  blocking and not introduced here: the rollup is an arithmetic mean of class codes, which
  index-definition §3.1/§3.2 lists as "never". It is also not strictly a "mean rank". The existing
  caveat (W3/W6) already discloses this, and the column is not mapped or ranked. Follow-up: either
  report the class distribution or median instead, or record a §3.2 exception. This wording spec does
  not need to change for it.
- **W8.** Accurate. It claims only a different window and a different reference city, both true. The
  rationale's "z-standardised against their own city's change distribution" holds for Berlin MSS. For
  Hamburg it is only roughly true (Sozialmonitoring classes change relative to the Hamburg mean), but
  that claim is in the rationale, not in the public text.
- **P1–P5, palette and domain.** The `standard`/`bzr`/`BER` slice at period 201612 has 137/137 non-null
  `dynamism_index` values, min −3.3271, max 2.9633, so `m = max|z| = 3.3271` and the legend reads −3.3 / 3.3.
  The 2-year window ending 2016-12 matches "changes 2014–2016". With 5 equally spaced stops on [−m, +m],
  0 falls exactly on `#f7f7f7`. The sign convention (higher z = developed worse) matches B5 §2, and the
  legend, tooltip and prose all match it. The symmetric domain does not misrepresent the data, because
  the legend shows the domain and not the data range. The darkest purple (above about +2.96) is simply
  unused. That is the intended cost of centring on 0.
- **K2–K4, ρ values and signs.** In the suite CSV, the HH primary rows (outcome "Sozialmonitoring
  Statusindex class 2025") are H1a ρ = −0.2723 (FDR p 0.024, Holm 0.060; "significant at FDR, not
  family-wise", as the page says), H1b ρ = +0.4162, and H1c ρ = +0.1347. The class coding is
  1 = hoch … 4 = sehr niedrig: in serving, HH `status_index` 1 sits with consolidation-pressure and 4 with
  improving-vulnerable, and the CSV notes call classes 3–4 the low end. So a negative ρ means a higher
  café share where status is higher, and a positive ρ means more fast food or sport where status is
  lower. K2–K4 are correct.
- **K5/K6.** Reproduced the `trajectory_mix_summary` join with and without `n_editions >= 2`. The only
  Stadtteile that change are 02101 (4→3), 02104 (8→7) and 02108 (16→15), all in district 1. No
  Stadtteil drops to 0. The K6 empty state is correct.

No corrections are needed to any Replacement string.

Verdict: PASS
