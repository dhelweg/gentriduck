# #375 — Gentrification-domain-expert methodology sign-off (R-C1, domain half)

- **Reviewer:** gentrification-domain-expert
- **Date:** 2026-12-02
- **Reviewed:** branch `feat/375-mss-polarity` (2251becb7, ddc13abf8, 777c8db3e), as
  `git diff develop...HEAD`, base 22a8e3f94. Rendered text checked in `web/build/index.html` and
  `web/build/thesis-recheck/index.html` (build from 777c8db3e), and the tooltip string in the JS bundle.
- **Basis:** the approved #375 polarity memo, "Domain review" section D3/D4. Where D3 restates a
  replacement, D3 is authoritative; otherwise the geo §3 text, which D3 approved unchanged.
- **Scope:** domain validity and public framing. Statistical soundness is covered by the geo-DS half
  (`docs/epic-b/375-geo-signoff.md`, Verdict: PASS).

```json
{
  "verdict": "pass",
  "domain_rationale": "Every applied string matches the approved replacement set word for word. The only differences are line re-wrapping (B5 summary, test_358 comment) and four deviations, all of which are domain-sound: the B6 'as signed' line-number note, the split-out l.77–81 correlation bullet, the thesis-recheck HTML comment, and keeping the sequential ramp. The thesis status_index/dynamik_index are now described everywhere in scope as the official MSS Status/Dynamik indices (classification target, higher = worse, not POI-based). Public copy no longer inverts status polarity or presents signed Dynamik as speed.",
  "theory_risks": [
    "Historical specs and sign-offs (358-spec, 358-spec-geo-review, G4-domain-signoff) still prescribe or endorse the withdrawn 'POI-dynamism projection' / 'negative = higher pressure' wording. An agent doing a spec-conformance pass could re-apply it.",
    "B6 condition C-4 (Kollwitzplatz anomaly) and the 'Status/dynamism independence: Confirmed' row are not explicitly withdrawn. The anomaly came from the inverted reading, so C-4 could send Epic C after a non-problem.",
    "Sequential ramp on a signed z-score: 0 is not visually anchored (the domain is [min, max], so the mid-tone is not 0). Readers depend on the prose and title to read the direction."
  ],
  "recommendations": [
    "Add the pre-approved erratum pointers in §4 to G4-domain-signoff, 358-spec and 358-spec-geo-review. Preferably do this on this branch before integration, otherwise in a docs follow-up. If the text is used verbatim, this sign-off covers it.",
    "Optionally add the pre-approved B6 bullet in §4 withdrawing C-4 and the 'independence' reading (verbatim text is covered by this sign-off).",
    "Open a low-priority web follow-up for a diverging, colour-blind-safe palette centred at 0 on the thesis-recheck Dynamik map (§3). This does not block.",
    "Reflow the orphan '-- and' line in test_358 on the next edit (cosmetic)."
  ]
}
```

## 1. Verbatim check against the approved text

