# #398 design consult: restore the 2018 thesis fast-food sub-types in the shared POI taxonomy (pre-implementation, NOT a sign-off)

Scope: option (a) from #366. Populate Kebab, Burger, Asian, Pizza, Fries and Other Fast Food in the
shared `poi_type_h` (`seed_poi_mapping.csv` L102-107, `seed_poi_thesis_taxonomy_crosswalk.csv`
L43-48). Design phase only. No code, seed or model change is made by this file.

## Geo decisions

geo-data-scientist, Opus (R6: a new classification rule in the shared taxonomy that would move
published values). Separate spawn, not R4 (a classification rule that changes published values is an
R4 exclusion).

### Recommendation

**Do not implement (a). Keep option (b) and close #398 as won't-do.** Record the five sub-types as an
intentional, documented divergence from the thesis (decision 7). If the maintainer still wants (a),
the binding conditions are in "Contingent specification" below. That section is not a
pre-registration, and it does not make (a) acceptable without both lenses re-signing.

### Impact sizing (read-only queries on `data/gentriduck.duckdb`, 2026-12-05)

**What would be re-typed.** The source is `int_osm_fast_food_subtype` under the #366 seed (mapping
SHA 2932d7a8c).

| | Berlin | Hamburg |
|---|---|---|
| Fast-food POI-snapshot rows, all years | 32,068 | 12,549 |
| Moved into a named sub-type | 15,626 (48.7%) | 5,912 (47.1%) |
| Stay in Other Fast Food (`other_tagged` + `untagged`) | 16,442 | 6,637 |

**Per snapshot (counts).**

| City, year | Kebab | Burger | Pizza | Asian | Fries | Other (tagged / untagged) | n | cuisine coverage |
|---|---|---|---|---|---|---|---|---|
| BER 2010 | 40 | 13 | 10 | 28 | 4 | 69 / 277 | 441 | 37.2% |
| BER 2015 | 270 | 109 | 116 | 205 | 21 | 362 / 617 | 1,700 | 63.7% |
| BER 2018 | 361 | 164 | 136 | 249 | 23 | 439 / 652 | 2,024 | 67.8% |
| BER 2025 | 561 | 253 | 264 | 312 | 42 | 560 / 532 | 2,524 | 78.9% |
| HH 2010 | 20 | 6 | 2 | 13 | 0 | 29 / 144 | 214 | 32.7% |
| HH 2018 | 97 | 63 | 79 | 111 | 6 | 167 / 304 | 827 | 63.2% |
| HH 2025 | 190 | 100 | 134 | 134 | 9 | 185 / 269 | 1,021 | 73.7% |

**Coverage drift drives the type series.**
- Other Fast Food as a share of all fast food falls from 78.5% to 43.3% in Berlin (2010 to 2025), and from 80.8% to 44.5% in Hamburg.
- Kebab as a share of *all* fast food rises from 9.1% to 22.2% in Berlin.
- Kebab as a share of *tagged* fast food barely moves: 24.4% to 28.2%. Asian goes from 17.1% to 15.7%, burger from 7.9% to 12.7%.

Most of the apparent growth in the type shares is tag maturation, not change on the ground. That is
the mapping-completeness bias that C5 exists to remove (index-definition §2.4; ADR-0017 C-2).

**Thin types at PLR grain** (Berlin hard point-in-polygon; n areas = 448 for lor_pre2021 2018 and
541 for lor_2021 2025).

| Sub-type | Areas with ≥1, 2018 / 2025 | Areas with ≥5, 2018 / 2025 | Max per area, 2025 |
|---|---|---|---|
| Kebab | 189 / 280 | 6 / 16 | 8 |
| Asian | 136 / 178 | 7 / 4 | 9 |
| Burger | 94 / 151 | 1 / 5 | 7 |
| Pizza | 87 / 182 | 0 / 0 | 4 |
| Fries | 21 / 35 | 0 / 0 | 2 |

A type LQ built from 0-2 outlets is driven by single outlets (ADR-0017 D-3). Fries has 42 outlets
city-wide in 2025, and Hamburg has 9. Fries cannot carry an area-level OA in either city.

**Which outputs would move and which stay invariant.** From reading the model lineage:

