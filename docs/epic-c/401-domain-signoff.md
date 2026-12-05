# #401: domain sign-off on the migration-corrected robustness rerun (index-definition §8.7)

Signer: gentrification-domain-expert (theory, indicator meaning, ethics lens). This is a separate
session, **not R4**. The geo lens signed separately (`docs/epic-c/401-geo-signoff.md`, PASS). I read
that file before writing mine, because the PM asked me to judge its rulings; the theory findings below
rest on the results doc and the public copy, not on the geo verdict.

Reviewed at `1111bb799` (branch `feat/401-migration-robustness`): `docs/epic-c/401-migration-robustness.md`,
`docs/epic-c/401-geo-signoff.md`, `docs/epic-c/337-domain-signoff.md` (B2 and my extension), and the
public copy under `web/pages/` plus `docs/epic-e/`, `docs/epic-h/`. No data file was opened or written.

## Verdict

**Verdict: PASS**

Domain validity holds: the rerun operationalises §8.7 as pre-registered, it is numbers-only, it names no
area, and no published finding moves. The PASS carries two conditions that do **not** block integration
of #401 but bind the follow-up tickets (D-C1, D-C2 below).

## 1. Theory: the flipped rows and "undecided"

- **"Undecided, not a reversal" is the right reading.** Both flips are boundary crossings: the H3a
  (OA) 2013-2019 interval ends move from +0.014 to -0.002 (Δρ = -0.012), and the H1 OLS (OA) p moves from
  0.064 to 0.045. §8.7 says a migration-sensitive row is "not reported as a finding" in either
  direction. That means neither "no directional evidence" nor "commercial change leads status".
- **H1 OLS (OA) (cross-section, status level).** H1 concerns the *level* association between the
  upscaling-relevant commercial mix and status. The Spearman (OA) row on the same variables is
  CONTRADICTED in both runs (0.148 and 0.137), and it is the row the site cites. The OLS flip moves
  towards the stable row, so it changes nothing about the published reading. It also does not bear on
  invasion-succession (Dangschat 1988/2000), which is a claim about *sequence*, not level.
- **H3a (OA) 2013-2019 (sequence).** This is the row that touches the lead-lag core. It cannot be read as
  support for "commerce first", for three reasons:
  1. the pre-registered counterpart (suite, thesis-era OA basket, role primary) stays NOT SIGNIFICANT
     (0.001 → 0.010) and the thesis-era H3a primary row stays far from zero (-0.024 → -0.011);
  2. the correction is an upper bound that adds a cumulative, monotone block of places from each
     removal year onward, so it can mechanically carry mapper-activity trends into the "change in
     POI" regressor; a label that appears only under that bound is a sensitivity to the count, not
     evidence about residents;
  3. the interval end is -0.002 after a bootstrap on 853 rather than 851 rows; the two Monte-Carlo
     endpoints differ by more than the flip (Gelman & Stern 2006).
- **Invasion-succession interpretation in the published E1/E5/suite findings: unchanged.** The site's
  H3 statements rest on the 52 pre-registered primary suite/matched rows, none of which flips, and no
  E5 Hamburg row flips. Holm's (2010) and Dangschat's sequence (pioneers, then commerce, then status)
  gets no new support and no new refutation from #401.
- **Sign caution (see D1).** "SUPPORTED" is the script's label for the pre-registered direction. A
  reader of the E1 note must not take it as "commercial change precedes social change". The F6 text
  in the geo file does not say this; D1 adds it.

## 2. Hamburg 2021-22 commerce (my #337 condition)

**Check result: no current public copy or findings doc describes Hamburg commercial change in 2021-22 as
a rise or fall.** Searched `web/pages/hamburg/`, `web/pages/` for Hamburg, `docs/epic-h/`,
`docs/epic-e/`. The Hamburg suite findings use 2022 only as a *pivot year* for the lead-lag split, not
as a commerce change. The methodology page already says "A fall in an area's count is not, on its own,
evidence that businesses closed."

**Closest surfaces (D3, low).** Two interactive displays can show the 2021→2022 change from
`fct_poi_development` without narrative text: the "Change since previous year" view on
`web/pages/hamburg/poi-map.md` (2022 is selectable), and "Commercial mix over time" on the Hamburg
area pages. Both carry only the coverage-growth caveat, which is about early years and does not name
the redraw effect. A reader who picks 2022 sees the dip with no explanation. The citywide core-commerce
change is -86 as counted and +190 with redrawn places added back (results doc §2.1).

I do not call this a violation of the #337 wording ("describes"), but it is the same risk. It must be
closed in the follow-up web ticket, and must land **before any Hamburg 2021-22 annotation or narrative**
is written. Replacement text, appended to the existing warning Alert on `hamburg/poi-map.md` (and as one
sentence in the Alert at `hamburg/area/[code].md`, lines 554-561):

