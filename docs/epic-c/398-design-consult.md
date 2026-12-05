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