| Location | Approved source | Result |
|---|---|---|
| B5 §2 intro (old l.57–58) | D3.1 | Verbatim |
| B5 §2 status paragraph | D3.1 | Verbatim |
| B5 §2 Dynamik paragraph | D3.1 | Verbatim |
| B5 §2 summary | geo §3.1, approved unchanged | Verbatim. The following #42 sentence is kept unchanged, as instructed. It is now joined onto the same over-long source line, which is cosmetic only. |
| B5 §3 Volkspark row (`mittel` → `niedrig`) | D3.1 | Verbatim |
| B5 §3 note under the table | D3.1 | Verbatim |
| B5 §3 Reuterkiez / Kastanienallee / Kollwitzplatz bullets | D3.1 | Verbatim |
| B5 §5 correlation paragraph | D3.1 | Verbatim |
| staging `status_class_bi` | geo §3.2, approved unchanged | Verbatim. The cut `<= 0 -> 'hoch', > 0 -> 'niedrig'` is re-checked against `reference/system/80_result_full_plr.sql` (`status_klasse_prj_bi`) and is correct. |
| staging `dynamism_class_bi` | D3.2 | Verbatim |
| intermediate `status_class_bi` | geo §3.3, approved unchanged | Verbatim |
| intermediate `dynamism_class_bi` | D3.3 | Verbatim |
| marts model description, `status_index` (thesis variants), `dynamism_index`, `dynamism_class`, `status_trend` | D3.4 | Verbatim (5 of 6) |
| marts l.120–121 (`status_index` POLARITY) | D3.4, held for D5 | Correctly **not** applied. It is deferred to #388 together with index-definition §1.4/§5 and the backtest generator, as D3.4 required. The repo therefore does not contradict itself in the meantime. |
| `gentrification_index.sql` comment | D3.5 | Verbatim (comment only, no logic change) |
| `test_358` comment | D3.5 | Words verbatim. sqlfmt re-wrapped it (see §2). |
| B6 erratum | D3.6 | Verbatim, apart from the two deviations judged in §2. |
| `web/pages/index.md` P1 | D4 P1 | Verbatim. Rendered: "A low status class (MSS niedrig) means more unemployment and benefit receipt than the city average, and a high class means less. It describes an area's indicators, not the people who live there." There is no leftover "wealthier" / "lower deprivation" wording in the build. |
| `web/pages/thesis-recheck.md` P2 (tooltip, prose, map title, hover line) | D4 P2 | Verbatim. The rendered prose and map title match. The new tooltip title is present in the bundle (`_app/immutable/nodes/45.*.js`) and the old "Dynamism (speed of change)" string is absent. "Speed" now appears only in "a direction, not a speed". |

## 2. Deviations judged

1. **sqlfmt re-wrap in `test_358_status_trend_live_data_only.sql`.** The approved words are all
   present and in order. The re-wrap leaves an orphan `-- and` line. This is cosmetic and has no
   effect on meaning. **Accepted.** Reflow it on the next edit.
2. **New B6 bullet for original l.77–81 (correlation paragraph).** I checked it against B6 as signed
   (develop 22a8e3f94). l.77–81 is the "complementary but independent phenomena — status
   (established POI density …) vs dynamism (POI churn …)" paragraph, so the line reference is
   correct. "See B5 §5" also points to the right place, because the correlation paragraph sits in
   B5 §5. The bullet's content is correct: both are the official MSS indices, the thesis target,
   §4.2.1.3, p. 31. Moving "established POI density" out of my approved "l.67, l.79" bullet into
   this dedicated bullet is a faithful re-organisation, and it covers l.77–81 more completely than
   my original line reference did. **Accepted.** It does not withdraw the word "independent"
   (l.78), and B5 §5 now says "related but not redundant". The optional bullet in §4 closes that gap.
3. **"Line numbers below refer to this file as signed, before this erratum was inserted."** This is
   necessary. The erratum inserts 38 lines above the cited passages. I checked every cited range
   (l.44–49, 60–61, 67, 77–81, 89–90, 135–142, 179–184) against the signed version and all are
   exact. **Accepted.**
