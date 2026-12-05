# #401: geo-DS sign-off on the migration-corrected robustness rerun (index-definition §8.7)

Signer: geo-data-scientist (spatial/statistical lens). This is a separate session, **not R4**.
Opus under R6, for a statistical subtlety: how verdict labels are operationalised for a robustness
check, and a primary row that flips. The domain lens signs separately (`docs/epic-c/401-domain-signoff.md`).

Reviewed at `34294c86a` (branch `feat/401-migration-robustness`, on develop `8b0947ecb`):
- `docs/epic-c/401-migration-robustness.md`
- `analysis/migration_robustness.py`
- the `artefact` stage of `ingestion/berlin/osm/measure_node_way_migration.py`
- the gitignored outputs in `data/analysis/migration/{observed,corrected}/`
- `data/raw/osm/migration/migrated_poi_rows.parquet`

Both warehouses (`data/gentriduck.duckdb` and the corrected copy) were opened **read-only**. Nothing
was rebuilt or re-run. Every number below comes from the existing CSV/JSON outputs or from read-only
queries.

## Verdict

**Verdict: PASS**

The rerun is a faithful operationalisation of §8.7, and its numbers are correct. The PASS is subject
to binding condition **C1**, which must land on this branch before it is integrated. C1 is a set of
record fixes to the generated doc, with the replacement texts given below (F1, F3, F4, F5).
- If the fix applies those texts as written, no re-check is needed. The PM verifies them against
  this file.
- Any departure from those texts needs an R1 re-check that sees only the finding IDs.

C2 and C3 are follow-ups and do not block this integration.

## 1. Is the implementation a faithful operationalisation of §8.7?

**Yes.** Checks I ran (read-only):

- **The observed column is the published state.** The observed suite run (216 rows) and the
  observed matched-panel run (492 rows) match the committed
  `docs/epic-e/thesis-hypothesis-suite-results.csv` and `matched-comparison-results.csv` row for row.
  There are 0 verdict differences, and the maximum |Δ estimate| is 0.0. The E1 observed rows match
  `E1-regression-findings.md`; for example, H3a (OA) 2013-2019 is −0.066 [−0.135, 0.014], n = 851.
  So any difference between the two columns comes from the appended rows alone.
- **Appending synthetic rows is the right mechanism.** It differs from the letter of #337 B2.2
  ("an opt-in variant in `e1_regressions.py` and `e5_hamburg_lead_lag.py`"). I accept it as
  satisfying B2.2 in substance, and it is the stronger design:
  - Every consumer recomputes from corrected counts through the **same, unchanged** SQL. That covers
    the C5 share denominators, the OA kernels (`berlin_poi_kernel_weighted_counts` keys on
    `(snapshot_year, osm_id)`; the synthetic ids are unique), the PLR-2021 back-cast (it re-assigns
    by lon/lat, so the synthetic rows are picked up), the lead-lag and the panels.
  - A per-script variant would have re-implemented the count path once per consumer, and every copy
    is a chance for the paths to drift apart.
  - The default scripts are byte-identical.
- **Grain.**
  - Berlin rows use PLR pre-2021 for snapshot years ≤ 2020 and PLR 2021 from 2021. This is exactly
    the vintage cutoff in `int_osm_poi_plr.sql` (lines 16-18), including the smallest-area-code tie
    rule. The crosswalk remap then happens inside the unchanged `int_poi_share_base_2021`.
  - Hamburg uses statistisches Gebiet (`subarea_l2`), as #337 F1 requires.
  - The `apply_crosswalk` helper only feeds the index-grain parquet. The corrected run does not use
    it.
- **Counts reconcile with #337.**
  - Berlin: 7,192 distinct matched removals were appended. The #337 sign-off gives 7,211 at
    Jan-1 2026 before polygon assignment.
  - Hamburg: 4,074 against 4,077.
  - The differences are the removals that fall outside every polygon.
- **The Jan-1 rule.** A removal enters snapshot y iff its timestamp is before Jan-1 of y.
  - This is the same convention under which the deleted node is absent from snapshot y
    (`ingest_osm_history`, `int_poi_status_dynamism`), so the corrected count is "observed plus the
    redrawn places that the observed snapshot lost". That is §8.7's definition.
  - The way gain may come up to 90 days after Jan-1. Counting the place from the node removal is
    correct for the construct: the place did not close. It also errs upward, which fits the
    upper-bound framing.