| Output | Under (a) | Why |
|---|---|---|
| Domain and category OA (incl. the H1b `Gastronomy\|Fast Food` value) | Invariant | Re-typing happens inside one category. Parent-relative LQ (ADR-0017 D1). |
| D3 `dynamism_score` and `gentrification_index` | Invariant | Total-POI share (index-definition §2.4). |
| Improved amenity composite (`int_poi_amenity_weighted_base`) | Invariant | All six fast-food types already carry tier 1 / weight 0.33 (`seed_poi_offering_relevance` L24-29). |
| Dominance (`mart_poi_dominance`) | Invariant | Gastronomy is grouped at category grain. No fast-food type group exists. |
| Type-level faithful OA: `int_poi_offering_advantage`, `mart_poi_offering_advantage`, `mart_poi_oa_methods`, `mart_poi_oa_arealevel`, the Berlin plr2021 backcast | **Moves** | Other Fast Food (currently 17,545 rows) is split. Five new leaves appear. |
| `int_poi_features_pivot` type columns and `fct_poi_development` type rows (11,229 Other Fast Food rows) | **Moves** | Same split. |
| `stg_thesis_2018_result_plr_oa` reconciliation (B5/B6) | Gains 5 comparable columns | The golden carries `t_fastfood_{kebap,burger,asiatisch,pizza,pommesbude}`. |
| `analysis/thesis_matched_panel.py` N2 "without döner/kebab types (conditional on the taxonomy)" | **Would activate unregistered, or trip the `KEBAB_TOKENS` type-label guard** | The row checks the taxonomy for a kebab type. |
| Website bundle | **Publishes area-level kebab counts and LQs** | `web/sources/gentriduck_marts/fct_poi_development.sql` and `mart_poi_offering_advantage.sql` are `select *` at area × type grain. Their parquet ships to the client (`web/build/data/gentriduck_marts/…`) whether or not a page renders it. |

### Decisions

1. **Thesis fidelity cannot be had under the binding ethics rules, so it is not an argument for (a).**
   The thesis rule (`reference/system/25_transform_poi_mapping.sql` L164-178) maps:
   - `turkish` and `arab` straight to Kebap. Domain D1 forbids this.
   - `italian` to Pizza. The #366 consult §3 rejected this.
   - `german` and `regional` to Pommesbude without a format token.

   It also matches exact single values only (`LIKE` without wildcards), so every multi-value tag fell
   to Sonstiges. The thesis typed restaurants by cuisine the same way (L136-163), and those leaves are
   just as empty here (`int_osm_poi_harmonized`: only "Other Restaurant"). A D1-compliant (a) restores
   only half the cuisine-typed nodes, under a different rule. That is not the thesis taxonomy, so it
   does not meet the "thesis semantics" premise of the faithful workstream (ADR-0017 D3). Epic B is a
   directional revival. A documented divergence is the expected outcome (CLAUDE.md "Epic B framing").

2. **No published finding needs (a).**
   - H1b uses the category OA, which is invariant (table above).
   - D3, the index, the improved composite and dominance are invariant.
   - The two analyses that need a döner/kebab split already have one, or can have one, from the
     #366 column at city-aggregate grain: the H1b row (#366, #400) and N2.

   So (a) changes only the type-level OA leaves. No headline result reads those leaves. The whole cost
   buys a leaf-level time series that decision 3 shows is mostly artefact.