4. **`thesis-recheck.md` HTML comment (not rendered).** The new text reads "the signed MSS Dynamik
   z-score (direction relative to Berlin, not speed; #375)". It is accurate and removes a stale
   "speed of change" rationale that would otherwise mislead the next editor. **Accepted.**

## 3. P2 colour ramp: sequential vs diverging

I checked the actual encoding. `web/evidence.config.yaml` sets `colorScales.default` to `#ADD8E6` →
`#00008B` (light blue → dark blue). Evidence's map (`EvidenceMap.js`) applies
`chroma.scale(palette).domain([min, max])`, so the highest Dynamik value, the one that developed
worst relative to Berlin, is drawn darkest. The page's "darker = developed worse than Berlin" is
therefore **true as rendered**. This discharges geo non-blocking note 4.

**Domain judgement: acceptable for this ticket; a follow-up is recommended but not required to
pass.**

- The framing defect #375 had to fix was reading a signed direction as a *speed*, which made the
  most favourable areas look "slowest". That defect is gone. The title, tooltip and prose all state
  the direction and the sign. The prose also carries the "not proof of gentrification; residents
  finding work has the same effect" caveat.
- A single-hue blue ramp carries no red = danger connotation. For a map that could be read as
  ranking "bad" neighbourhoods, that is the less stigmatising default.
- The remaining weakness is perceptual, not conceptual. The ramp's mid-tone is the midpoint of
  [min, max], not 0, so "around 0 = in line with the city" has no visual anchor, and readers cannot
  see the better/worse split without hovering. A diverging palette centred at 0 would show that
  directly.
- **Follow-up ticket (low priority, web-engineer):** a diverging palette with a neutral midpoint
  fixed at 0 and a symmetric domain, using colour-blind-safe hues (e.g. teal ↔ brown/orange or
  blue ↔ orange). **Avoid red/green and avoid red for "worse"**, because alarmist colouring would
  re-introduce the "danger zone" reading that ADR-0008 §5 guards against. The legend should label
  the poles "developed better than Berlin" / "developed worse than Berlin". If #389 (P3) touches the
  live maps' Dynamik display, the same palette decision should apply there.

## 4. Erratum pointers (G4-domain-signoff, 358-spec, 358-spec-geo-review)

**Decision: recommended, not blocking.** The authoritative repo text is now correct everywhere: B5,
the B6 erratum, all three schema.yml files, the mart and test comments, and the public pages. These
three files are historical records of integrated work. However, they are not inert:

- `docs/epic-g/358-spec.md` (l.122, the §4 table rows) and `docs/epic-g/358-spec-geo-review.md`
  (l.36–39, C3) **prescribe**, as replacement text, the exact "Thesis 2018 projected POI-dynamism
  class (not the official MSS Dynamik)" wording that #375 removed. An agent running a spec-conformance
  check on #358 would flag the corrected schema text as a deviation and could revert it.
- `docs/methodology/G4-domain-signoff.md` item 2 (l.32–39) is a domain-authority record. It endorses
  "a negative dynamism class means higher gentrification pressure" and calls MSS `negativ` a
  "better-grounded basis for 'pressure' language". That contradicts the withdrawal of C-3 and the
  D2 "not a pressure measure" position the repo now holds.

Preferably add these pointers on this branch before integration. Otherwise add them in a small docs
follow-up before the next weekly develop → main PR. Each pointer goes immediately below the
document's title/header block. **If the text below is used verbatim, this sign-off covers it and no
re-gate is needed.**

For `docs/methodology/G4-domain-signoff.md`:
```
> **Erratum (#375):** Item 2 is superseded. MSS Dynamik `negativ` means unemployment and benefit
> receipt developed worse than the Berlin average; it is not a gentrification-pressure measure and
> must not be presented as one (thesis p. 84). The thesis-variant classes are projections of the
> MSS indices, not POI measures. See `docs/epic-b/B5-findings-check.md` §2 and the #375 erratum in
> `docs/epic-b/B6-methodology-signoff.md`.
```

For `docs/epic-g/358-spec.md` and `docs/epic-g/358-spec-geo-review.md`:
```
> **Erratum (#375):** Where this document calls the thesis-variant `dynamism_class` a "2018
> POI-dynamism projection/class", read: the 2018 thesis's own projection (0 / ±0.5 cuts) of the
> official MSS Dynamik-Index — not POI-based. The replacement wording it prescribes for
> `staging/`, `intermediate/` and `marts/schema.yml` is superseded by #375; do not re-apply it.
> See `docs/epic-b/B5-findings-check.md` §2.
```

**Optional additional B6 erratum bullet** (append to the #375 erratum list, after the C-3 bullet):
```
- l.73–81 heading/claim, l.153 ("Status/dynamism independence: Confirmed"): the two are not
  independent constructs — both derive from the same four MSS indicators (levels vs. 2-year
  changes); r = −0.23 shows they are related but not redundant (B5 §5). l.95 ff., l.158 and
  C-4 (l.186 ff., Kollwitzplatz anomaly) are withdrawn: the "anomaly" came from the inverted
  status reading and needs no Epic C investigation.
```

## 5. Follow-up tickets confirmed

- D5 (false "INVERSE" D1 claim in index-definition, backtest generator, marts l.120–121) → **#388** (open).
- P3 (live maps "Speed of change" label) → **#389** (open).

## Verdict

The applied text is faithful to the approved replacement set. All four deviations are domain-sound,
the public pages now carry the correct MSS polarity and the correct directional reading of Dynamik,
and the deferred items are tracked in #388 and #389. The recommendations in §3 and §4 do not block.

Verdict: PASS