- **Upper-bound framing.** Correct for the **count**: the correction assumes that every matched way
  persists and that the node is never restored. Two limits of the check follow; they are
  interpretation risks, not defects:
  - A verdict label is not monotone in the size of the correction. A row that is stable at both
    endpoints (0 and the upper bound) is very likely, though not provably, stable in between.
  - A flip says the label depends on where in [0, upper bound] the truth lies. It does not say which
    end is right.
- **Bypassing `seed_poi_tag_drift` and the subtype join.** Acceptable; see Q4 and Q6 below.
  - Every migrated (domain, category, type) combination exists in the observed vocabulary: 0 of 99
    Berlin and 0 of 103 Hamburg combinations are new.
  - The drift remap touches 224 of 1.39 M Berlin rows.
- **Not a defect, recommended:** the corrected copy is built with `dbt run` and no tests. Uniqueness
  of `(snapshot_year, osm_id)` holds by construction here. A future rerun should add
  `dbt test --select int_osm_poi_plr int_osm_poi_hamburg` (R1 in §5).

## 2. Rulings on Q1-Q9 (§7 of the results doc)

| Q | Ruling | Changes a label count? |
|---|---|---|
| Q1 | OA validation (`b_oa_validation.py`) measures **agreement with the thesis's node-only OA**; it is not a hypothesis test. §8.7's rule is about *verdict* labels, and this script has none. Adding redrawn places back must lower agreement by construction, because the thesis counted nodes only. **Do not apply a label rule. Report Δρ descriptively and name the largest move.** The largest move is the Religion domain leaf: Δρ between −0.21 and −0.35 across weight variants and periods, plausibly churches redrawn as building outlines. Pooled domain ρ falls by 0.04-0.06. I deliberately set no post-hoc Δρ threshold: one chosen after seeing the data would be a forking path. Text: F4. | No. b_oa was never in the 27 (0 flagged either way). |
| Q2 | **Yes, a flip that only adds or removes "(borderline)" counts as migration-sensitive.** §8.7 names *supported → borderline* as its example. Suite, E5 and matched rows have no borderline suffix in their verdict strings, so using their plain verdict is correct. | No. None of the 27 differs only in the suffix, and the one E1 row marked borderline (MSS 2021+ H3a C5, CONTRADICTED (borderline)) is stable. |
| Q3 | **Yes, it counts as migration-sensitive.** Whether the row yields a reportable estimate at all depends on the migrated rows, so the evidence is not robust. **Tally these flips separately as "min-n" flips.** All 4 are H1c "Sport without table tennis" sensitivity rows (n 21→68, 20→38, 64→106, 34→48). The cause is area-like sport features, which match #337 evidence §4.4. All 4 are NO DATA observed, so nothing that was published changes. | No: 27 stays 27, split into **23 verdict flips + 4 min-n flips** (F5). |
| Q4 | **Accept.** The drift remap is 224 of 1.39 M rows, and no migrated label falls outside the observed vocabulary. | No. |
| Q5 | **Accept.** I checked all 375 dropped Hamburg rows: they fall in **one** Gebiet, whose `int_hamburg_gebiet_stadtteil.is_outside_city` is true. The proxy (`area_code in int_osm_poi_hamburg`) is therefore exact here, and the observed POIs in that Gebiet are dropped the same way. | No. |
| Q6 | **Accept, but the wording is wrong (F3).** Migrated rows are not counted as "untagged". Every migrated fast-food row has type `Other Fast Food` and no subtype entry. In the suite's `LEFT JOIN` it therefore counts in `ff_n` and `n_unmatched` and never as döner/kebab. The corrected "without döner/kebab" share therefore contains the full upper-bound correction. Migrated rows are 3.5% of fast-food POIs in Berlin 2017, 6.6% in Berlin 2025, 6.4% in Hamburg 2017 and 11.9% in Hamburg 2025. All four suite H1b sensitivity rows stay SUPPORTED; for example, Berlin 2025 goes from 0.381 to 0.406. | No. |
| Q7 | **Accept.** §8.7 runs it "when it is implemented". **Binding (C3):** the ticket that implements the §1.6 `amenity-active`/`amenity-quiet` split must include this rerun. It can reuse the artefact. | No. |
| Q8 | **Accept the broad reading.** It is the conservative one. The suite, the matched panel, OA validation and offering relevance are all published and all consume domain-level D3 counts. Running all of them is what §8.7's "every published domain-level D3 row" means. | No. |
| Q9 | **Not R4-eligible.** Changing the "Only points are counted" bullet on `web/pages/methodology.md` is a changed *limitations statement on the public methodology page*, which is excluded from R4 (ADR-0027 G1/D3). It needs **separate** geo and domain spawns. The frontmatter tier is enough, because this is wording rather than a new claim. Text: F7 (C2). | No. |

