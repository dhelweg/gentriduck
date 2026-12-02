# #389 + #387 implementation: domain sign-off

Author: `gentrification-domain-expert`, 2026-12-02.
Scope: `git diff develop...HEAD -- web/` on `feat/389-387-web-wording` (c77504538, d86b73a26), checked
against `docs/epic-g/389-387-wording-spec.md` (W1–W8, P1–P5, K1–K6). Built output in `web/build/`
spot-checked, including the client-rendered JS chunks under `web/build/_app/immutable/nodes/`.
`data/gentriduck.duckdb` was not opened.

## 1. Verbatim check of the source diff

| ID | File | Result |
|---|---|---|
| W1 | `berlin/maps.md` Dropdown | Verbatim. |
| W2 | `berlin/maps.md` rollup Column | Verbatim. |
| W3 | `berlin/maps.md` caveat | Verbatim. Rest of the bullet unchanged. |
| W4 | `hamburg/maps.md` Dropdown | Verbatim. |
| W5 | `hamburg/maps.md` rollup Column | Verbatim. |
| W6 | `hamburg/maps.md` caveat | Verbatim. Rest of the bullet unchanged. |
| W7 | `hamburg/area/[code].md` `stageSentence` | Verbatim. `href="/methodology"` unchanged. |
| W8 | `methodology.md` §6 point 1 | Verbatim (only the line breaks differ, which the spec allows). |
| P1 | `thesis-recheck.md` HTML comment | Verbatim. Rejoins "pass rather than bolted on" unchanged. |
| P2 | `thesis-recheck.md` script comment | Verbatim. |
| P3 | `thesis-recheck.md` tooltip | Verbatim. |
| P4 | `thesis-recheck.md` `<PolygonMap>` | `colorPalette` = PuOr-5 in the binding order. `min`/`max` = `dynamikDomain(thesis_areas)`, which gives `[-m, +m]` with `m = max abs(dynamism_index)` over non-null rows and falls back to 1. `legendTitle` verbatim. `title` and every other existing prop unchanged. |
| P5 | `thesis-recheck.md` prose | Verbatim. Everything from "Developing better than the city is" onwards unchanged. |
| K1 | district + Stadtteil `stageSentence` | Noun follows `nTotal`, verb follows `nAdvanced`. Nothing else in the sentence changed. |
| K2 | `hamburg/thesis-recheck.md` H1a | Verbatim. |
| K3 | H1b | Verbatim. |
| K4 | H1c | Verbatim. |
| K5 | district + Stadtteil `trajTakeaway` + SQL | Sentence verbatim. `and t.n_editions >= 2` is added to the `mix` CTE `where` in `trajectory_mix_summary` only. `trajectory_mix` (bar chart) is unfiltered. |
| K6 | district + Stadtteil empty-state Alert | Verbatim. "district" and "Stadtteil" are used on the matching pages. |

Residual grep of `web/pages` and `web/components` (`speed of change|how fast|velocity|slower-moving`)
finds only `berlin/area/[code].md` l.37, l.47 and l.308. These are the status-class trajectory
"how fast" portrait, which the spec (§1) excluded on purpose.

## 2. Built output spot-check (`web/build/`)

`web/build/.build-source` records the build on base 5cee34145 with 8 files dirty, before the two
commits. Its content matches the committed diff on every string checked below:

- **Dropdown labels (client-rendered).** W1 is in `_app/immutable/nodes/16.EcF7eWZ6.js` and W4 in
  `nodes/30.DbC5VqAn.js`. "how fast that status is changing" appears 0 times in the build.
- **Rollup columns.** W2 is in `nodes/16`, W5 is present, and "Speed of change" appears 0 times.
- **W7.** Present in the prerendered Gebiet pages. "different speed of change" appears 0 times.
- **W8.** Present in `methodology/index.html` and `nodes/36.CWDJeVlc.js`. "velocity threshold" and
  "slower-moving" appear 0 times.
- **Thesis-recheck map (`nodes/45.DYNWL0NU.js`).** Contains the palette array
  `["#e66101","#fdb863","#f7f7f7","#b2abd2","#5e3c99"]`, the symmetric-domain function
  (`reduce(Math.max(t, Math.abs(r)), 0) || 1`, returning `[-o, o]`), the P3 tooltip and the P4
  legendTitle. "higher = worse than Berlin" (the old tooltip) appears 0 times. The P5 prose renders
  in `thesis-recheck/index.html`, and "darker = developed worse" appears 0 times.
- **H1 Details bodies (client-rendered, `nodes/32.DwNmt3Uq.js`).** K2, K3 and K4 are present.
  "status is better", "status is worse" and "with a worse Sozialmonitoring" appear 0 times.
- **K1 rendered.** "0 of 1 Gebiet … are classified" (14 pages), "1 of 8 Gebiete … is classified",
  "9 of 146 Gebiete … are classified". This is exactly the agreement the spec asks for.
- **K5 rendered.** Stadtteile 02101 → "0 of 3", 02104 → "1 of 7", 02108 → "2 of 15", district 1 →
  "30 of 129". The M values are the post-filter totals the geo-DS reproduced (4→3, 8→7, 16→15).
  "No Gebiet trajectory data available for this" appears 0 times. The K6 text is present.

## 3. The two web-engineer notes

**(1) Rewritten SQL comment above `trajectory_mix_summary`: accepted, and the rewrite was required.**
The old comment said the summary is "computed from the SAME trajectory_mix rows above (no new query
logic)". After K5 that is false, because the summary now filters on `n_editions >= 2` and the bar
chart does not. The new comment states the filter, the domain reason (a Gebiet with one reading
cannot have "moved"), and why the bar chart stays unfiltered. All three match the spec's K5
rationale. It is not rendered, so it is not a public string.

**(2) `<PolygonMap>` title "Dynamik score (higher = developed worse than Berlin)": acceptable. No
change required.** The title is true under the new scale. Higher z means more worsening relative to
the city, and on the diverging ramp higher values run towards purple, the "developed worse" end. So
the title, the legend (orange at the low end on the left, purple at the high end on the right), the
tooltip and the prose all point the same way. The one imprecision is that "higher" is a relative
reading: a value of −1 is higher than −3 but still developed better than Berlin. The legendTitle
directly below the map and the tooltip both anchor that to 0, and the title had this wording before
#389 as well. P4 deliberately kept the title unchanged, and aligning it would only add length to a
title that is already long. Not necessary.

## 4. Sign-off

```json
{
  "verdict": "pass",
  "domain_rationale": "Every W1-W8, P1-P5 and K2-K6 replacement string is in the source verbatim. K1 is implemented as the specified mechanical agreement. The K5 filter is scoped to trajectory_mix_summary only. The built output, including the client-rendered dropdown labels, the thesis-recheck map chunk and the Hamburg H1 Details bodies, carries the new strings, and none of the removed speed or better/worse strings remain. No new speed framing, status-class better/worse framing or red 'worse' encoding has been introduced.",
  "theory_risks": [
    "None new. The map title's 'higher = developed worse' is relative rather than 0-anchored. It is consistent with the diverging legend, and the legendTitle and tooltip anchor it to 0."
  ],
  "recommendations": [
    "Integrate as is, subject to the geo-DS gate and a passing web build from the committed HEAD (web/.build-source records a dirty-tree build on 5cee34145, and its strings match the commits).",
    "Keep the existing follow-ups from the spec: Berlin coarse stage-takeaway verb agreement, and the geo-DS mean-of-class-codes note (index-definition §3.2)."
  ]
}
```

Verdict: PASS
