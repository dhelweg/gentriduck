# #404 Domain sign-off: public copy after #401

Separate spawn (not R4). Changes a limitations statement on the public methodology page (G1, D3).
Reviewed: git diff bc15d2076..bd8cd19b6 -- web/

Verdict: PASS

## Rationale

The copy follows my binding texts in `401-domain-signoff.md` (§2, §5, D3, D4, D5) and `405-domain-signoff.md` F6.

- **F7 text (methodology.md).** Matches §5 apart from the two agreed deviations. "Of the other 734 results, 27
  change their verdict label" is the correct count (geo F1: the 786 include the 52 primary rows). The meaning is
  unchanged: the 52 main results are untouched, and the scope is still the pre-registered main results.
  "Undecided, not as reversed" and "we do not report it as a finding" are kept. The "overstates the correction"
  qualifier is kept. The closing two sentences (a fall in a count is not evidence of closure; no displacement
  inference) are kept verbatim.
- **D4 fallback.** The clause "one robustness check on the Berlin vs Hamburg page, the one with 2024 population
  weights" is the narrower, accurate form of my fallback. Geo confirmed that exactly one displayed check line
  is built from a flipped W24 row. Naming it does not suggest a reversal, because the sentence directly after
  says changed rows are undecided.
- **D5.** "Redrawn" is used throughout. The word "migration" is not used for the OSM effect. The only
  "migration" in the diff is the EWR "migration background" field, which is the correct meaning there.
- **D3 / D-C1.** The poi-map text is in the "Change since previous year" warning Alert, with the -86 and about
  +190 figures, the "overstatement" qualifier and "Read 2022 changes cautiously". The area page carries the
  one-sentence version in the coverage Alert in the commercial-mix section. D-C1 is satisfied. The area-page
  Alert sits under "Commercial mix & Offering Advantage", not a heading with the exact words "over time". I treat
  that as the intended placement.
- **No displacement or closure inference.** Every added sentence says a fall in a count is not evidence that
  places closed. None says anything about residents or areas.
- **F6 wording.** "A young, highly mobile population with a high share of residents without German citizenship
  and few long-tenure residents" describes the legal-status indicator (`foreigners_share`, the D4 baseline
  input), not an ethnic or cultural group. "Migrant-heavy" is gone. The reading stays "susceptible, not already
  gentrifying", which matches Döring & Ulbricht (2016), so the theory grounding holds. The sentence still
  states that the covariate is a baseline and not a status measure.
- **thesis-recheck.md companion line.** Matches §5. It says the rerun leaves the 52 main results unchanged and
  does not extend that claim to the other rows.

## Findings

No blocking findings.

- **F1 (info, cosmetic):** the methodology bullet's last two lines run longer than the file's wrap width.
  Optional re-wrap on the next edit. No re-check needed.

## Findings ID list

F1 (info, no action required).

## Sources (R-C2)

- `docs/epic-c/401-domain-signoff.md` §2, §5, D3-D5; `docs/epic-c/405-domain-signoff.md` F6.
- `docs/epic-c/404-geo-signoff.md` (F1, F2, D4 confirmation, F3 `foreigners_share`).
- `docs/epic-c/401-migration-robustness.md` (52 of 52; 786 rows; -86 / +190).
- Döring, C. & Ulbricht, K. (2016). Gentrification-Hotspots und Verdrängungsprozesse in Berlin.
- Haklay, M. (2010). How good is volunteered geographical information? Environment and Planning B.