**Label counts after the rulings:**

| Set | Rows | Label changes |
|---|---|---|
| E1, E5, suite and matched panel | 786 | 27 (23 verdict flips + 4 min-n flips) |
| Offering relevance | 231 nodes | 4 cell changes |
| OA validation | 64 rows | not labelled |
| Suite and matched-panel rows with role `primary` | 52 | 0 |

## 3. What the flipped primary E1 row means

**There are two flipped E1 primary-predictor rows, not one.** The results doc gives every E1 row the
role "E1 doc: primary predictor", and two of those rows flip:

1. **E1 MSS 2013-2019, H3a Cross-lagged (OA) k=1.**
   - Observed: NOT SIGNIFICANT, −0.066 [−0.135, 0.014], analytic p 0.054.
   - Corrected: SUPPORTED, −0.078 [−0.151, −0.002].
2. **E1 §1, H1 OLS (OA)** (OA basket against MSS social status, 2018 cross-section).
   - Observed: NOT SIGNIFICANT, β 0.142, p 0.064.
   - Corrected: CONTRADICTED, β 0.187, p 0.045.
   - It has no bootstrap CI.
   - The doc files this row under "E1 MSS 2021+" because the H1/H1b rows travel in the `mss` result
     set. That is mislabelled (F1).
   - The Spearman (OA) row on the same variables is CONTRADICTED in both runs (0.148 and 0.137,
     n 433/434). The OLS flip moves *towards* that stable row.

**Reading of row 1 (the statistical subtlety).**
- The flip is a boundary crossing, not a change of evidence:
  - Δρ = −0.012.
  - The observed upper end is 0.014 and the corrected upper end is −0.002; both lie within 0.02 of
    zero.
  - With n 851 → 853, the two cluster bootstraps (B = 1999, seed 42, `directional_inference.py`)
    resample different row sets. Their percentile endpoints therefore also differ by Monte-Carlo
    error of a few thousandths.
- "Significant" and "not significant" are not significantly different from each other here (Gelman &
  Stern 2006). The row cannot be decided at this precision.
- That is exactly what §8.7's consequence encodes. *Migration-sensitive, not reported as a finding*
  means **neither** "no directional evidence" **nor** "commercial change leads status".
- Today the observed NOT SIGNIFICANT feeds a stated null: E1 §3 says "Cross-lagged (OA) k=1: no
  directional evidence either way (H3a NOT SIGNIFICANT, H3b NOT SIGNIFICANT)". For H3a that sentence
  is now unsupported in both directions.
- Its pre-registered counterpart does not flip: the suite's thesis-era OA-basket H3a stays NOT
  SIGNIFICANT, 0.001 [−0.066, 0.069] → 0.010 [−0.055, 0.078]. So the E1 flip does not carry over to
  the re-test.

**Public copy: no change is required for either row.**
- The site's H3 claims rest on the pre-registered suite's primary rows, all 52 of which are stable:
  - `thesis-recheck.md`: "no detectable ordering … in either direction (H3a–c)" and "its rejection
    of 'commerce first' (H3a) holds";
  - `index.md`: lines 94-99 and 311-313.
  - The thesis-era H3a primary row is −0.024 [−0.092, 0.045] → −0.011 [−0.076, 0.055], not near
    zero.
- The site cites E1 only for §4 (EWR, which this rerun does not touch). It also cites E1 for the H1
  Spearman (OA) "rho +0.15, n=433" (`methodology.md` lines 489 and 501), which is stable at
  0.137, n = 434, CONTRADICTED. The site never cites the H1 OLS (OA) row or the 2013-2019 H3a (OA)
  row.

**The E1 findings doc does need a note (C2, F6).** It is generated by `analysis/e1_regressions.py`,
so a hand edit would be overwritten. Under #337 B2 the note must land before, or together with, the
next E1 regeneration that is integrated. The tallies stay as they are: they are node-only verdicts,
and the primary D3 stays node-only (§2.4). The note qualifies them.

## 4. Is the results doc fit as the record?

Yes, after C1. The numbers are complete, side by side, neutral, and name no areas. Four record
defects need fixing: F1 (the mislabelled H1 row and the missing second primary flip), F3 (the
fast-food wording), F4 (the OA-validation label) and F5 (tallies). N1, the truncation, is F2. It is
cosmetic but should be fixed in the same pass: the truncated name cuts the pivot and D4-control
information that separates E1's (OA) H3a row from its C5 twin.

## 5. Findings (R5; one pass)

### F1 (medium, record): H1/H1b rows mislabelled as "E1 MSS 2021+"; second primary flip missing from §1

