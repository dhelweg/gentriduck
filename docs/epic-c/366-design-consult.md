# #366 design consult: cuisine-derived fast-food sub-type (geo-DS, pre-implementation, NOT a sign-off)

## Decisions

1. **Scope: option (b).** Add a separate, cuisine-derived `fast_food_subtype` column (in a new
   int model off `stg_osm_poi`, or an added column on the harmonized POI model), consumed only by the
   H1b robustness row. Leave `poi_type = 'Other Fast Food'` untouched in the shared taxonomy.
   Reason: (a) moves OA, offering-advantage, dominance and the tier seed (ADR-0017 D-2/C-2, ADR-0018
   Step 1 tiers all 231 nodes blind to outcome); re-typing nodes means a re-tiering plus a re-run, and
   changes published values. That is a separate, larger ticket. Open it as a follow-up and do not
   bundle it. The 2018 thesis sub-types (crosswalk L43-48) stay unpopulated for now. Say so in the doc.
2. **Coverage drift (tagged 37% to 79%).** Rules:
   - Untagged and unmapped POIs get `fast_food_subtype = 'untagged'` / `'other_tagged'`. They are never
     silently folded into a named sub-type. They remain in the all-fast-food count.
   - The robustness row is computed as the *residual*: fast food minus `doner_kebab`, with `untagged`
     kept in. Report it next to the headline share, not instead of it.
   - Add per-city x snapshot `cuisine_tag_coverage` (tagged / all fast food) as a column on the
     output, and publish it in the table.
   - Restrict the **primary** robustness reading to snapshots with coverage >= 60% (Berlin 2013+;
     choose and pre-register the threshold before looking at H1b results; 2010-2011 shown as
     descriptive-only, flagged). Never interpret a kebab-share trend 2010 to 2015 at face value: 37
     to 268 kebab-tagged POIs is largely tag maturation.
   - Add a seed_poi_tag_drift.csv row (cuisine on amenity=fast_food, since_year ~2010, rationale:
     coverage ramp). Note that file models key migrations, so check the schema fits. If not, put the
     caveat in the methodology doc and cross-reference ADR-0017 C-2.
   - Add a sensitivity bound: re-estimate the row under two extremes (all untagged are kebab; no
     untagged are kebab). Report whether the sign and significance of the H1b coefficient survive both.
     This is the honest response to non-random missingness.
3. **Mapping rule** (lowercase and trim, split on `;`, also `,` if present; first-match by precedence below).
   - `doner_kebab`: `kebab`, `doner`, `doner_kebab`, `döner`, `shawarma`, `gyros`, `gyro`, `kebap`
     (and spelling variants confirmed by a `like` audit of the top-50 raw values).
   - `burger`: `burger`, `hamburger`.
   - `pizza`: `pizza`. (`italian` alone is NOT mapped: it is not fast-food specific.)
   - `asian`: `asian`, `chinese`, `thai`, `vietnamese`, `sushi`, `japanese`, `korean`, `indian`.
   - `fries_sausage`: `sausage`, `currywurst`, `fries`, `chips`, `german` only if co-tagged `sausage`
     (otherwise `german` goes to `other_tagged`).
   - `chicken`, `sandwich`: `other_tagged` (not thesis columns).
   - Multi-value: a POI with any döner/kebab token is `doner_kebab` regardless of other tokens
     (the robustness row removes the maximum plausible set, which is conservative against the
     anti-stigma concern). Otherwise the first token by the precedence burger > pizza > asian >
     fries_sausage. Conflicts are rare; report the count of multi-value POIs per snapshot.
   - **`turkish` and `arab` (domain expert decides, blocking):** the geo recommendation is that
     they do NOT define the sub-type. Cuisine is not a food-format proxy: `turkish` includes
     restaurants and bakeries, and mapping an ethnicity-adjectival tag to a fast-food sub-type
     conflates ethnicity with format. Map `turkish`/`arab` to `doner_kebab` only when co-tagged with
     a format token (`kebab` etc.); otherwise `other_tagged`. A secondary variant "also remove
     turkish/arab-tagged" may be run as a sensitivity only, if the domain expert allows it.
     Domain expert must also confirm the label (`doner_kebab`, a food item) and that no
     public page uses ethnic/migrant-economy wording (the rule carried from #354).
4. **H1b robustness row reports:** (i) headline fast-food share coefficient/AUC, (ii) the same with
   `doner_kebab` removed (untagged kept), (iii) the two extreme bounds from #2, (iv) coverage per
   snapshot, n tagged, n kebab. Verdict language is narrow: "the H1b result does / does not change
   when a food-format (döner/kebab) subset is removed". It must say tag completeness varies by year and
   is not random, that cuisine is a food-type label and not a statement about operators, and that
   the check tests robustness only (descriptive, ADR-0017 D-1; no displacement or causal claim).
   Pre-register rule: the row's pass criterion (e.g., sign unchanged and |change| < pre-set tolerance
   in the coefficient) must be written down before the run.
