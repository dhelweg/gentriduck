# #337 step 2: domain sign-off on node-to-way migration and the C5 decision

- **Reviewer:** gentrification-domain-expert (methodology gate R-C1, domain half; pairs with
  `docs/epic-c/337-geo-signoff.md`).
- **Session:** separate spawn, **not R4**. Opus under R6, because the decision changes a public
  limitations statement on the methodology page (ADR-0027 G1/D3).
- **Date:** 2026-12-04.
- **Branch / reviewed at:** `feat/337-node-way-migration` @ `18c95016a`.
- **Reviewed:** `docs/epic-c/337-node-way-migration-evidence.md` (pre-registration §§1-3, results §4);
  `docs/epic-c/337-geo-signoff.md`; `docs/methodology/index-definition.md` §0.4, §1.6, §2.4, §8, §9;
  `web/pages/methodology.md` §6 ("Only points are counted" bullet) and the §1 description of the
  `amenity-active` split; the `int_poi_status_dynamism.sql` header; `reference/poi_mapping.csv`;
  `docs/methodology/2026-10-evidence-integrity-domain-signoff.md` (pandemic-window caveat on H3).
- **Independent checks (read-only):** on `data/raw/osm/migration/removals_matched.parquet` I computed
  the category mix of the primary-rule matches (§2 below). On `data/raw/hamburg/geo/stadtteil.parquet`
  I confirmed that Stadtteil `02101` is Hamburg-Altstadt. I did not open the warehouse. I made no web
  fetches.

## Verdict

**Verdict: PASS**

I endorse option (d). The PASS binds the **final texts in §4**, which replace the geo proposals for
§2.4, §8.7 and the public bullet. Findings F1-F7 are already applied in those texts, so step 3 applies
§4 verbatim. My edits change wording and framing and correct one overstated statistical sentence (F3).
They do not change the decision, any number geo reported, or the method. F3 restates geo's own §2
figures. **Recommendation:** the geo-DS confirms F3 and F6 in an R1 re-check that sees only those IDs.
That check is a courtesy, not a new gate. If geo disagrees, escalate to the maintainer.

## 1. Theory fidelity: does a node-only D3 still measure "commercial dynamism"?

**Yes, as faithfully as it ever did. Narrowing D3 to commerce is the wrong response here.**

- **What D3 is in the thesis.** D3 is not a pure commerce measure. The 2018 thesis counts every mapped
  POI across 13 domains (`reference/poi_mapping.csv`), including mobility, public space, public
  service, religion and sport. `status_score` and `dynamism_score` are built on that total
  (`int_poi_status_dynamism.sql`; thesis `71_oa.sql`).
- **How it relates to the theory.** Dangschat's commercial invasion-succession cycle is about
  turnover of the *Gewerbe* landscape toward the tastes of incoming households (Dangschat 1988; for
  retail, Zukin et al. 2009 and Hubbard 2017). Read against that cycle, total-POI share dynamism was
  always a **broad amenity-landscape proxy**, and a noisy one. It measures *net relative density*, not
  *succession*, i.e. the replacement of incumbent by new types. That is a known, pre-existing
  construct limit (index-definition §9 still reads D3 as "commercial succession"), and #337 does not
  change it.
- **Where the redraw bias falls.** I recomputed the mix of matched migrations:
  - Berlin: 60.5% are car parks ("Mobility/Individual"), education or recreation; 17.8% are core
    commerce (Retail, Gastronomy, Services).
  - Hamburg: 52.7% are car parks, education or recreation; 24.2% are core commerce.
  - The bias therefore falls mainly on the part of D3 that matters **least** for the commercial
    cycle. For the theory-bearing signal, that argues for keeping the total-POI construct and
    disclosing the bias, not for re-engineering it.
- **Why narrowing to commerce would make it worse.** A commerce-only D3 is a better fit to the theory
  on paper. In practice it would raise the exposure:
  - Hamburg core commerce is 18.1% migrated.
  - In the 2021 bulk redraw the core-commerce ranking agreement falls to ρ = 0.51 (geo §2).
  - Narrowing would also be a new indicator (pre-registration, both gates, loss of thesis and golden
    comparability), so it falls outside #337.
  - I agree with geo that (c) reopens **only if** a commerce-only headline measure is ever proposed.
    I add that such a proposal should also face the succession-vs-density construct question above.