`run_e1` names the whole `mss` result set "E1 MSS 2021+", but the set also contains the §1 H1/H1b
2018 cross-section rows. The "primary or not" subsection lists only H3a/H3b.

**Replacement (code, `analysis/migration_robustness.py` `run_e1`):** after `_slim(...)`, set
`section = "E1 §1 2018 cross-section"` for rows with `hyp in ("H1", "H1b")` that come from the `mss`
set. Regenerate with `write-doc` from the existing JSON; do not re-run.

**Replacement (doc text):** insert directly after the "H3a/H3b rows: primary or not" list:

> ### Other primary-predictor rows whose label differs
>
> - E1 §1 2018 cross-section / H1 / OLS (OA) / OA-quotient basket ~ MSS social status [E1 doc:
>   primary predictor (OA-A.4)]: migration-sensitive (NOT SIGNIFICANT to CONTRADICTED); beta 0.142,
>   analytic p 0.064 observed; beta 0.187, p 0.045 corrected; no bootstrap CI. The Spearman (OA) row
>   on the same variables is CONTRADICTED in both runs (rho 0.148 and 0.137).
> - No suite or matched-panel row with role `primary` changes label (52 of 52).

### F2 (low, cosmetic, N1): E1/E5 row names truncated at 130 characters

**Replacement (code):**
`a["disp"] = a["section"] + " / " + a["hyp"] + " / " + a["test"] + " / " + a["desc"]`, with no
slice. Keep the 150-character slice in the join key `row`; it is unique in both modes (0 duplicates,
checked).

### F3 (low, record): fast-food subtype wording (§6 bullet 7 and §7 Q6)

**Replacement for the §6 bullet:**

> - Fast-food subtype rows (H1b robustness, D4b) join `int_osm_fast_food_subtype`, which has no
>   entry for migrated rows. Every migrated fast-food row has type `Other Fast Food`, so it counts in
>   the fast-food total and in `n_unmatched`, never as döner/kebab: the corrected "without
>   döner/kebab" share carries the full upper-bound correction. Migrated rows are 3.5% (Berlin 2017),
>   6.6% (Berlin 2025), 6.4% (Hamburg 2017) and 11.9% (Hamburg 2025) of fast-food POIs. No subtype row
>   changes label.

### F4 (low, record): OA validation labelled with a rule the script does not define

**Replacement for the first paragraph of §5.1:**

