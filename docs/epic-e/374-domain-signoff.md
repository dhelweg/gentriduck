# #374 domain sign-off: Hamburg Gebiet → Stadtteil by code prefix; Gebiet 106001 outside the city

- **Reviewer:** gentrification-domain-expert (R-C1, domain validity; the geo-DS covers statistical soundness).
- **Date:** 2026-12-02.
- **Branch / range:** `feat/374-hh-gebiet-stadtteil`, base 8215450ee → 1f77d8f93.
- **Read:** `docs/epic-e/374-geo-triage.md`; `int_hamburg_gebiet_stadtteil.sql`; `seed_hamburg_stadtteil_nummer.csv`
  and its schema entry; the #374 disclosures in `E1c-matched-comparison-findings.md` (§7.8),
  `371-matched-comparison-preregistration.md` and `H-thesis-hypothesis-suite-findings.md` (item 14);
  `git show e1fbabced 1f77d8f93 -- web/pages`.
- **Warehouse:** `data/gentriduck.duckdb`, opened read-only. Nothing was edited.

```json
{
  "verdict": "concerns",
  "domain_rationale": "The code-prefix rule is the right reading of Hamburg's statistical geography, the Hamm merge is correct, and excluding 106001 and its POIs is defensible. Three text fixes are needed before integration: one public sentence overstates the spatial check, the two non-primary verdict flips are not named in prose, and Schnelsen's public place counts roughly halve with no public correction note.",
  "theory_risks": [
    "The knife-edge HH H3b 'pivot 2023 only' SUPPORTED row could be read as a Hamburg status-leads-POIs finding",
    "A silent ~48 % drop in Schnelsen's mapped-places count on its public profile"
  ],
  "recommendations": ["C1-C3 required; R1-R4 optional, see below"]
}
```

## 1. The code-prefix rule

**Pass.** Hamburg's statistische Gebiete are a statistical grid built to nest inside the Stadtteile.
The Gebiet code is the Stadtteil's running number followed by a 3-digit serial. Reading the parent
from the code therefore uses the source's own design. The spatial crosswalk was only an
approximation of it. Two independent checks confirm the rule:

- **The outcome source agrees.** The Sozialmonitoring Integrierte Stadtteilentwicklung (BSW) names
  the Stadtteil of every scored Gebiet. All 862 scored Gebiete agree with the rule, and the
  Sozialmonitoring is the source of our Hamburg outcome. So the unit grouping now follows the
  publisher of the status measure. That is the right anchor for a lead-lag design.
- **The geometry agrees.** I checked this in the warehouse. 942 Gebiete are `code_prefix`. Their
  in-city share is at least 0.9982. The assigned Stadtteil is always the one each Gebiet overlaps
  most. The smallest share inside the assigned Stadtteil is 0.99769 (Gebiet 37001, 395 m² outside).
  This is boundary-digitising noise, not a straddling Gebiet. See C1 for the public wording.