> A fall in a count is not evidence that places closed. When a mapper redraws a shop as a building
> outline, it leaves the point count. In Hamburg a large redraw falls into 2021-22: counted as points,
> citywide core commerce falls by 86 places that year, but it would rise by about 190 if the redrawn
> places were added back (an overstatement, because it assumes every redrawn outline stays on the map).
> Read 2022 changes cautiously.

This is a public limitations statement, so it needs separate geo and domain spawns (not R4).

## 3. Anti-stigmatisation

- The #401 doc is numbers only: row names are test descriptors and business-category names (Cafe, Fast
  Food, Sport); no Bezirk, PLR, BZR, Stadtteil or Gebiet is named, and §1 states that the labels are
  "statistical verdict strings (hypothesis-direction test), not descriptions of any area or population".
  **Pass.**
- The verdict strings (SUPPORTED, CONTRADICTED, DIFFERS) stay inside the doc and the results tables.
  They are hypothesis-direction labels. Geo's F7 public text avoids them, which is correct. The F6
  note for the E1 findings doc uses them, so it needs the one-clause qualifier in D1.
- Nothing in the doc reads as a social claim: "migration-sensitive" is about the count, "migration" here
  is OSM node-to-way migration and cannot be confused with human migration, but the word is shared with
  the EWR "foreigners" and migration-background indicators. The public text (F7) never uses the bare
  word; D2 keeps "redrawn". **Pass.** Recommend the follow-up never writes "migration-sensitive" on the
  public site.

## 4. Rulings Q1-Q9 and conditions C1-C3

| Item | Domain position |
|---|---|
| Q1 (OA validation: Δρ descriptive, no label rule, no post-hoc threshold) | **Agree.** The thesis counted nodes only, so a fall in agreement is expected. The Religion leaf is not upscaling-relevant, so the largest move sits outside the construct. |
| Q2 (borderline suffix flips count) | **Agree.** §8.7 names supported→borderline. |
| Q3 (min-n flips count, tallied separately) | **Agree.** All four are NO DATA observed sensitivity rows; area-like sport features are the cause. Nothing published changes. |
| Q4 (bypass tag drift) | **Agree.** 0 new vocabulary combinations. |
| Q5 (375 Hamburg rows, outside city) | **Agree.** The excluded Gebiet is outside the city, so dropping is correct. |
| Q6 (fast-food subtypes) | **Agree.** Counting migrated rows as "other" makes the "without döner/kebab" share carry the full bound, the conservative direction. |
| Q7 / C3 (amenity split includes the rerun) | **Agree, and I bind it from the domain side too.** The split is the §1.6 change that matters most for commerce validity. |
| Q8 (broad reading of "every published domain-level D3 row") | **Agree.** |
| Q9 (F7 not R4) | **Agree.** See §5. |
| C1 (record fixes F1-F5) | **Agree.** F1 matters for the domain record: the H1 OLS row would otherwise be filed under the 2021+ MSS cohort, which a reader could take as a statement about a different period. Applied in `1111bb799`; the PM checks it against the geo file. |
| C2 (F6 / F7) | **Agree with F6 plus D1; agree with F7 plus D2.** |
| C3 | **Agree** (above). |

## 5. F7: the public methodology bullet

**Not R4-eligible: agree.** It changes a limitations statement on the public methodology page (ADR-0027
G1/D3), so it needs separate geo and domain spawns. The follow-up ships under both, plus a web build.

**Why I reword geo's text.** Geo's draft is accurate for the 52 primary rows but three phrases overreach
or mislead:

1. "None of the results behind the findings on this site changes" does not say *which* results. Public
   pages also read check lines from sensitivity rows (`mc_checks` on `berlin-vs-hamburg.md`, which
   maps flags to the `ge5000`, `W24` and `fine` sensitivity rows), and some of those rows are among the
   27. The claim must be scoped to the main, pre-registered results.
2. "secondary, sensitivity and earlier single-test results" omits the exploratory rows (matched
   BER-HH H2 and suite HH H3b stratified), and "earlier single-test" does not describe the two E1 rows.
3. It does not say how a changed row is to be read. Without "undecided, not reversed" a reader may take a
   flipped label as a reversal.

**Final text (replaces the sentence "We are adding a check that reruns ... ([#337](...))." on
`web/pages/methodology.md`; keep the sentences before and after it):**