> OA validation measures agreement with the thesis's node-only OA; it is not a hypothesis test, so
> the section 8.7 label rule does not apply (geo sign-off #401, Q1). Adding redrawn places back is
> expected to lower agreement, because the thesis counted nodes only. The table reports the change in
> rho. The `label` columns (`rho > 0` and `p < 0.05`) are kept for completeness and change for no
> row. The largest change is the Religion domain leaf (delta rho -0.21 to -0.35 across weight
> variants and periods); pooled domain-level rho falls by 0.04 to 0.06.

### F5 (low, record): the headline tally mixes scopes and hides the min-n split

**Replacement for the line "Rows compared: 786 … label differs: 27.":**

> Rows compared: 786 hypothesis-test rows (E1/E5 78, suite and matched panel 708); label differs: 27
> (23 verdict changes, and 4 changes between NO DATA and a verdict caused by the minimum-n rule, all
> H1c "Sport without table tennis" sensitivity rows). Separately: offering relevance, 231 nodes, 4
> change cell (section 5.2); OA validation, 64 rows, no verdict label (section 5.1). No suite or
> matched-panel row with role `primary` changes label (52 of 52).

### F6 (medium, downstream doc; binding C2): note in the E1 findings doc

**Replacement:** add a note constant to `analysis/e1_regressions.py`, rendered directly below the
#381 correction note in `docs/epic-e/E1-regression-findings.md`:

> **Migration robustness (December 2026, #401).** These results count places mapped as
> OpenStreetMap points only. A rerun with places that mappers redrew as building or area outlines
> added back (an upper bound; `docs/epic-c/401-migration-robustness.md`, index-definition §8.7)
> changes the verdict of two rows on this page: H1 OLS (OA) in Section 1 (NOT SIGNIFICANT to
> CONTRADICTED) and H3a Cross-lagged (OA) k=1 in Section 3 (NOT SIGNIFICANT to SUPPORTED; both
> intervals end within 0.02 of zero). Both rows are migration-sensitive and are not reported as
> findings in either direction. The tallies on this page still count them under their node-only
> verdicts. In Section 3, the line "Cross-lagged (OA) k=1: no directional evidence either way"
> therefore rests on H3b alone; for H3a the evidence is undecided, not absent. Every other row on
> this page keeps its verdict.

This is an erratum/divergence note on a findings doc, not on the public methodology page, so it is
R4-eligible.

### F7 (medium, public copy; binding C2, not R4): the methodology-page bullet still says "we are adding a check"

**Replacement for the sentence "We are adding a check that reruns our lead-lag results with the redrawn
places added back and flags any result that depends on them ([#337](…))." on
`web/pages/methodology.md`:**

> We reran our results with the redrawn places added back. This overstates the correction, because
> it assumes every redrawn outline stays on the map
> ([#337](https://github.com/dhelweg/gentriduck/issues/337),
> [#401](https://github.com/dhelweg/gentriduck/issues/401)). None of the results behind the findings
> on this site changes. 27 of 786 secondary, sensitivity and earlier single-test results change
> their verdict, as do 4 of 231 checks of which business types matter. We do not report any of
> these as a finding.

The domain lens may reword this text, but must keep the numbers and the "overstates" qualifier.
The web build rule applies.

## 6. Binding conditions

- **C1 (before #401 is integrated into `develop`).** Apply F1, F2, F3, F4 and F5 to
  `analysis/migration_robustness.py`, then regenerate `docs/epic-c/401-migration-robustness.md`.
  - Use `write-doc` (`compare`) from the existing outputs. **Do not re-run the corrected build**;
    the numbers are verified as they stand.
  - If the texts are applied as written, there is no re-check. Otherwise, an R1 re-check on F1-F5
    only.
- **C2 (follow-up ticket).** It must land before, or with, the next integrated regeneration of E1
  (#337 B2), and before any public copy cites E1 §1 OLS (OA) or E1 §3 (OA) H3a.
  - Apply F6. This part is R4-eligible.
  - Apply F7. This part needs **separate** geo and domain spawns (Q9).
- **C3.** The ticket that implements the §1.6 `amenity-active`/`amenity-quiet` split includes the
  §8.7 rerun (Q7).

## 7. Non-binding recommendations

- **R1.** Add `dbt test --select int_osm_poi_plr int_osm_poi_hamburg` to `build-warehouse`, after
  `dbt run`, so that the corrected copy has its key uniqueness checked.
- **R2.** Hamburg's observed core-commerce change for 2022 is −86, and +190 corrected (§2.1). Any
  future Hamburg year-on-year commerce copy, or any time-series annotation on the Hamburg POI map,
  should say that the 2021-22 dip is mostly a bulk-redraw artefact (#337 §2: changeset 113543473).
  No current public copy claims a decline.
- **R3.** In future robustness checks, record whether each row's CI end is within the tolerance in
  both runs, as this doc already does. Read a flip where both runs are near zero as "undecided", not
  as a reversal.

## 8. Findings ID list

F1, F2, F3, F4, F5, F6, F7. Binding: C1 (F1-F5), C2 (F6, F7), C3.

## 9. Sources (R-C2)

- `docs/methodology/index-definition.md` §8.7 (pre-registration of this check), §2.4 (node-only
  primary D3), §1.6.
- `docs/epic-c/337-geo-signoff.md`: decision (d), B2, F1 (Hamburg grain);
  `docs/epic-c/337-node-way-migration-evidence.md`: the matching rule and §4.4 (area-like
  categories).
- `transform/models/intermediate/int_osm_poi_plr.sql`, lines 16-18: vintage cutoff and tie rule.
- `analysis/directional_inference.py`: cluster bootstrap, B = 1999, seed 42.
- `analysis/e1_regressions.py`, lines 1393-1404: the borderline rule.
- Gelman, A. & Stern, H. (2006). The difference between "significant" and "not significant" is not
  itself statistically significant. *The American Statistician* 60(4), 328-331.
- Wasserstein, R. L. & Lazar, N. A. (2016). The ASA statement on p-values. *The American
  Statistician* 70(2), 129-133.
- Davison, A. C. & Hinkley, D. V. (1997). *Bootstrap Methods and their Application*, CUP, §2.5.2
  (Monte-Carlo error of percentile limits).
- OECD/JRC (2008). *Handbook on Constructing Composite Indicators*, §§6-7 (sensitivity analysis
  instead of opaque adjustment).
- Barron, C., Neis, P. & Zipf, A. (2014). A comprehensive framework for intrinsic OpenStreetMap
  quality analysis. *Transactions in GIS* 18(6), 877-895.
- Raifer, M. et al. (2019). OSHDB: a framework for spatio-temporal analysis of OpenStreetMap history
  data. *Open Geospatial Data, Software and Standards* 4, 3 (geometry-type changes as a history
  pitfall).