3. **Coverage drift makes the type-level series invalid without a correction that does not exist
   yet.**
   - A type LQ divides by the city-wide type share. That share rises with tagging (kebab 9% to 22% of
     all fast food), while the tagged-share rises only from 24% to 28%. Any `prev_oa_*` lag or
     type-level Δ therefore carries a manufactured trend. This is the false-positive lead of
     ADR-0017 C-2.
   - Tagging is also spatially uneven. In Hamburg, PLR-level cuisine coverage correlates with status
     at up to +0.24 (#366 D4b, `366-domain-signoff.md`). Even the cross-sectional type LQ is
     therefore biased by place.
   - C5's share normalisation (index-definition §2.4) cancels city-wide coverage growth of *total*
     POIs. It does not cancel growth of a secondary tag within a category.
   - The only honest corrections are the ones (b) already uses: a ≥60% coverage gate, untagged kept
     separate, and bounds. Those belong in an analysis row, not in a shared taxonomy that every OA
     leaf inherits.

4. **(a) collides with D5a and D5b by construction, through the site data bundle.**
   - Populating "Kebab Fast Food" in `poi_type_h` publishes per-PLR, per-BZR and per-PGR döner/kebab
     counts (`fct_poi_development`) and LQs (`mart_poi_offering_advantage`, `mart_poi_oa_arealevel`
     type rows) in the client parquet on the next deploy. This is the area-level output D5a forbids.
   - The same applies to "Asian Fast Food" (D5b).
   - Avoiding it would need a new export filter on every leaf-grain serving source, plus a test.
     That is new machinery whose only purpose is to hide what (a) creates.
   - **Choices that would make a sub-type publicly visible at area level:** populating any of the
     five leaves in `poi_type_h` without a serving-layer filter. Kebab collides with D5a, Asian with
     D5b. Burger, Pizza and Fries collide with neither rule, but they are thin (decision 3).

5. **No ADR-0018 re-tiering is triggered, and none should be.** OA-B.1 tiered all 231 nodes in
   Step 1, including the then-empty fast-food leaves, at tier 1 / 0.33. The rationale ("incumbent-
   serving, low-cost", Dangschat 1988) is the same for every fast-food leaf. Populating them does not
   require re-doing Step 1 (ADR-0018 D5 asks for a new Step 1 only if a tier changes). Changing any of
   these tiers, for example lowering the kebab tier, would be a re-tiering. It would need a new,
   independently authored `causal_rationale`. It would also be an ethics-adjacent singling-out of one
   food format. I advise against it under either option.

6. **N2 belongs in its own ticket on the #366 column, not as a side effect of (a).** The matched
   panel's N2 "without döner/kebab types" row is currently "not testable". If the PM wants it, open a
   ticket that derives the N2 predictor from `int_osm_fast_food_subtype`, as #400 did for H1b. That
   ticket needs its own pre-registration: tolerance, coverage gate, bounds and matched set. It
   inherits D1, D1a, D3, D5a and D5d. It is not R4-eligible.

7. **Divergence record (required for the won't-do outcome).** This is a text-only, methodology-bearing
   change (crosswalk seed note plus methodology doc). It is R4-eligible as a divergence note. Two
   edits:
   - Fill the `note` column of `seed_poi_thesis_taxonomy_crosswalk.csv` L43-48 with: "Intentionally
     unpopulated: the thesis rule mapped origin-adjectival cuisine tags and exact single values; the
     cuisine-tag coverage ramp (about 37% to 79% in Berlin, 2010-2026) makes type-level shares a
     tagging artefact. The döner/kebab-type split is available only as a city-aggregate robustness
     row (#366, #400). See docs/epic-c/398-design-consult.md."
   - Add one sentence to the index-definition divergence material (or the B divergence log, wherever
     the other unpopulated thesis leaves are recorded): "The thesis fast-food and restaurant cuisine
     sub-types are not reproduced; their OA columns in the 2018 golden have no Gentriduck
     counterpart."

   The restaurant cuisine leaves need the same note, because the same reasons apply.

8. **ADR amendment.** None for the won't-do outcome. ADR-0017 D3 already allows documented
   divergences in Run 1, and ADR-0018 is untouched. If (a) is chosen anyway, the system-architect
   would need to decide two things in an ADR-0017 amendment:
   - (i) whether a D1-constrained cuisine mapping still counts as the "faithful" Run 1, or is a
     labelled divergence inside it;
   - (ii) a standing rule for cuisine-derived leaves in serving exports: which leaves may ship at
     area grain, with a public-safe flag analogous to `seed_oa_dominance_groups.is_public_safe`.

   ADR-0018 would need no amendment, given decision 5.

### Contingent specification (only if the maintainer overrides the recommendation; not a pre-registration)

If (a) goes ahead, every condition below binds, and both lenses re-sign before any implementation.

- **C1 Mapping.** Reuse `seed_fast_food_cuisine_map` unchanged. Pin it by SHA-256, as in the suite.
  Make one source of truth: `int_osm_poi_harmonized` takes `poi_type_h` for Fast Food from
  `int_osm_fast_food_subtype`, with no second copy of the rule.

  | Sub-type | Leaf |
  |---|---|
  | `doner_kebab` | Kebab Fast Food |
  | `burger` | Burger Fast Food |
  | `pizza` | Pizza Fast Food |
  | `asian` | Asian Fast Food |
  | `fries_sausage` | Fries Fast Food |
  | `other_tagged`, `untagged` | Other Fast Food |

  `turkish`/`arab` and `german` stay qualifier-only (D1). `italian` stays unmapped.

- **C2 Untagged.** Untagged and unmapped outlets stay in Other Fast Food and are never imputed. The
  #366 reconciliation test is extended: the six leaves sum to the old Other Fast Food count per
  city × area × snapshot × vintage × weight variant.

- **C3 Coverage drift.**
  - Fast-food type leaves get an OA value only for city × snapshot cells with cuisine coverage
    ≥ 60% (the #366 gate). Below the gate, the five named leaves are null and flagged.
  - No `prev_oa_*`, Δ or lead-lag may use a fast-food type leaf. Time series use the category value
    only.
  - The leaves carry the minimum-base flag on their own type count. Suppress below 5 outlets in the
    area (ADR-0017 D-3), which removes Fries entirely.

- **C4 Tiers.** No change to `offering_tier` or `offering_weight`. A B.2 re-run may fill `data_corr`
  for the new leaves as advisory only (ADR-0018 D1 Step 2).

- **C5 Publication (D5a, D5b, D5d).**
  - No fast-food type leaf in any serving parquet, web source, CSV or map. Serving sources filter to
    Fast Food at category grain.
  - A dbt test asserts that no serving export contains `poi_type_h` in the five named leaves.
  - Asian stays internal pending a domain review (D5b).
  - The D5d string scan covers the new exports.

- **C6 Checks the implementation must report** (before/after, in the build-result file):
  - byte-identical row counts and checksums for domain and category OA, `int_poi_status_dynamism`,
    `gentrification_index`, `int_poi_amenity_weighted_base` and `mart_poi_dominance`;
  - changed rows confined to `poi_category_h = 'Fast Food'` at type level;
  - per city × snapshot counts per leaf (they must match the table above);
  - the golden reconciliation for the five thesis columns at BER 2018, lor_pre2021, reported as
    Spearman per column (directional, B5/B6);
  - matched-panel N2 still "not testable" until its own pre-registration;
  - the `KEBAB_TOKENS` type-label guard updated deliberately and not deleted.

- **C7 ADR-0005.** City-keyed seed and models, with no Berlin constant. Hamburg builds through the same
  path, and the HH coverage gate is computed per HH snapshot.

### Open questions for the domain lens

- **Q1.** Do you agree with won't-do for (a), and with the decision 7 divergence note text (wording and
  whether it names the thesis rule)?

- **Q2.** Pre-existing exposure, found during sizing and outside #398 scope:
  - `mart_area_amenities.dominant_cuisine` ships at PLR, PGR, BZR and Bezirk grain and is rendered
    on the BZR and PGR pages ("most common cuisine").
  - At the latest snapshot its values include `kebab` (58 PLR, 29 BZR, 2 Bezirk), `turkish` (11 PLR)
    and `arab;asian` (1 BZR).
  - This predates D5a and D5d (#252). It is an area-level cuisine label of exactly the kind D5a
    guards against, and it contains D5d strings.

  Should the PM open a separate ticket for a domain review of that mart and those pages? I flag it
  and do not rule on it.

- **Q3.** If (a) is ever done: is the tier-1 "incumbent-serving" rationale acceptable unchanged for a
  populated Kebab leaf? Is Burger, Pizza or Fries ever publishable at area grain, given the thinness?

- **Q4.** Should N2 (decision 6) be pursued on the #366 column, or dropped?

## Sources (R-C2)

- `reference/system/25_transform_poi_mapping.sql` L136-178 (thesis cuisine typing);
  `reference/poi_mapping.csv` L101-106; `reference/goldens/20180909_result_full_plr.csv`
  (`t_fastfood_*` columns).
- ADR-0017 D1, D3, D5 (C-2, D-2, D-3); ADR-0018 D1, D5; ADR-0005.
- `docs/methodology/index-definition.md` §2.4 (C5) and §8.7.
- `docs/epic-c/366-design-consult.md` (decisions 1-6, D1-D5d, pre-registration, D1a decision);
  `366-geo-signoff.md`; `366-domain-signoff.md` (D4b Hamburg coverage-status rho);
  `400-geo-signoff.md`; `400-domain-signoff.md`.
- `transform/seeds/seed_fast_food_cuisine_map.csv`; `seed_poi_offering_relevance.csv` L23-29;
  `seed_oa_dominance_groups.csv`; `int_osm_fast_food_subtype.sql`;
  `int_osm_fast_food_cuisine_coverage.sql`; `int_poi_amenity_weighted_base.sql`.
- OSM wiki, Key:cuisine (https://wiki.openstreetmap.org/wiki/Key:cuisine): optional secondary tag,
  semicolon multi-values.
- Location-quotient instability at small counts: Isard (1960); Miller, Gibson & Wright (1991), as
  cited in ADR-0017 D1.
- OSM completeness bias in POI time series: ADR-0008 Decision 5; `docs/epic-c/C5-geo-signoff.md`.

## Domain decisions

gentrification-domain-expert, Opus (R6: an anti-stigmatisation review of already-published area-level
output, and the public framing of a taxonomy decision). Separate spawn, not R4. Written after reading
the geo section above. This is a design ruling, NOT a sign-off.

### Evidence I checked myself (read-only, 2026-12-05)

- **Model.** `transform/models/marts/mart_area_amenities.sql` (#252), CTEs `cuisine_counts` and
  `dominant_cuisine`.
  - The value is the modal **raw** OSM `cuisine` string among *all* Gastronomy POIs with a tag:
    restaurants, cafés, bars, ice cream and fast food.
  - Multi-value tags are not split. `kebab;turkish`, `arab;kebab;turkish` and `asiatisch;Döner`
    are separate buckets. 1,066 mart rows have a multi-value mode.
  - Ties are broken alphabetically (`order by cuisine_count desc, cuisine asc`), with no tie flag.
  - In Berlin PLR 2026, 253 of 498 areas have a tied mode. 30 of them pass the display floor, so the
    label those 30 areas show depends on alphabetical order.
- **Copy accuracy.** 597 of the 629 kebab-tagged Berlin Gastronomy POIs in 2026 (95%) are Fast Food.
  The page copy says "restaurants/cafes", so a `kebab` mode is really a fast-food-density signal
  labelled as a restaurant cuisine.
- **Web source.** `web/sources/gentriduck_marts/mart_area_amenities.sql` is `select *`.
  - The bundle `web/build/data/gentriduck_marts/mart_area_amenities/` ships every level (including
    Bezirk and district), every snapshot (18 years, 2009-2026) and every value to the browser,
    including values below the display floor.
- **Pages that render it.** Five pages, not two:
  - Berlin `area/[code].md` (PLR), `area/bzr/[code].md` and `area/pgr/[code].md`;
  - Hamburg `area/[code].md` (subarea_l2) and `area/subarea_l1/[code].md`.
  - Each shows "the most common cuisine is X (p% of cuisine-tagged restaurants/cafes)" when n ≥ 8
    and the share is ≥ 0.15.
  - The same pages carry the status/trajectory sections.
- **Values rendered at 2026** (passing the floor):

  | Page | `kebab` | `turkish` | Other |
  |---|---|---|---|
  | BER PLR | 20 | 8 | |
  | BER BZR | 16 | | |
  | BER PGR | 4 | | |
  | HH subarea_l2 | 4 | 2 | 1 `kebab;turkish`, shown as "kebab / turkish" |
  | HH subarea_l1 | 2 | 1 | |

  Geo's figures (58 PLR, 29 BZR) count all values in the bundle, not only those rendered. Both
  exposures are real.
- **D5d string scan of `data/serving/*.parquet`.** Only `mart_area_amenities.dominant_cuisine` hits:
  - `turkish` 440 rows, `arab` 62, `kebab` 1,713, `döner` 20.
  - The other "doner" hits are the street name "Londoner Straße" in `area_name`, a false positive.
  - No other serving parquet has a cuisine column.
- **Release PR #395.** It does not touch this exposure.
  - `git diff origin/main...origin/develop` changes nothing in `mart_area_amenities.sql`, its web
    source, `schema.yml`'s amenities entry or `docs/epic-i`.
  - The only `web/pages` change is `methodology.md` (#337 redraw text), which has no cuisine lines.
  - `origin/main` already renders the block (5 `dominant_cuisine` references in the BZR page alone).
    The exposure is live on the deployed site today and has been since #254.
- **Our own public promise.** `web/pages/methodology-oa-modes.md` L596-613 tells readers that
  cuisine-typed concentration (naming "Turkish, Greek, Asian, Indian, Italian") "is barred from any
  public, displacement-adjacent surface". It calls such figures "a concrete vector for ethnic
  stigmatization" (OA-D0 B.3, OA-D4).

### Q1. Won't-do for (a): agree

I agree with won't-do, for the geo reasons and for three domain reasons:

- **A faithful restoration is impossible.** The thesis rule types outlets by the origin of the cuisine
  (turkish/arab → Kebap). D1 exists because that conflates a food format with an ethnic proxy. A
  D1-compliant (a) is a new rule wearing the thesis labels. That is worse for fidelity than an honest
  gap (Epic B framing; ADR-0017 D3).
- **No theoretical question needs it.** The thesis reads fast food as a tier-1, incumbent-serving
  format on Dangschat's (1988) invasion-succession ladder, at category grain. Splitting fast food by
  sub-type adds no stage of that model. The one question that needs a split, "is the H1b signal
  carried by one food format?", is already answered at city-aggregate grain (#366, #400).
- **The ethical cost is permanent and the benefit small.** Every leaf would be one export away from
  an area-level map of an ethnically read food format (D5a).

Geo's decision 7 text needs two edits (F1, F2). The second edit is R4-eligible only under the
condition stated in F2.

### Q2. `dominant_cuisine` exposure: breach, severity high, remedy is to withdraw the field

**Ruling: it breaches D5a, D5d and the public anti-stigmatisation promise.**

- **D5a, in substance.** D5a was written for the #366 sub-type, but its principle is general: no
  area-level output that can serve as a locator for ethnically read food businesses. The amenities
  block does exactly that.
  - Every area whose mode is `kebab` publishes a count and share of kebab outlets.
  - The page names areas where `turkish` is the most common cuisine.
  - The bundle adds the per-year history.
- **D5d, literally.** `turkish` and `arab` appear in a published artefact: the client bundle, and for
  `turkish` the rendered page.
- **OA-D0 B.3 and the public methodology text.** A modal cuisine with its share is a
  dominance-type figure at nationality-coded grain. It appears on the same area pages as status,
  trajectory and Milieuschutz, which are displacement-adjacent surfaces. That contradicts a promise
  we make to readers in writing. The promise covers Italian, Greek and Asian as well as Turkish, so
  the breach is not confined to `kebab`/`turkish`.
- **Why it matters theoretically.** Labelling a small area by the origin of its most common food
  attaches an ethnic signifier to a place. Next to a status or upgrading reading, it invites the
  "migrant area / declining area" inference. That is the mechanism of territorial stigmatisation
  (Wacquant 2007; for Berlin, Holm 2010 on Kiez discourse and Neukölln/Kreuzberg). It is also a
  ready-made locator for the "commercial gentrification" displacement of migrant-run retail
  (Zukin et al. 2009; Hentschel 2015 on Neukölln). The #254 copy re-check (I20 domain sign-off)
  missed this. That sign-off judged the wording ("dominant" vs "most common") and the area-ranking
  risk, but not the content of the label. I record it as a miss of this lens.

**Severity: high. Not critical, not a takedown.**

- **High because:**
  - it is live and public;
  - it contradicts our own published promise;
  - it is at the finest grain we publish (PLR / statistisches Gebiet), on the pages that also carry
    status;
  - the full history ships to the client.
- **Not critical because:**
  - the facts are already public in OSM;
  - the copy is neutral, with no ranking, no "monoculture" language and a sample floor;
  - nothing on the site joins the label to status in a table or map.

**Remedy: withdraw the cuisine label entirely (F3, F4, F5).** Most of the listed alternatives are
unsafe:

- **Suppress origin-type values only.** Rejected.
  - Almost every cuisine value is origin-coded (italian, greek, vietnamese, german, indian, balkan…).
  - A selective denylist singles out Turkish- and Arab-read food as uniquely sensitive. That is
    itself a stigmatising act.
  - It leaks through the null state, and it is brittle against raw multi-value strings
    (`asiatisch;Döner`).
- **Aggregate to the format level.** Rejected for this field. The only formats a cuisine tag can
  give are the #366 sub-types, and D5a/D5b bar those at area grain.
- **Show it only above a count threshold.** Rejected. A higher n makes the locator more reliable,
  not less.
- **Keep it with framing.** Rejected. Framing cannot cure a breach of a published promise.
- **Accepted:** remove the three `dominant_cuisine*` columns from the mart and the serving bundle, and
  the sentence from the five pages.
- **Optional later (separate ticket, not part of the fix):** a format-level gastronomy line built
  from `poi_category_h`, giving café / restaurant / fast-food counts. That is the public-safe cut
  under OA-D0 B.3. It needs its own I20-style copy check.

**Release handling.**
- **It does not block #395.**
  - #395 does not touch the field (verified above).
  - The exposure is already on `main` and deployed, so holding #395 removes nothing. It would only
    delay unrelated, gated work.
- **It is a P1 fast follow-up:** the next ticket, ahead of #398's divergence note.
  - If it is integrated into `develop` before the maintainer merges #395, it rides on #395. The PM
    updates the PR body; the PR picks up the new `develop` head automatically.
  - Otherwise, open a small dedicated `develop → main` PR rather than waiting for the weekly
    release. Redeploy from `main` straight after the merge.

**Gate.**
- data-engineer + data-engineer-reviewer for the mart (F3a).
- web-engineer + web-engineer-reviewer for the source and pages (F3b, F3c). One passing web build is
  required before integration.
- A domain re-check (R1, IDs F3-F5 only) with `Verdict: PASS`, because this implements a domain
  ethics ruling.
- No geo sign-off is needed: no statistic, weight or spatial method changes. The mart is not on the
  R-C1 list.
- Not R4: it changes published output for an ethics reason.

### Q3. If (a) is ever done (contingent; amends geo C4/C5)

- **Tier-1 rationale: it holds unchanged, on one condition (F6).**
  - Döner is, in Berlin, a mass-market, cross-class, low-price format. "Incumbent-serving,
    low-cost" (Dangschat 1988) is a reading of price point and format.
  - Its `causal_rationale` text must stay format/price-only and must be identical for all six
    leaves. It must never mention operators, clientele or origin.
  - Re-tiering any single leaf, down for Kebab or up for "craft" Burger (Zukin 2008, "authenticity"
    consumption), is not supportable. An OSM `cuisine` tag cannot tell a chain from a gentrifier
    format, and singling out one leaf is itself the stigma risk. Geo decision 5 stands.
- **Area-grain publication: no sub-type, including Burger, Pizza or Fries (F6).**
  - Kebab is barred by D5a and Asian by D5b.
  - Burger, Pizza and Fries are not origin-coded, but publishing them next to the published Fast
    Food category total discloses Kebab + Asian + Other by subtraction. That is the
    complementary-disclosure problem of statistical disclosure control (Hundepool et al. 2012).
  - They are also thin (geo decision 3).
  - Geo C5 ("no fast-food type leaf in any serving export") is therefore the right rule. It is
    necessary, not merely cautious. City × snapshot totals remain the only public grain.

### Q4. N2 "without döner/kebab types": drop it, and do not open a ticket

- **The construct cannot be measured.** N2 is a *change* hypothesis: the gastronomy mix shifting
  toward cafés (Δ log café/fast-food) precedes falling disadvantage. Removing kebab-type outlets
  from a Δ means subtracting a tagged count that grows with tag maturation (24% → 28% of tagged, 9%
  → 22% of all fast food). Tagging also correlates with status (D4b; HH ρ up to +0.24).
  - The row's change score would be biased in the direction of the hypothesis.
  - The all-or-none bounds on a Δ would be uninformative almost by construction.
  - Geo's own C3 forbids any Δ or lead-lag on a fast-food type leaf. Analysis rows must follow the
    same rule.
- **The anti-stigma question is already answered.** It was "is the commercial signal just döner
  outlets?". The cross-sectional H1b row answers that at a ≥ 60% snapshot (#366, #400).
- **Each added public döner row raises the salience of one ethnically read format** on our results
  pages. The marginal information does not justify it.
- **Consequence.** The row stays in the output with a permanent "not estimated" note (F7), so the
  P354 R4 registration is visibly closed rather than silently dropped. Do not open a ticket. The
  `KEBAB_TOKENS` type-label guard stays.

### Domain findings ID list

- **F1** (Q1, low): crosswalk note wording.
- **F2** (Q1, low): methodology divergence sentence and R4 scope.
- **F3** (Q2, **high**): withdraw `dominant_cuisine*` from mart, source and pages.
- **F4** (Q2, high): a permanent guard against reintroduction.
- **F5** (Q2, medium): internal record in the I20 docs and the schema.
- **F6** (Q3, contingent): amend geo C4/C5.
- **F7** (Q4, low): the N2 row note.

#### F1. Crosswalk L43-48 note (replaces geo decision 7, first bullet)

> "Intentionally unpopulated. The 2018 rule typed fast food by cuisine origin and by exact single tag
> values; this project types food by format only, and cuisine tagging rose from about 37% to 79% of
> Berlin fast-food outlets (2010-2026), so type-level shares would mostly reflect tagging. A
> döner/kebab-type split exists only as a city-aggregate robustness row (#366, #400); no fast-food
> sub-type is published at area level. See docs/epic-c/398-design-consult.md."

Same note, with "fast food" replaced by "restaurants", for the empty thesis restaurant-cuisine leaves.
Remove the city-aggregate sentence there.

#### F2. Divergence sentence (replaces geo decision 7, second bullet)

> "The thesis's fast-food and restaurant cuisine sub-types are not reproduced: the original rule
> classified outlets by cuisine origin, which this project does not do, and OpenStreetMap cuisine
> tagging was too incomplete and changed too much over time to support a reliable split. Their
> columns in the 2018 results have no Gentriduck counterpart."

- **R4 scope.** R4-eligible only if the sentence lands in `docs/methodology/index-definition.md` or
  the Epic B divergence log, together with F1 and F7.
- If the PM wants it on the public `web/pages/methodology.md`, it is a new limitations statement on
  the public methodology page (R4 exclusion G1/D3) and needs separate spawns.

#### F3. Withdraw the cuisine label (spec for the data and web engineers)

- **F3a, data-engineer.** In `mart_area_amenities.sql`:
  - delete the `cuisine_counts` and `dominant_cuisine` CTEs, the left join to them, and the output
    columns `dominant_cuisine`, `dominant_cuisine_count` and `dominant_cuisine_share`;
  - also drop `gastro_poi_with_cuisine_count`, which has no remaining consumer (data minimisation);
  - keep `gastro_poi_count`;
  - drop the `cuisine` column from the `poi_levels` projections;
  - in the header comment, replace the "Dominant gastro-type summary" paragraph with:
    "Cuisine labels are not exposed at area level (#398 domain F3; OA-D0 B.3; #366 D5a/D5d)."
  - remove the four column entries from `schema.yml`;
  - make sure `test_mart_area_amenities_bzr_reconciliation` still passes. Adjust it only if it
    references a dropped column.
- **F3b, web-engineer.** Replace `select *` in `web/sources/gentriduck_marts/mart_area_amenities.sql`
  with an explicit column list:
  - `city_code, area_level, area_code, area_vintage, snapshot_year`;
  - the eight `n_*` columns;
  - `gastro_poi_count`.

  This is defence in depth, the same pattern as `mart_poi_dominance.sql`'s `is_public_safe` filter.
- **F3c, web-engineer.** In all five pages:
  - remove `gastro_poi_with_cuisine_count` and both `dominant_cuisine*` expressions from
    `amenities_current`;
  - delete the whole `<p>{#if …dominant_cuisine_share…}…{/if}</p>` block;
  - in each header comment, replace binding condition (5) with "(5) withdrawn by #398 domain F3: no
    cuisine label is shown at area level";
  - keep the "plain inventory, not a recommendation" paragraph and the completeness caveat.

  Do not add any public text explaining the removal. An explanation would have to name the labels,
  which D5d forbids. The OA decoder's existing promise now holds as written.
- **Acceptance:**
  - `grep -ri cuisine web/pages/berlin/area web/pages/hamburg/area` returns comments only;
  - the built `web/build/data/gentriduck_marts/mart_area_amenities/*.schema.json` has no column
    containing `cuisine`;
  - the F4 test passes;
  - the web build passes.

#### F4. Reintroduction guard (data-engineer, same ticket)

- Add a singular dbt test, `test_no_area_level_cuisine_labels.sql`, over every model exported to
  `data/serving/`. Use the export list the `export-serving` step uses; do not hand-copy it.
  - It fails if any column name matches `cuisine|kebab|doner|döner`.
  - It fails if any VARCHAR value, lower-cased, matches `\b(turkish|arab\w*|kebab|d[öo]ner|migrant|ethnic)\b`.
  - Word boundaries keep "Londoner Straße" from hitting. Checked on today's `data/serving`: the pattern hits only `mart_area_amenities.dominant_cuisine` (2,168 rows), so the test passes once F3 lands.
  - City × snapshot aggregate outputs that D5a explicitly allows are not serving parquets today. If
    one ever becomes one, it needs an allowlist entry with a sign-off reference.
- Add the same pattern to the de-review and we-review D5d check, as a standing item.

#### F5. Internal record (data-engineer, same commit as F3)

Add this paragraph to the end of `docs/epic-i/I20-poi-curation-rules.md` §2:

> "Withdrawn 2026-12 (#398 domain F3): the most-common-cuisine line is no longer shown. Most OSM
> cuisine values name a national or regional origin, so an area-level modal cuisine is a
> cuisine-typed concentration figure, which OA-D0 B.3 bars from public, displacement-adjacent
> pages. Any future gastronomy summary uses format categories (café / restaurant / fast food) only
> and needs a domain copy check."

Add a one-line pointer to this file in `docs/epic-i/I20-domain-signoff.md`, under "Recommendation".
Do not rewrite the historic verdict.

#### F6. Contingent amendment to geo C4/C5 (binds only if (a) is ever reopened)

- Add to C4: "The `causal_rationale` for all six fast-food leaves is one identical, format/price-only
  text; it names no operator, clientele or origin."
- Add to C5: "No subset of fast-food leaves is published at area grain, because the published
  category total would disclose the withheld leaves by subtraction; city × snapshot totals are the
  only public grain."

#### F7. N2 row note (`analysis/thesis_matched_panel.py`, `_kebab_note`)

- Replace the returned string with:

  > "not estimated (closed, #398): N2 is a change hypothesis, and removing one food format from a
  > change score would mostly track the growth of OpenStreetMap cuisine tagging rather than
  > change on the ground. The format check is done cross-sectionally in the H1b row instead."

- Keep the row label.
- The test that the row stays non-estimated, and the `KEBAB_TOKENS` guard, remain.
- This is text-only, so it can ride with F1/F2 under R4.

### Domain sources (R-C2)

- Dangschat (1988), "Gentrification: der Wandel innerstädtischer Nachbarschaften", KZfSS Sonderheft
  29: invasion-succession; the incumbent-serving reading of low-cost formats.
- Holm (2010), *Wir bleiben alle! Gentrifizierung – städtische Konflikte um Aufwertung und
  Verdrängung*: Berlin Kiez discourse and the stigmatisation of migrant neighbourhoods.
- Wacquant (2007), "Territorial stigmatization in the age of advanced marginality", *Thesis
  Eleven* 91: place-labelling as a stigma mechanism.
- Zukin (2008), "Consuming authenticity", *Cultural Studies* 22(5); Zukin, Trujillo, Frase, Jackson,
  Recuber & Walker (2009), "New retail capital and neighborhood change", *City & Community* 8(1):
  commercial gentrification and the displacement of incumbent, migrant-run retail.
- Hentschel (2015), "Postcolonializing Berlin and the fabrication of the urban", *IJURR* 39(1):
  Neukölln, ethnicised retail and the upgrading narrative.
- Hundepool et al. (2012), *Statistical Disclosure Control*, Wiley, tabular-data chapters: complementary
  suppression and disclosure by differencing.
- Lees, Slater & Wyly (2008), *Gentrification*, Routledge: the ethics of mapping gentrification.
- Internal sources:
  - `web/pages/methodology-oa-modes.md` L596-613;
  - `docs/methodology/OA-D0-domain-signoff.md` B.3 and `OA-D4-domain-signoff.md`;
  - `docs/epic-c/366-design-consult.md` D1, D1a, D4b, D5a-D5d;
  - `docs/epic-i/I20-domain-signoff.md`;
  - `transform/models/marts/mart_area_amenities.sql`;
  - `analysis/thesis_matched_panel.py` (`_kebab_note`, N2 row).

```json
{
  "verdict": "concerns",
  "scope": "design ruling, not a sign-off",
  "domain_rationale": "Won't-do for (a) is endorsed: a D1-compliant restoration is not the thesis taxonomy, no theoretical question needs it, and every leaf is one export away from an area-level map of an ethnically read food format. Separately, the live mart_area_amenities.dominant_cuisine field breaches D5a in substance, D5d literally, and the site's own public OA-D0 B.3 promise. It renders kebab and turkish at PLR, BZR, PGR and HH Gebiet/Stadtteil grain on the pages that carry status.",
  "theory_risks": [
    "Area-level origin-coded cuisine labels next to status readings enable territorial stigmatisation and an ethnic-business locator.",
    "Publishing any subset of fast-food leaves discloses the withheld leaves by subtraction.",
    "A döner-removed change score would track tag maturation rather than change on the ground."
  ],
  "recommendations": ["F1", "F2", "F3", "F4", "F5", "F6", "F7"]
}
```