**Number to key.** The Stadtteil running number (e.g. 41) is not the Stadtteil-Schlüssel (02307),
and the seed maps one to the other. The public sentence "a Gebiet code starts with its Stadtteil's
number (not the Stadtteil's own key)" states this correctly.

**Hamm merge: correct.** Statistikamt Nord's directory of Bezirke and Stadtteile records that
Hamm-Nord, Hamm-Mitte and Hamm-Süd were merged into the new Stadtteil Hamm on 1 January 2011. The
statistical Gebiet numbering kept the old running numbers 8, 9 and 10. Mapping all three to Hamm
(02108) reproduces the current official Stadtteil.

- **Grain trade-off.** Hamm-Süd is mostly commercial and industrial, while Hamm-Nord and Hamm-Mitte
  are residential. At Stadtteil grain, those different POI mixes are pooled. That is inherent to
  using current official Stadtteile, and the old centroid method gave the same grouping. It is not a
  #374 issue.
- **Neuallermöhe and Neuwerk.** Neuallermöhe (107) and Neuwerk (105), numbered after the 1–104
  sequence, are also handled correctly. Number 105 being Neuwerk settles the geo triage's open
  question whether 106 could be Neuwerk: it cannot.

**Lead-lag roles are untouched.** 106001 is not scored in any Sozialmonitoring edition, so the
social-status outcome (the lag side) does not change. The correction touches only the POI exposure
(the lead side), and only by removing points that lie outside Hamburg. Predictor and outcome stay
separate.

## 2. Excluding 106001 and its POIs

**Pass.** The feature is an axis-aligned rectangle of 17.5 km² near Quickborn
(Schleswig-Holstein). It overlaps no Stadtteil. The other 942 Gebiete already cover the city's full
area (754.58 km², equal to the Stadtteil and Bezirk totals). No other Gebiet uses number 106. So no
part of Hamburg is missing that it could stand for. Whatever the source meant by it, its OSM points
describe a non-Hamburg place.

- **Exclusion, not reassignment.** Excluding those points from Hamburg stocks and city totals is
  required. Keeping them in Schnelsen attributed suburban Schleswig-Holstein amenities to a Hamburg
  neighbourhood.
- **Pre-registration.** This restores pre-registration §5 ("stocks summed from all children in the
  unit polygon") rather than changing a rule. "Data correction, not amendment" is the correct
  classification.

## 3. Disclosure

**Docs: honest, with one gap (C2).**

- **Matched comparison (#371).** The §7.8 entry and the dated pre-registration log line state the
  cause and the POI counts. They correctly call this a data correction, not an amendment. The
  generated before → after table lists every changed row.
- **Thesis suite (#355).** Item 14 is exemplary. It names its single flip, says it is a sensitivity
  row "at the edge", gives p 0.050 → 0.048, notes it is outside every family, and states that no
  page verdict changes.

**The gap (C2).** §7.8 only summarises "2 verdicts (0 in the primary families)". The two flips
appear as table cells, e.g. `NOT SIGNIFICANT → SUPPORTED`. Both sit on a CI bound of −0.001 / −0.000
and are uncorrected. The HH results table (line 275) now shows H3b "pivot 2023 only" as SUPPORTED
with no qualifier. H3b is the status-leads-POI direction. A reader could take that cell as a new
Hamburg result for the reverse ordering, which is exactly the kind of claim the pre-registration
reserves for the primary families. Nothing frames the flips as findings yet. But nothing says they
are not findings either, and #355 item 14 shows the standard to match.

**Public site: inadequate as it stands (C3).**

- **Geo triage scope.** The triage's "no live correction note" judgement covered
  `/berlin-vs-hamburg`, where no verdict or label changes. I agree for that page.
- **Schnelsen's profile.** Its Stadtteil page sums its Gebiete's mapped places. The warehouse now
  shows 492 for 2025. Before the fix, 106001 added 458 (about 950 in total), so roughly 48 % of the
  published Schnelsen count came from outside Hamburg. The 2019 count falls from about 494 to 294,
  so Schnelsen's growth path changes too. Its Gebiete list also loses "Gebiet 106001", and the
  Eimsbüttel district totals drop by the same 458.
- **Other public figures.** Every Hamburg Gebiet's OA shifts slightly through the city totals.
  Published numbers move as well, e.g. HH H1 AUC 0.754 → 0.730.
- **Why a note.** The site has a precedent: the dated #381 correction note on `/open-data`. A
  neighbourhood profile that was nearly doubled by non-local data is the kind of change a public
  statistics site should own openly. Changing it silently looks like hiding an error. On framing:
  the note must describe the change as a correction of data from outside the city. It must not say
  Schnelsen "lost" places or changed.

**On Schnelsen's OA values.** The matched-panel OA moves you cite (Gastronomy 0.785 → 0.882, Vacancy
0.194 → 0.371, Services 1.147 → 0.962) are not published per Stadtteil on the site. The
area-hierarchy page confirms that no Hamburg OA roll-up is shown. So they are an analysis-internal
change, and their disclosure in §7.8 is enough.

## 4. Page sentences

The pages are accurate, plain and free of overclaiming, with one exception (C1).

- The Gebiet-page conditional is correct. It shows the parent and the code rule when a parent
  exists. Only 106001 gets "a placeholder area outside the city of Hamburg". Any other parentless
  Gebiet gets a neutral "no parent Stadtteil in the hierarchy". Testing the code explicitly keeps the
  placeholder sentence from applying to a future fallback case. Good.
- The reworded "does not nest the way Berlin's do" replaces a claim that had become false ("does not
  nest by code prefix at all"). The Schnelsen example (41007 → number 41) makes the rule concrete.
  Dropping "Berlin-style shortcut" removes an implied judgement.
- **C1.** `web/pages/reference/area-hierarchy.md:136` says every inside Gebiet "lies at least 99.8 %
  within its assigned Stadtteil". The warehouse minimum is 99.77 % (Gebiet 37001). The 99.8 % figure
  is the in-city share (minimum 0.9982), which is a different quantity. It is small, but it is a
  false "at least" on a public methodology page.
- Developer comments now cite #374 correctly. The area-hierarchy comment still calls the edge "that
  signed-off method". That becomes true once both #374 sign-offs pass.

## Required before integration (concerns)

- **C1 (public accuracy).** In `web/pages/reference/area-hierarchy.md`, change "at least 99.8 %" to
  "at least 99.7 %" (or "more than 99.7 %"). It must describe the share inside the assigned
  Stadtteil.
- **C2 (findings framing).** In §7.8 of `E1c-matched-comparison-findings.md`, add one sentence that
  names both flips: HH H3b "pivot 2023 only" (sensitivity) and HH H3c "with OA-basket change"
  (secondary). It should say both sit on a CI bound of −0.001 / −0.000 and are uncorrected
  non-primary rows. They are not findings and must not be cited as evidence of an ordering in
  Hamburg. Match the wording of #355 item 14. If the sentence is emitted by the generator, change
  `analysis/thesis_matched_panel.py` so a regeneration keeps it.
- **C3 (public correction note).** Add a short dated correction note on the public site. The
  `/open-data` #381 note is the pattern; the Hamburg hub is an alternative. It should say:
  - Gebiet 106001 is a shape outside Hamburg in the source geodata and had been counted under
    Schnelsen.
  - Its OpenStreetMap places (about 460 in 2025) are no longer counted for Schnelsen, Eimsbüttel or
    Hamburg.
  - Schnelsen's mapped-places figures are therefore lower, and Hamburg results moved slightly, with
    no verdict on the site changing.
  - It should link #374.

  I diverge here from geo triage §3 on the scope of the note, not on its statistics. If the
  maintainer prefers a follow-up ticket instead, it must land before the next `develop → main`
  release PR.

## Optional

- **R1.** Check whether 106001 still appears on Hamburg maps and in area lists as a Hamburg area. If
  it does, consider hiding it or labelling it there too. Drawing a rectangle near Quickborn as part
  of Hamburg misleads readers.
- **R2.** For precision, call 106001 "a placeholder shape in the source geodata, outside the city of
  Hamburg". We infer that it is a placeholder; the source does not say so.
- **R3.** #355 item 14 compares against commit 609373dd1. The thesis-suite outputs are identical at
  8215450ee, which §7.8 uses. Citing the same base in both would read more consistently.
- **R4.** Note for data-analyst and comms: the HH H3b "pivot 2023 only" row is not citable on the
  site, in the whitepaper or in outreach.

Once C1–C3 are in, the re-check is limited to those three text changes. The method itself (code
rule, Hamm merge, 106001 exclusion) has domain approval.

First-pass verdict (2026-12-02): FAIL, concerns C1–C3. Superseded by the re-check addendum below.

## Addendum: re-check of C1–C3 and R2 (2026-12-02)

**Scope.** Only the fixes the coordinator listed. I read `git show 14eba9f26 3710b0c86` and
§5 and §7.8 of `E1c-matched-comparison-findings.md`. I also checked that the §7.8 sentence and
the † marker come from `analysis/thesis_matched_panel.py`, so a regeneration keeps them.

- **C1: resolved.** `reference/area-hierarchy.md` now says "at least 99.7 %". This matches the
  warehouse minimum of 99.77 % (Gebiet 37001).
- **C2: resolved.** §7.8 names both rows. It gives the CI bound that moved for each, calls them
  uncorrected non-primary rows outside every confirmatory family, and says they "are not
  findings". The §5 tables mark both verdicts with † (HH H3b "pivot 2023 only", SUPPORTED †; HH H3c
  "with OA-basket change", NOT SIGNIFICANT †). The footnote repeats "not a finding". The sentence
  "They change no primary verdict, flag or statement-rule outcome" is about these two rows and is
  correct as written. The three new stability flags come from other rows and are in the §7.8
  table. This now matches the standard of #355 item 14.
- **C3: resolved, with one wording recommendation (R5).** The dated `/open-data` note follows the
  #381 pattern and links #374. It says plainly why the figures fall: the earlier figures included
  places from outside the city. It frames this as a data correction, not as Schnelsen changing,
  and it gives the figures (2025 about 950 → 492, 2019 about 494 → 294). Those match my warehouse
  check.
- **R2: resolved.** 106001 is now "a placeholder shape in the source geodata, outside the city of
  Hamburg". The name caveat on its page now reads "has no Stadtteil and is labelled by its code
  only", and the Gebiet-list Alert says "(where it has one)". All three are accurate.
- **Other changes.** The Berlin 3.6 validity rounding fix (23b03f67b, d5656cc5c) is deterministic
  only. It touches a context-only row and no #374 content. The geo-DS has checked it. Outside my
  scope; no domain issue.

**R5 (non-blocking).** The note says "No headline or primary result of the Berlin vs Hamburg
comparison changes". The primary *verdicts* do not change, but some primary *estimates* do: HH H1
AUC 0.754 → 0.730, X8 H1 Δ 0.030 → 0.054. A reader who compares numbers could read "result" as the
figure. Suggested wording: "No headline or primary verdict of the Berlin vs Hamburg comparison or
the Hamburg re-check changes; some figures move slightly". This can go into the release, or into a
later text fix.

**R1 and R3** remain optional, as in the first pass. **R4** (do not cite H3b "pivot 2023 only") is
noted by the coordinator for the data-analyst and comms.

The method (code-prefix rule, Hamm merge, exclusion of 106001 and its POIs) and the disclosure now
both pass on domain grounds.

Verdict: PASS