- **What is still exposed.** The theory-closest rows are the **domain-level core-commerce rows**
  (H1b, OA, offering relevance), and they carry the largest bias. B2/§8.7 must name them explicitly
  and not only "domain-level rows" in general (F5).
- **A domain risk that geo's lens does not name: period confounding.** The Hamburg bulk redraw
  (November 2021) made Hamburg's core-commerce node total *fall* in a pandemic year. That is exactly
  the period in which a reader, or an analyst, expects retail closures. My earlier sign-off already
  flagged the 2021-2025 panel as pandemic-confounded
  (`2026-10-evidence-integrity-domain-signoff.md`, C3b). A mapping artefact that looks like a
  pandemic closure wave is the most misreadable form of this bias. The §2.4 text must say this (F2),
  and the Hamburg 2021-2023 windows get priority in B2 (F5).

**Position on (d): agree.** Keep the node-only total-POI D3 primary, add no C5 term, extract no ways,
and make the migration-corrected variant a required robustness check.

## 2. The §2.4 and §8.7 texts

- **"A falling node count is never evidence of business closure."** This is logically wrong in the
  other direction. Real closures *do* produce falling counts. Between 80% and 86% of removals have no
  matching redraw, and closures are among them. Many POIs are not businesses at all (benches, bus
  stops, schools). The defensible claim is **insufficiency**: a fall is not, *on its own*, evidence of
  closure or of commercial displacement, because the data cannot separate closures from redraws, tag
  changes and clean-up. "Never" also invites a rebuttal that would discredit the whole caveat. (F1)
- **The bulk-redraw example.** The current wording ("a shopping centre in Hamburg-Altstadt, 2021")
  gives a place and a year with no account of the mechanism. A reader can take it as "the Altstadt
  shopping centre declined in 2021". Naming Hamburg-Altstadt is acceptable in the governed document:
  it is the central business district, not a residential area that territorial stigma could attach to
  (Wacquant 2007). But the text must say that **one mapping edit** caused the change, that the fall
  carries **no information about the shops**, and that it coincides with the pandemic. (F2)
- **"roughly uniformly across districts and MSS status classes."** This overstates the case. Geo's
  own §2 reports Spearman between the relative correction and MSS Status of -0.10 to -0.16 over
  2016-2021, and a 2016 median correction of 7.5% in status class 1 (high) against 3.4% in class 4.
  That is a weak but **status-correlated** measurement error that fades by 2026 (ρ = -0.04). For a
  lead-lag that tests status against amenity, a status-correlated artefact is exactly the kind a
  reviewer will ask about. It must be stated, not smoothed over. The direction is that node-only
  slightly *understates* D3 share in high-status areas. It carries no social reading. (F3)
- **The inner-vs-outer contrast.** In the governed document the contrast must be framed as a
  property of the **mapped-object mix**: outer districts have more car parks, schools and
  playgrounds, which are the objects that get redrawn. It is not mapping quality, and not
  neighbourhood change. Relative to the node count the correction is equal (4.8% vs 4.9%). No
  district is "less mapped" and none is "declining". OSM coverage is known to be socially patterned
  (Haklay 2010), so any "less mapped" phrasing would carry a deprivation connotation. I keep district
  names out of §2.4. They stay in the geo sign-off as evidence. (F4)
- **§8.7.** The geo text is sound. It needs four additions:
  - name the core-commerce rows and the Hamburg 2021-2023 windows (F5);
  - state that the correction is an upper bound, because it assumes the way persists (geo §2, step 3);
  - define "verdict change" using the existing verdict labels;
  - carry F5's interim rule (see F6).
  - The `amenity-active`/`amenity-quiet` split (§1.6) is described on the public page but not yet
    implemented. When it is implemented, it falls under the same check, because 2-7% of areas change
    side of the median. (F5)

## 3. Anti-stigmatisation and the public bullet (B3)

- **Geo's F4 text is good.** It drops the false inner-city claim, names no area and makes no inner-
  vs-outer contrast. I keep that: the public page should **not** introduce the outer-district finding
  at all. On a public page "outer districts lose more points" is too easily misread as "outer
  districts are declining" or "outer districts are badly mapped", and neither follows.