5. **R4 eligibility: NO, separate spawns.** It adds a new indicator/classification rule, touches
   `analysis/*.py` and a possible seed or `docs/methodology/**`, and carries an anti-stigmatisation
   (ethics) framing, which is an explicit R4 exclusion. Geo and domain run separately. Ask the PM
   for an Opus run on the domain side (the turkish/arab decision, R6).
6. **Acceptance checks for the reviewer.**
   - Reconciliation (dbt singular test): per city x snapshot, sum of all `fast_food_subtype` counts
     equals the count of `poi_type = 'Other Fast Food'` POIs (11,229 Berlin total); zero rows lost or duplicated
     by the multi-value split (one subtype per `osm_id`+snapshot; unique test).
   - `accepted_values` on `fast_food_subtype`; not_null.
   - Invariance: row counts and checksums of `int_poi_features_pivot`, OA, dominance and
     `gentrification_index` are byte-identical before/after (R-C1 values unchanged, matches #390).
   - Mapping lives in a seed (`seed_fast_food_cuisine_map.csv`: cuisine_token, subtype, rationale,
     source), not in SQL literals; every token has a rationale and an R-C2 citation (OSM wiki
     `cuisine` key). A test that no token is mapped twice.
   - Coverage column exists for every city x snapshot; a test that `cuisine_tag_coverage` is in
     [0,1] and matches the independent counts quoted above (37.2% in 2010 and 78.7% in 2026 Berlin).
   - City-agnostic: no Berlin constant, Hamburg builds with the same model (ADR-0005).
   - Analysis script is deterministic, emits the row with coverage, the bounds and the pre-registered
     threshold; no results-driven change of the mapping after seeing H1b output (log the mapping
     commit SHA before the run).
   - Site copy is unchanged until both sign-offs PASS; no ethnic/migrant wording anywhere.

## Domain decisions (pre-implementation)

gentrification-domain-expert, Opus (R6: ethics/anti-stigmatisation trigger, D1). Pre-implementation decision, NOT a sign-off.

- **D1 `turkish`/`arab` (blocking): accept the geo rule.** These map to `doner_kebab` only when co-tagged with a format token; otherwise `other_tagged`. Reason: an origin-adjectival cuisine tag is not a food format. Mapping it to the removal set would make the anti-stigma row run on an ethnic proxy, which is the conflation #354 exists to avoid.
- **D1a sensitivity "also remove turkish/arab-only".** Allowed as an **internal diagnostic only**: analysis log and sign-off files, never in published tables, site copy, the whitepaper or exported CSVs. Internal label: `diag_cuisine_tag_ambiguity_upper` ("upper bound on cuisine-tag ambiguity"), not "Turkish/Arab removed". If it changes the H1b sign or pass result while the primary row passes, escalate to the maintainer before any publication. Do not silently widen the mapping.
- **D2 label.** Keep the column value `doner_kebab` (a food item; continuity with the pre-registered R3 wording). Human-readable label: "döner/kebab-type fast food (spit-roast meat format: döner, dürüm, kebab, shawarma, gyros)". Add `dürüm`/`durum` to the token seed so it matches `KEBAB_TOKENS` in `analysis/thesis_hypothesis_suite.py` L128. The set is defined by format, so `shawarma` and `gyros` stay in.
- **D3 required wording.** Replace the "not testable" note at ~L3309 and the H1b sentence at ~L4472 with this text:
  > "H1b robustness check: fast food without döner/kebab-type outlets. We remove one food format, spit-roast meat (döner, dürüm, kebab, shawarma, gyros), identified from the OpenStreetMap `cuisine` tag, and re-estimate H1b. Cuisine is a food-type label on the outlet; it says nothing about who runs or visits it. Cuisine tagging grew from about 37% of fast-food outlets in 2010 to about 79% in 2026 and is not random, so the primary reading uses only snapshots with at least 60% coverage, and two bounds treat untagged outlets as all or none of this format. The H1b result [does / does not] change when this format is removed. This is a descriptive robustness check, not evidence of displacement or of any cause."
  Row label in output: "Fast Food without döner/kebab-type outlets (robustness, R3)". Use "anti-stigmatisation check" only in internal code/docs, not as the public row label.
- **D4 pass criterion / 60% threshold.** Accepted, with three additions, all pre-registered in the same commit as the mapping SHA:
  (a) Set the numeric tolerance now (geo-DS chooses the value). A pass needs sign unchanged in the primary row **and** in both extreme bounds.
  (b) **Spatial-missingness diagnostic:** report the Spearman ρ between PLR-level cuisine-tag coverage and MSS status for each ≥60% snapshot. OSM mapping intensity is known to track central, gentrifying areas, so a city-wide 60% can hide differential tagging that lines up with the outcome. Report only; it is not a gate.
  (c) A FAIL is worded as "H1b is sensitive to removing one food format". It never attributes the result to operators or residents.
- **D5 consult decisions 1–6: nothing blocked. Amendments:**
  - D5a (dec. 2/4, data minimisation): no PLR/BZR-level map, table or export of `doner_kebab` counts or shares, on the site or in published CSVs. Publish only city × snapshot totals (n tagged, n doner_kebab, coverage). A small-area döner map would serve as an ethnic-business locator, whatever we intend.
  - D5b (dec. 3, consistency): the `asian` bucket groups national cuisines, the same conflation the geo rule avoids for `turkish`. Only `doner_kebab` feeds a published row, so keep the other sub-types internal (not published, not on site) until the follow-up taxonomy ticket (option a) re-examines them with a domain review.
  - D5c (dec. 1, follow-up): the option-(a) taxonomy ticket must carry the D1/D5a rules forward, because it would make the sub-types public.
  - D5d (dec. 6): add a reviewer check that no published artefact contains the strings `turkish`, `arab`, `migrant`, or `ethnic`. Exception: the cuisine-map seed rationale column, which is internal.

## Pre-registration (geo-DS)

Fixed before any implementation or run; the mapping-seed SHA is logged in the same commit (D4).
1. **Statistic.** Today H1b (`run_h1abc`, L1751; `_modified_category_row`, L1889) is the Spearman rho between the area-level OA Fast Food category value (LQ from type counts) and `status` at the panel snapshot (`h1_snapshot`), with a cluster-bootstrap CI (thesis fidelity rho 0.27). The row compares the same rho_full vs rho_noKebab, same units, estimator, controls and bootstrap seed. No AUC.
2. **Pass rule.** Let d = rho_noKebab - rho_full (primary row: untagged kept, `doner_kebab` removed). PASS needs all of: (a) sign(rho) unchanged in the primary row and in both bounds (all untagged = kebab; none = kebab); (b) |d| <= **0.05** in the primary row (about 20% of the thesis rho 0.27; below the typical bootstrap CI half-width, so a shift of 0.05 is not distinguishable from noise); (c) the primary CI still excludes 0 if rho_full's does. Bounds are sign-only, and their d is reported but not gated, since they are extremes by construction. If |rho_full| < 0.05, the row is "uninformative", not PASS. FAIL wording: "H1b is sensitive to removing one food format" (D4c). The tolerance is not changed after the run.
3. **Coverage threshold.** Fixed at 60%, defined as (fast-food POIs with a non-empty `cuisine`) / (all fast-food POIs), per city x snapshot, over the whole city. Berlin: 2015 (63.7%), 2018, 2020, 2022, 2024, 2026 are primary; 2010, 2011, 2013 (59.6%, just below) are descriptive-only. Correction to my earlier "2013+": 2013 fails. Hamburg: the build computes it (2010 32.7%, 2026 73.9%); only snapshots at or above 60% are primary, and if the panel's `h1_snapshot` is below 60% the row is reported "not testable". The row is evaluated at the existing `h1_snapshot` of each panel; the other primary snapshots appear as a stability table.
4. **D4b Spearman.** Unit: PLR (Berlin) / the panel's H1 area unit (Hamburg). Input x = PLR cuisine coverage = tagged fast food / all fast food from the 60% snapshots' POIs; y = the same `status` vector used in H1b (the same variable and sign convention, same area subset `keep`). Only areas with >= 5 fast-food POIs enter (coverage is too noisy below that); n is reported. Plain Spearman (no controls), plus the cluster-bootstrap CI, for each snapshot >= 60%. Report only: no gate, no threshold. Aggregate output only (D5a: no area-level map or export).

## Pre-registration clarification (before re-run, geo-DS)

Requested after review finding F2 (2026-12-04). This clarifies "same units" in §1 of the pre-registration; the tolerance, the sign rule and the 60% threshold are unchanged.

1. The gated d is the matched-set d. "Same units" means the same areas. d = rho_noKebab(S) - rho_full(S), where S is the intersection of the areas valid in both rows (min-base >= 10 on the reduced parent, plus the usual `keep` rules). rho_full is recomputed on S, with the same estimator and seed.
2. The unmatched d (rho_full on the full n against rho_noKebab on its own n) is reported alongside, with both n values, and is not gated. The loss in n (260 to 241 modern, 100 to 96 HH) is shown as a disclosure.
3. The bounds use the same matched set S, so the sign check is not driven by differences in area composition. S is defined from the primary row's validity only, before the bound variants are computed.
4. The tolerance (|d| <= 0.05), the CI condition (c) and the "uninformative" rule (|rho_full| < 0.05) are all evaluated on S. If S drops below 80% of the full n, the row is reported as "not comparable" rather than PASS.

## Maintainer decision on the D1a escalation (2026-12-04)

After fix round 1 the pre-registered H1b robustness row passes for BER modern 2025 (matched-set d = -0.041). The internal D1a diagnostic (`diag_cuisine_tag_ambiguity_upper`) fails (d = -0.092) and logged ESCALATE, as domain D1a requires.

The maintainer decided: **PASS plus a neutral note.** The pre-registered result stands as PASS, and the evaluation rule is not changed after the fact. The public results get one neutral sentence: under a broader cuisine-label definition, the modern Berlin result is sensitive. The domain expert writes that sentence. It must not name origin-type labels, and it must otherwise keep D1a, D3, D5a and D5d. The diagnostic's own values stay internal (log and sign-off files).