> We reran our results with the redrawn places added back. This overstates the correction, because it
> assumes every redrawn outline stays on the map
> ([#337](https://github.com/dhelweg/gentriduck/issues/337),
> [#401](https://github.com/dhelweg/gentriduck/issues/401)). None of the 52 main results behind the
> findings on this site changes. 27 of 786 other results (secondary, sensitivity and exploratory checks
> and two rows of an earlier regression analysis) change their verdict label, as do 4 of 231 checks of how
> much each business type matters. Where a result changes, we read it as undecided, not as reversed, and
> we do not report it as a finding.

Numbers kept from geo: 27, 786, 4, 231, and the "overstates" qualifier. Two changes carry meaning:
"52 main results" instead of "the results behind the findings", and the explicit "undecided, not as
reversed". The last two sentences of the existing bullet ("A fall in an area's count is not, on its own,
evidence ... commercial displacement.") stay as they are.

**Companion line (web follow-up, same spawns):** `web/pages/thesis-recheck.md` line 465-467 says places
drawn as outlines "are not yet counted (#337)". Replace "are not yet counted ([#337](...))" with "are not
counted in the main results; a rerun with them added back leaves all 52 main results unchanged
([#337](...), [#401](...))".

## 6. Findings (R5; one pass)

### D1 (medium, wording): the F6 E1 note needs one clause on the labels

Append to the F6 note text in the geo file, as its last sentence:

> The labels are the scripts' directional-test labels for the pre-registered sign. They do not show that
> commercial change precedes or causes social change, and they say nothing about any area.

### D2 (medium, public copy; binding C2): final F7 text

Use the text in §5 above in place of geo's F7 replacement. Do not use the word "migration" on public
copy for this effect; say "redrawn".

### D3 (low, public display): Hamburg POI map and area page lack the redraw caveat for 2021-22

Add the text in §2 to the Alert on `web/pages/hamburg/poi-map.md` (after line 174) and a one-sentence
version to the Alert at `web/pages/hamburg/area/[code].md` lines 554-561: "A fall in a count is not
evidence that places closed: redrawn outlines leave the point count (see the methodology page)."

### D4 (low, verification before F7 ships)

Before the web follow-up asserts "none of the 52 main results changes", the web engineer verifies that no
check line displayed on `berlin-vs-hamburg.md` (`mc_checks`) or `thesis-recheck.md` is built from a
flipped sensitivity row. Rows to check: BER-HH 2019-2025 H2 [W24]; BER 2019-2025 N1 [iid]/[k16]; HH
2019-2025 N2 [bezirk]/[k16]; HH 2025 H1c [ge5000]; BER-HH 2025 H1b [bezirk]. Also confirm that the flipped
BER-HH H2 exploratory row (window "2019-2021") is not the "2021-2023 window only" row the page describes
(line 467). If either is the case, the F7 sentence adds "and some robustness checks listed on the
Berlin vs Hamburg page".

### D5 (low, record): numbers-only doc should keep a title note on the word "migration"

Add to §1 of the regenerated doc, after the labels bullet: "'Migration' in this document means an
OpenStreetMap place moving from a point to an outline. It has nothing to do with residents' migration
background or with residents moving." This stops a cross-reading with the EWR and Sozialmonitoring
indicators.

## 7. Conditions

- **D-C1 (follow-up web ticket, before any Hamburg 2021-22 annotation or narrative):** apply D3 and D4.
- **D-C2 (follow-up methodology ticket):** apply D1 with F6 (R4-eligible: erratum on a findings doc),
  and D2 plus the companion line with F7 (not R4; separate geo and domain spawns, web build).
- D5 may ride with C1 as a text-only change; it needs no re-check.
- #401 may be integrated into `develop` once C1 is verified by the PM; none of D1-D4 blocks it.

## 8. Findings ID list

D1, D2, D3, D4, D5. Binding: D-C1 (D3, D4), D-C2 (D1, D2, companion line). Geo F1-F7 and C1-C3 are
not repeated; I agree with them.

## 9. Sources (R-C2)

- `docs/methodology/index-definition.md` §8.7 (pre-registration), §2.4 (node-only primary D3), §1.6.
- `docs/epic-c/337-domain-signoff.md` (B2 and the 2021-22 condition); `docs/epic-c/337-node-way-migration-evidence.md`.
- `docs/epic-c/401-migration-robustness.md`, `docs/epic-c/401-geo-signoff.md`.
- Dangschat, J. S. (1988). Gentrification: Der Wandel innenstadtnaher Wohnviertel. In Friedrichs (Ed.),
  *Soziologische Stadtforschung*; Dangschat (2000) on invasion-succession as a sequence claim.
- Holm, A. (2010). *Wir bleiben alle!* (Berlin gentrification and displacement context.)
- Lees, L., Slater, T. & Wyly, E. (2008). *Gentrification*. Routledge (association versus process).
- Gelman, A. & Stern, H. (2006). The difference between "significant" and "not significant" is not itself
  statistically significant. *The American Statistician* 60(4).
- Barron, C., Neis, P. & Zipf, A. (2014). A comprehensive framework for intrinsic OpenStreetMap quality
  analysis. *Transactions in GIS* 18(6) (geometry-type changes as a history effect).
- Haklay, M. (2010). How good is volunteered geographical information? *Environment and Planning B* 37(4)
  (coverage is not spatially neutral).