- **Three corrections:**
  - **(a) "Most are car parks, schools and playgrounds, not shops."** "Not shops" is false: about one
    in five matched redraws is a shop, restaurant or service. The replacement keeps the
    majority claim, which is supported (52.7% in Hamburg, 60.5% in Berlin), and drops the negation. (F6)
  - **(b) "We report a check that adds the redrawn places back".** That check does not exist yet. It
    is B2, a follow-up. A public page must not claim a robustness check that has not been run. (F6)
  - **(c) Uniformity.** "spread fairly evenly across the city" becomes the measured statement "similar
    in inner and outer districts relative to the number of mapped points". (F3/F6)
- **Status classes.** The public page does not mention MSS status classes, and it should not mention
  the weak status correlation either. That belongs in the governed document. On the page it would
  invite exactly the social reading we are trying to prevent.

**Does B3 belong in this ticket? Yes: step 3, the same change set as B1.**
- The live public statement is now known to be contradicted by our own evidence ("likelier in
  well-mapped inner-city areas").
- Its pointer ("Measuring how much of this happens is tracked in #337") goes stale when #337 closes.
- Leaving a known-false limitations statement live until a follow-up is worse than the cost of the
  web build that step 3 then needs (web-build-before-integrate rule).
- B3 needs no new data. B2 does, so B2 stays a follow-up.

## 4. Final texts approved by the domain lens

### 4.1 index-definition.md §2.4: replace the paragraph "**Measurement scope (2026-10-27).** … conditions 1-2)."

> **Measurement scope (2026-10-27; node-to-way decision 2026-12, #337).** D3 counts **POIs mapped as
> OSM nodes** at each snapshot date, as the 2018 thesis did (OSM2Hive node import,
> `reference/system/10_staging_osm.sql`). Deleted nodes are removed from every later snapshot (they
> were wrongly kept until `13fb28ef`; `docs/epic-c/OSM-extractor-fixes-2026-10-evidence.md`). A POI
> redrawn from a node to a closed way (a building or area outline) therefore reads as a removal. #337
> measured this from the full way history (`docs/epic-c/337-node-way-migration-evidence.md`,
> pre-registered):
> - 14.3% of Berlin and 19.8% of Hamburg POI-node removals are such redraws (placebo 0.5%). For core
>   commerce (Retail, Gastronomy, Services) the figures are 8.1% and 18.1%.
> - More than half of the redraws are area-like, non-commercial objects: car parks, schools,
>   playgrounds and other recreation sites. This is the part of D3 least relevant to the commercial
>   invasion-succession cycle (§0.4).
> - Cumulatively the redraws equal about 5-6% of the node count (2026: Berlin 4.8%, Hamburg 6.1%).
>   Relative to the node count the correction is similar in inner and outer districts (Berlin 4.8% vs
>   4.9%). Outer districts have a higher redraw share *of removals* because they hold more car parks,
>   schools and playgrounds. This reflects the mix of mapped objects, not mapping quality and not
>   neighbourhood change.
> - The correction is weakly higher in high-status areas (Spearman with the MSS Status class
>   -0.10 to -0.16 in 2016-2021, fading to -0.04 by 2026). Node-only D3 therefore slightly understates
>   the POI share of high-status areas in the earlier years. This is a measurement property and carries
>   no social reading.
>
> Adding the redraws back changes the yearly `dynamism_score` ranking only slightly (Spearman with the
> observed ranking ≥ 0.95; 2-7% of areas change side of the median). **Decision (geo-DS and domain
> sign-offs `docs/epic-c/337-geo-signoff.md`, `docs/epic-c/337-domain-signoff.md`): C5 gets no
> area-level migration term and ways are not extracted.** The node-only total-POI construct stays
> primary. The migration-corrected variant is a required robustness check (§8.7), for two reasons.
> First, core-commerce rows carry the larger exposure. Second, a single bulk redraw can shift one
> area-year strongly. In November 2021 one mapping edit redrew 97 POI nodes, mostly shops, in a Hamburg-Altstadt
> shopping centre as outlines, and Hamburg's core-commerce node total fell in that year. That fall is a
> mapping event and says nothing about the shops. It coincides with the pandemic, when a fall in
> commerce would otherwise look like a closure wave. A fall in an area's node count is therefore not,
> on its own, evidence of business closure or commercial displacement. About 80-86% of removals have
> no matching redraw, and the data cannot separate real closures from tag changes, clean-up and later
> redraws.

### 4.2 index-definition.md: new §8.7, inserted after §8.6

> ### 8.7 Node-to-way migration robustness (#337)
> Re-run the following on migration-corrected counts:
> - the H3a/H3b cross-lagged rows (E1 Berlin, E5 Hamburg);
> - every published domain-level D3 row, explicitly including the core-commerce rows (H1b, OA,
>   offering relevance);
> - when it is implemented, the §1.6 `amenity-active`/`amenity-quiet` split.
>
> The corrected count is the observed nodes plus the cumulative node removals matched to a
> same-type closed-way gain within 90 days and 50 m (`docs/epic-c/337-node-way-migration-evidence.md`).
> It assumes the way persists, so it is an upper bound on the correction. Report both results side by
> side. Check the Hamburg 2021-2023 windows first, because they contain the largest bulk redraw.
>
> A row whose verdict label changes (for example *supported* → *borderline*) is labelled
> *migration-sensitive* and is not reported as a finding. Until this check has run, no H3a/H3b or
> domain-level row whose bootstrap interval ends within 0.02 of zero may be promoted from
> "borderline" in public copy. This is a robustness check, not a correction; the primary D3 stays
> node-only (§2.4). City-agnostic: it reads a per-(city, area, year) artefact (ADR-0005).

### 4.3 web/pages/methodology.md §6: replace the "Only points are counted" bullet (B3)

> - **Only points are counted.** Only places mapped as points are counted, as in the 2018 thesis. When
>   a mapper redraws a place as a building or area outline, it drops out of the count. We measured this
>   in the full OpenStreetMap history: about one in seven removed points in Berlin and one in five in
>   Hamburg is such a redraw. More than half of these are car parks, schools and playgrounds; shops,
>   restaurants and services are a smaller part. Relative to the number of mapped points, the effect
>   is similar in inner and outer districts, and it changes the area rankings only slightly. A single
>   large redraw, such as a whole shopping centre redrawn in one edit, can still move one area in one
>   year. We are adding a check that reruns our lead-lag results with the redrawn places added back
>   and flags any result that depends on them
>   ([#337](https://github.com/dhelweg/gentriduck/issues/337)). A fall in an area's count is not, on
>   its own, evidence that businesses closed. Nothing on this site treats a disappearing point of
>   interest as a closure or as commercial displacement.

When B2 lands, change "We are adding a check that reruns" to "We rerun" and link the follow-up issue.
That edit is wording only and R4-eligible.

## 5. Position on B1-B3 and F5

- **B1:** agree, with the §4.1 and §4.2 texts in place of geo §5.1 and §5.2.
- **B2:** agree. Two additions:
  - name the core-commerce rows and prioritise the Hamburg 2021-2023 windows (F5);
  - B2 must land before the next E1/E5 regeneration is integrated, **and** before any public copy
    describes Hamburg commercial change across 2021-2022.
- **B3:** agree. It belongs in **this ticket** (step 3, with B1), using the §4.3 text.
- **F5 (geo):** agree, extended to domain-level rows (included in §4.2).

## 6. Findings

All findings are already applied in §4. Step 3 uses §4 verbatim.

- **F1 (§2.4; "never evidence of business closure" overclaims).** Replace the sentence with: *"A fall
  in an area's node count is therefore not, on its own, evidence of business closure or commercial
  displacement. About 80-86% of removals have no matching redraw, and the data cannot separate real
  closures from tag changes, clean-up and later redraws."*
- **F2 (§2.4; the bulk-redraw example names a place and year without the mechanism and ignores the
  pandemic coincidence).** Replace "(e.g. a shopping centre in Hamburg-Altstadt, 2021) can shift one
  area-year strongly" with the §4.1 sentences beginning *"In November 2021 one mapping edit redrew
  97 POI nodes, mostly shops …"* and ending *"… would otherwise look like a closure wave."*
- **F3 (§2.4 and public bullet; "roughly uniformly across … MSS status classes" overstates).** Replace
  it with the §4.1 bullet *"The correction is weakly higher in high-status areas (Spearman … -0.10 to
  -0.16 in 2016-2021, fading to -0.04 by 2026) … carries no social reading."* On the public page,
  replace "spread fairly evenly across the city" with *"Relative to the number of mapped points, the
  effect is similar in inner and outer districts"*. *(Geo R1 confirmation requested.)*
- **F4 (§2.4; the inner-vs-outer contrast needs an anti-stigma frame).** Add the §4.1 bullet sentences
  *"Outer districts have a higher redraw share of removals because they hold more car parks, schools
  and playgrounds. This reflects the mix of mapped objects, not mapping quality and not neighbourhood
  change."* No district names in §2.4 or on the public page.
- **F5 (§8.7 and B2 scope).** Name the core-commerce domain-level rows (H1b, OA, offering relevance),
  prioritise the Hamburg 2021-2023 windows, state the upper-bound nature of the correction, define a
  verdict change by label, and cover the §1.6 amenity split once it is implemented. Text: §4.2.
- **F6 (public B3 bullet; two factual overstatements).** "not shops" becomes *"More than half of these
  are car parks, schools and playgrounds; shops, restaurants and services are a smaller part."*
  "We report a check that adds the redrawn places back" becomes *"We are adding a check that reruns
  our lead-lag results with the redrawn places added back and flags any result that depends on
  them"*. Text: §4.3. *(Geo R1 confirmation requested on the 52.7%/60.5% "more than half" figure, from
  `removals_matched.parquet`, primary rule `m_w90_r50`.)*
- **F7 (index-definition §9; non-blocking, follow-up).** §9 reads D3 movement as "the *commercial*
  succession". Total-POI net share change is a density proxy, not a measure of succession (type
  replacement). Recommend a one-line construct caveat in §9 in a later R4-eligible wording change:
  *"D3 measures relative change in total mapped amenity density; it is a proxy for, not a measurement
  of, commercial succession."* This finding does not block this PASS and is outside the #337 diff.

## Findings ID list

F1, F2, F3, F4, F5, F6 (applied in §4; F3 and F6 requested for a geo R1 confirmation), F7
(non-blocking follow-up). Positions: (d) agree; B1 agree with the §4 texts; B2 agree with the F5
scope; B3 agree, in this ticket; geo F5 agree, extended.

## Sources (R-C2)

- Helweg (2018), thesis: H3a/H3b, Tabelle 6-16; node-only POI extraction
  `reference/system/10_staging_osm.sql`, `20_transform_osm_poi.sql`; status/dynamism `71_oa.sql`;
  POI domain list `reference/poi_mapping.csv`.
- Dangschat, J. S. (1988). Gentrification: Der Wandel innerstädtischer Nachbarschaften. In
  J. Friedrichs (Ed.), *Soziologische Stadtforschung* (KZfSS Sonderheft 29). Dangschat (2000)
  as cited in index-definition §0.4.
- Zukin, S., Trujillo, V., Frase, P., Jackson, D., Recuber, T., & Walker, A. (2009). New retail
  capital and neighborhood change: boutiques and gentrification in New York City. *City & Community*
  8(1), 47-64.
- Hubbard, P. (2017). *The Battle for the High Street: Retail Gentrification, Class and
  Disgust.* Palgrave Macmillan.
- Lees, L., Slater, T., & Wyly, E. (2008). *Gentrification.* Routledge (commercial gentrification and
  the limits of indicator-based inference).
- Holm, A. (2010). *Wir bleiben alle! Gentrifizierung – städtische Konflikte um Aufwertung und
  Verdrängung.* Unrast (Berlin MSS frame; displacement framing).
- Wacquant, L. (2007). Territorial stigmatization in the age of advanced marginality. *Thesis Eleven*
  91(1), 66-77.
- Haklay, M. (2010). How good is volunteered geographical information? A comparative study of
  OpenStreetMap and Ordnance Survey datasets. *Environment and Planning B* 37(4), 682-703 (socially
  patterned OSM coverage).
- Döring, C., & Ulbricht, K. (2016). Gentrification-Hotspots und Verdrängungsprozesse in Berlin
  (D4 vulnerability frame, unaffected by this decision).
- Project: `docs/epic-c/337-geo-signoff.md`; `docs/epic-c/337-node-way-migration-evidence.md`;
  `docs/methodology/2026-10-evidence-integrity-domain-signoff.md` (C3b pandemic window);
  ADR-0005, ADR-0008 Decision 5; ADR-0027 R1/R5/R6, G1/D3.
