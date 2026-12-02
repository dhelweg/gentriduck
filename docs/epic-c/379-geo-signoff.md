# #379 geo-DS sign-off (R-C1): dominance tie flag (`n_top_tied` / `is_top_tied`)

Reviewer: geo-data-scientist. Branch `feat/379-dominance-tie`, dbt commit `4d28ab0bb`.
Evidence comes from reading `int_poi_within_group_dominance.sql`, `mart_poi_dominance.sql`, and
`test_dominance_even_cell_is_tied.sql`, plus read-only queries on
`data/serving/mart_poi_dominance.parquet`. The warehouse DuckDB was locked by the parallel rebuild,
so I could not query child-level shares.

## 1. Tie definition: exact equality after `round(child_share, 9)`

- **Standard variant.** `child_share = child_stock / group_stock_local`, with integer stocks and
  one common denominator G per cell. Two distinct shares therefore differ by at least 1/G. The
  largest G in the standard variant is 266, so the smallest genuine gap is about 3.8e-3, more than
  six orders of magnitude above 1e-9. A genuine difference would only collapse into a tie if G
  exceeded 1e9 POIs. Equal integer stocks give bit-identical quotients, so the rounding only absorbs
  float noise. Two shares at most 1/G apart could fall on either side of a rounding boundary, but
  that needs a gap below 1e-9, which cannot happen here. The definition is **exact**.
- **Rounding versus tolerance.** `round(x, 9)` is a bucket, not an |a-b| < eps test. Two values
  1e-15 apart can in principle round to different buckets if they straddle a .5e-9 boundary. With
  integer ratios this cannot split a real tie, because equal stocks give identical doubles. The
  risk exists only in the gaussian variant (section 3). The same rounding drives the #363 O7
  tie-break, so `is_top_tied` and `top_child` stay consistent by construction. This was the right
  design choice.

## 2. Grain

The `n_top_tied` window, the `max_share_r9` window and the `row_number()` all use the same partition
key: `(city_code, snapshot_year, area_code, area_vintage, weight_variant, dominance_group)`. That is
exactly the `top_child` grain and the `agg` grain. The `count(*) filter (...) over` window is
evaluated before `QUALIFY`, so it counts every child in the cell, not just the surviving row.
**Correct.**

## 3. gaussian_500m (fractional weights)

- Profile of the 2,033 / 33,014 tied gaussian cells: 1,918 have an integer `group_stock_local`, and
  1,465 are fully even (`n_top_tied = n_children`, `top_share * n_children = 1` within 1e-12). Most
  have tiny bases (median G = 2 to 7). These are genuine ties from members with whole kernel weight,
  for example one POI per child at the same weight. They are not artefacts.
- **Missed ties:** 0 gaussian cells have `evenness = 1` (within 1e-9) without being flagged. No
  float noise splits a perfectly even cell.
- **Spurious ties:** the invariant `n_top_tied * top_share <= 1 + 1e-8` holds in all cells of both
  variants. About 115 tied gaussian cells have fractional G. In those cells, two kernel-weighted
  stocks within 1e-9 of each other but not equal would be read as a tie. Without child-level access
  I cannot rule this out numerically. It is a near-tie at a 1e-9 relative scale, though, and calling
  it "no single leading type" is the substantively honest reading anyway. The SQL comment already
  states this as a practical assumption, not a guarantee. **Acceptable. Residual risk is low.**

## 4. R-C2 citation

Present. The `share_ranked` comment cites #363 O7, `docs/epic-c/363-geo-signoff.md` flag 4,
`docs/epic-c/363-domain-signoff.md` §4/D4, and `363-geo-tolerance-note.md` §7. It gives the 1/G
argument for the standard variant and states the gaussian caveat. No new weight, threshold or
spatial method is introduced (ADR-0005 city-agnostic).

## 5. Test

`test_dominance_even_cell_is_tied` checks both directions: every even cell must be flagged with
`n_top_tied = n_children`, and the bound `top_share * n_top_tied <= 1`. It is non-vacuous on current
data (1,465+ even gaussian cells, plus many in the standard variant). **Adequate.**

## Recommendations (non-blocking)

1. If a child-level gaussian audit is wanted later, log the minimum non-zero gap between the top two
   gaussian shares per cell. That would turn the assumption in section 3 into a measured fact.
2. Pages: where `is_top_tied`, suppress `top_child_offering_tier` as well, or label it as belonging
   to the tie-break pick. Otherwise Condition B.2's signed pairing leaks the alphabetical choice.
   Domain-expert call.

```json
{"verdict":"pass","rationale":"Standard-variant shares are integer ratios over a common G<=266, so the min genuine gap (~3.8e-3) is far above 1e-9 and ties are exact. The same partition and rounding as the top_child tie-break keeps flag and label consistent. Gaussian ties are dominated by integer-weight even cells, no even cell is missed, and the n_top_tied*top_share<=1 invariant holds everywhere. Citation present.","risks":["gaussian fractional-G cells (~115 tied): a sub-1e-9 genuine difference would read as a tie (benign); round() bucketing could in theory split a tie at a boundary"],"recommendations":["optional child-level min-gap audit for gaussian","suppress or annotate top_child_offering_tier on tied cells"]}
```

Verdict: PASS
