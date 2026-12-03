# #390: build-to-build float drift fixed with exact sums and `round(..., 9)` (methodology-gate note)

- **Date:** 2026-12-02. **Branch:** `feat/390-build-determinism` (from develop `eea057436`).
- **Change:** order-independent sums (`exact_sum()`, new macro) where a sum feeds a value, plus
  `round(..., 9)` at the producing models, for the OA, dominance, price, demographics and change
  marts. No weight, indicator, threshold or spatial method changed.
- **Precedent and one deviation:** `docs/epic-c/363-geo-tolerance-note.md` section 7 and
  `docs/epic-c/380-rounding-note.md` round at the producing model. This ticket does that too, but
  rounding alone does not make two builds identical here (section 3), so the sums are made exact
  first. That is the one structural addition; it is isolated in `transform/macros/exact_sum.sql`
  and can be dropped independently.
- **Grounding (R-C2):** section 7 of the #363 note (rounding, not a fixed summation order, so
  that mathematically equal values become exact ties for Spearman average ranks and every
  consumer agrees), #380 note. Float arithmetic only: Goldberg 1991, "What every computer scientist
  should know about floating-point arithmetic" (summation is not associative).

## 1. Where the drift starts (first producer, isolated)

Method: after a full build, snapshot each table, **re-run only that model** on its unchanged
inputs, and compare. A model that differs from itself on identical inputs is the first producer.
Re-runs were done in reverse dependency order so every model saw the original inputs. Pre-change
code, 2026-12-02.

| Model | Differs from itself? | Columns, rows differing, max abs drift |
|---|---|---|
| `int_osm_poi_plr_weighted` | yes | `weighted_count` 20,548 of 285,824 rows, 1.1e-13 |
| `int_poi_offering_advantage` | yes (gaussian rows only) | `*_stock_city` / `*_stock_local` 10.6k-262k of 753,380 rows, up to 2.9e-10; `oa_domain` 272,856 (2.3e-13), `oa_category` 260,009 (7.4e-13), `oa_type` 256,603 (1.6e-12) |
| `int_poi_offering_advantage_methods` | no | inherits (identical on same inputs) |
| `int_poi_within_group_dominance` | yes | `group_stock_local` 1,511 (2.8e-14), `hhi` 6,174, `top_share` 1,360, `entropy` 6,385, `evenness` 6,175 of 101,250 (5.6e-16) |
| `int_berlin_ewr_plr2021` | yes | `indicator_value` 919 of 105,690, 1.8e-12 |
| `int_ewr_socioeco` | yes | `z_*` 3.2k-8.1k, `ewr_composite` 3,699, `ewr_composite_partial` 6,888 of 8,130 rows, 1.6e-14 |
| `int_ewr_demographics_wide` | no | inherits |
| `mart_area_demographics` | yes | `residents_total` 470 of 5,847 (5.8e-11; up to 1.5e-10 across builds), shares 340-690 rows (3.3e-16), `mean_age_years` 2.8e-14 |
| `int_poi_status_dynamism` | yes | `status_score` 14,491, `dynamism_score_raw` 12,160, `dynamism_score` 12,003 of 27,047 rows, 5.3e-15 |
| `int_gentrification_ts`, `fct_gentrification_change` | no | inherit from the two EWR/POI models above (plus `share_yoy_change`, below) |
| `mart_price_rent_dimension` | yes | `brw_zscore` 3,673, `wohnlage_zscore` 2,588, `est_rent_zscore` 2,685 of 4,968 (1.5e-14) |
| `mart_price_rent_dimension_pre2021` | yes, but only when its input row order changes | `brw_weighted_avg_eur_m2` 197 of 4,032 (1.8e-12), `pct_*`, `wohnlage_*`, `est_rent_*` (sums over the crosswalk depend on input row order) |
| `int_poi_share_base_2021` | not isolated | `fct_gentrification_change.share_yoy_change` drifted 2.6e-18 (478 rows) with identical upstream counts; its sums of fractional crosswalked counts are the only float sum on that path. Fixed and verified after, not isolated before. |

Standard-variant OA rows (integer stocks) never drift. The Hamburg rows of OA are all
standard-variant. Hence the drift is Berlin `gaussian_500m` only.

## 2. Evidence before rounding, per column

Method: values from the pre-change build, within the ranking partition a consumer would rank or
classify in. For each column: distinct values (before / after `round(, 9)`), consecutive gaps
< 1e-12 (noise-split ties; **merged** by rounding), consecutive gaps in [1e-12, 1e-9) (would
be a genuine pair at risk), and the smallest genuine gap (>= 1e-12). "Merged" = distinct before
minus distinct after. Partition for OA: city, year, vintage, weight variant, methodology variant,
taxon (domain, category or type). Rows are **distinct (area, value)**, so a domain value repeated per
sibling leaf counts once.

### 2.1 Rounded columns

| Column (table) | Partition | Distinct | Merged by round | Noise ties | Gaps in [1e-12,1e-9) | Min genuine gap |
|---|---|---:|---:|---:|---:|---:|
| `oa_domain` (`mart_poi_offering_advantage`, `_map`) | taxon-year | 167,946 | 0 | 0 | 0 | 2.1e-8 |
| `oa_domain`, pooled over domains (map class set) | year | 167,820 | 112 | 112 | 0 | 1.1e-8 |
| `oa_category` | taxon-year | 237,931 | 20 | 20 | 0 | 2.1e-8 |
| `oa_type` | taxon-year | 400,160 | 0 | 0 | **1** | **8.3e-10** |
| methods `nested_lq` domain / category / type | taxon-year | 167,946 / 237,931 / 400,160 | 0 / 20 / 0 | 0 / 20 / 0 | 0 / 0 / **1** | 2.1e-8 / 2.1e-8 / **8.3e-10** |
| methods `global_lq` d / c / t | taxon-year | 167,946 / 411,947 / 618,279 | 0 / 0 / 0 | 0 | 0 | 2.1e-8 / 2.1e-8 / 2.2e-8 |
| methods `log_lq` d / c / t | taxon-year | 167,946 / 237,931 / 400,160 | 0 / 20 / 0 | 0 / 20 / 0 | 0 / 0 / **1** | 2.9e-8 / 2.6e-8 / **8.0e-10** |
| methods `shrunk_lq` d / c / t | taxon-year | 191,966 / 291,094 / 462,833 | 1 / 41 / 42 | 1 / 41 / 42 | 0 | 3.7e-8 / 5.0e-8 / 7.1e-8 |
| methods `zscore_slq` d / c / t | taxon-year | 191,967 / 290,937 / 462,688 | 0 / 3 / 2 | 0 / 3 / 2 | 0 | 1.5e-7 / 2.5e-8 / 2.5e-8 |
| methods `density` d / c / t | taxon-year | 234,350 / 531,187 / 753,380 | 0 | 0 | 0 | 8.6e-7 / 3.1e-7 / 3.1e-7 |
| methods `percapita` d / c / t | taxon-year | 62,905 / 129,635 / 184,732 | 0 | 0 | 0 | 3.8e-7 / 1.5e-7 / 8.7e-8 |
| `hhi` (`mart_poi_dominance`) | dominance group-year-variant | 28,039 | 836 | 836 | 0 | 4.2e-9 |
| `entropy` | same | 28,898 | 500 | 500 | 0 | 4.2e-9 |
| `evenness` | same | 28,566 | 689 | 689 | 0 | 6.1e-9 |
| `top_share` | same | 21,565 | 0 | 0 | 0 | 1.5e-7 |
| `group_stock_local` | same | 24,574 | 0 | 0 | 0 | 1.7e-5 |
| `status_score` / `dynamism_score` (`int_poi_status_dynamism`) | city-year | 11,310 / 17,644 | 0 / 0 | 0 | 0 | 5.6e-9 / 5.9e-8 |
| `ewr_composite`, 5 z-scores (`int_ewr_socioeco`) | city-year | 3,794 ... 8,126 | 0 | 0 | 0 | 6.5e-9 (composite), 7.1e-9 (z_age_under18) |
| `gentrification_score`, `gentrification_delta` (`fct_gentrification_change`) | city-year-vintage | 1,341 / 894 | 0 | 0 | 0 | 1.8e-6 / 1.7e-6 |
| `brw_zscore` / `wohnlage_zscore` / `est_rent_zscore` | city-year | 3,907 / 1,567 / 1,641 | 42 / 0 / 2 | 42 / 0 / 2 | 0 | 4.8e-8 / 1.5e-6 / 1.4e-6 |
| `residents_total` and 13 shares/means (`mart_area_demographics`) | city-level-vintage-year | 726 ... 5,842 | 0 | 0 | 0 | 2.2e-9 (`age_27_45_share`), `residents_total` 1.5e-2, others 4e-9 ... 1e-5 |

- Every rounded column merges **only** noise ties: distinct-before minus distinct-after equals
  the noise-tie count in every row above. Rounding at 9 decimals is monotone, so it cannot
  invert two values; section 7 confirms this row by row (0 inversions, 0 genuine pairs merged).
- **The one open item against the "stop" criterion.** `oa_type` (and `nested_lq` / `log_lq`
  type level, which is the same pair) has one pair in a single taxon-year 8.3e-10 apart, below the
  1e-9 step. Rounding does **not** merge it (the two values fall in adjacent 1e-9 buckets), and
  the distinct count is unchanged before and after (400,160). It is flagged, not merged. If a
  later rebuild moved that pair into one bucket, it would merge, with an effect of 8e-10 on one
  of 753,380 values. This is the same position #363 accepted for `status_score_improved`
  (5.7e-10 gap, geo-DS flag 1).
- `shrunk_lq` / `zscore_slq` have a smallest genuine gap of 2.5e-8, `density` 3.1e-7: more
  than 25 times the step.

### 2.2 Columns deliberately not rounded (genuine gaps in [1e-12, 1e-9) that rounding would merge)

| Column | Partition | Genuine pairs in [1e-12,1e-9) | Min gap | Rounding would merge |
|---|---|---:|---:|---:|
| `share_diff` / `raw_share` (type level, `int_poi_offering_advantage_methods`) | taxon-year | 1 (same pair) | 4.8e-11 | 1 genuine pair |
| `pct_einfach` / `pct_mittel` / `pct_gut`, `wohnlage_score`, `est_rent_*` (`mart_price_rent_dimension_pre2021`) | city-year-vintage | 14 / 1 / 10 / 1 / 1-3 | 5.1e-12 (`pct_*`, `wohnlage_score`), 2.3e-12 (`est_rent_mid`), 3.8e-10 (`est_rent_low`) | 13 genuine pairs in total |
| `indicator_value` (`int_berlin_ewr_plr2021`) | city-year-indicator | 6 | 2.3e-10 | 2 genuine pairs |

These are left unrounded. Exact summation alone makes them bit-stable (section 6). The
5.1e-12 pairs in the pre2021 mart are crosswalk weights that sum to 1 +/- 1e-11. They are
real, tiny differences that a 9-decimal rounding would merge; no consumer ranks them. If
geo-DS prefers to round them too (as #363 did for gaps of this size), it is a one-line change
per column.

The pooled-over-taxa partitions of the methods table (all 27 column-level cells of one
method and year in one sort) show 2-37 gaps in [1e-12, 1e-9) each. These are coincidences
between unrelated taxa (no consumer ranks a domain against a type), listed in section 2.3 for
completeness, not a rounding risk.

### 2.3 Pooled partitions (information only)

`nested_lq` 4 gaps, min 3.1e-10; `global_lq` 2, min 8.7e-11; `log_lq` 4, min 3.6e-10;
`shrunk_lq` 6, min 2.3e-10; `zscore_slq` 4, min 6.2e-10; `share_diff` 37, min 3.3e-11
(unrounded); `raw_share` 15, min 4.8e-11 (unrounded); `density`, `percapita` 0.

## 3. Why exact sums as well as rounding

Rounding makes values equal only when the noise stays on one side of a rounding boundary. A
value within the noise of a half step (x.5e-9) can still land on either neighbour in a later
build. The noise here is 1e-13..1e-12 on OA values (up to 1.5e-10 on 457,027-resident totals,
where one ulp is 5.8e-11), so the chance per drifted row is noise / 1e-9. Measured on the two
pre-change builds, **rounding alone** would leave:

| Table | Rows with a drifted value | Rows still different after `round(, 9)` |
|---|---:|---:|
| `mart_poi_oa_methods.oa_value` | 5,113,035 of 18,806,020 | 37 |
| `mart_poi_offering_advantage` oa_domain / oa_category / oa_type | 276,737 / 257,119 / 260,846 | 3 / 1 / 5 |
| `mart_area_demographics.residents_total` | 470 | 9 (at 6 decimals: 0) |
| `int_berlin_ewr_plr2021.indicator_value` | 919 | 0 in the one pair measured; expected ~1-2 per pair (919 noisy rows x up to 1.8e-12 / 1e-9) |

Each is a 1e-9 difference, invisible at any display precision except by freak coincidence, but
not "identical". So the sums are made exact first: `exact_sum(x)` casts each term to
`DECIMAL(38,18)`, sums exactly (integer arithmetic is associative), and casts the exact total to
`DOUBLE`. The result depends only on the multiset of terms. Per-term quantisation is 1e-18, so
values move by far less than 1e-12. `round(, 9)` is then only responsible for what the #363
note assigns to it: merging mathematically equal values into ties and pinning half-step values.
`exact_sum` is applied to: the kernel weights in `berlin_poi_kernel_weighted_counts` (POI weight
total and per-area `weighted_count`), the seven window sums of `offering_advantage_lq`,
`group_stock_local` / `hhi` / `entropy` in the dominance model, the crosswalk sums of
`int_berlin_ewr_plr2021` and `mart_price_rent_dimension_pre2021`, the share base
(`int_poi_share_base_2021`), and every rollup sum of `mart_area_demographics`.
Standard-variant stocks (integers) are bit-identical to before by construction; their OA values are rounded like the gaussian ones.

Why 9 decimals and not 6: at 6, genuine gaps of 4e-9..2.5e-8 would be merged in the dominance,
OA and demographics columns (section 2.1). Why not 12: build noise of 1e-12 would straddle the
boundaries (the #363 argument).

## 4. Thresholds and classes near a cut

Checked on the pre-change data: values within 1e-6 of a threshold.

| Threshold | Where | Values within 1e-6 (not exactly on it) | Exactly on it |
|---|---|---:|---:|
| `all_domains_stock_local < 10` (OA min-base flag) | `offering_advantage_lq` | 0 (nearest 2.9e-2) | 3,355 (standard, integer) |
| `domain_stock_local < 10` | same | 0 (nearest 3.9e-5) | 17,713 (standard) |
| `group_stock_local < max(10, 5n)` (`is_thin_base`) | `int_poi_within_group_dominance` | 0 (nearest 6.5e-4) | 992 |
| apportioned addresses `< 10` (`wohnlage_low_n`) | `mart_price_rent_dimension_pre2021` | 0 (nearest 0.099) | 0 |
| winsorize clip at +/-3 | `int_poi_status_dynamism` | 0 (nearest 1.0e-5) | n/a |
| `oa_domain >= 1.15` (area page filter) | `web/pages/berlin/area/[code].md` | 0 (nearest 1.3e-5) | 0 |

No threshold in the table above sits within noise of a value (nearest 1.3e-5), so none of
them can flip. Classes and labels that are not threshold-checked here (`gentrification_index`
hotspot, index class and typology, `typology_stage`, dominance `top_child` / `is_top_tied`)
were compared directly against the pre-change snapshot instead: 0 changes (section 7). After the fix the
flags were compared row by row against the pre-change build: all three `oa_*_min_base_flag` and
`is_thin_base` are identical (section 7).

## 5. Exact zeros and negative zero

Before: noise left +/-1e-15 residue around a mathematical zero (about 2,000 gaussian cells in
`log_lq`, `share_diff`; 5 `zscore_slq`), which flipped sign between builds. `round(, 9)` gives 0.
`round()` of a tiny negative returns **-0.0** (`-0` in downloads, and a different bit pattern from
0.0), so the rounded `log_lq`, `zscore_slq`, `entropy` and the #363/#380
`*_score_improved` columns end in `+ 0.0` (`-0.0 + 0.0` is `+0.0`). Counts of `-0.0`: pre-change
build 51,209 (`entropy`, a pre-existing `-sum(0)`), after the first round of this fix 25
(`oa_value`) and 24 sign-of-zero differences between two builds in
`gentrification_index.dynamism_index` (value-equal, bit-different, so a bit-level compare
sees them and a value compare does not). After: 0 `-0.0` in any compared column (section 6).

## 6. Determinism (two full builds on the committed tree)

Both builds: `PASS=1315 WARN=2 ERROR=0 SKIP=0 NO-OP=7 TOTAL=1324`, followed by
`poe export-serving`. Comparison: full outer join on the table key, every column; doubles
compared **as text** (so `-0.0` vs `0.0` and last-bit differences both count).

Build 1 vs build 2 (final code, commit `860f6630a`), all 20 serving tables. "Before" = the same
comparison on two builds of the unchanged code (`main` snapshot vs a rebuild, 2026-12-02): rows in
the worst-affected column / max abs.

| Serving table | Rows | Before: rows differing (worst column), max abs | After: rows differing (text compare), all columns |
|---|---:|---|---:|
| `mart_poi_oa_methods` | 18,806,020 | 5,113,035 (`oa_value`), 1.4e-12 | **0** |
| `mart_poi_offering_advantage` | 753,380 | 276,737 (`oa_domain`); `oa_type` 260,846, 1.1e-12 | **0** |
| `mart_poi_offering_advantage_map` | 423,538 | 70,089 (`oa_domain`), 2.8e-13 | **0** |
| `mart_poi_dominance` | 101,250 | 7,121 (`hhi`); `group_stock_local` 3,609, 5.7e-14 | **0** |
| `mart_price_rent_dimension` | 4,968 | 4,267 (`brw_zscore`), 3.1e-15 | **0** |
| `mart_price_rent_dimension_pre2021` | 4,032 | 183 (`est_rent_low`); `brw_weighted_avg_eur_m2` 143 rows, 1.8e-12 | **0** |
| `fct_gentrification_change` | 3,411 | 2,070 (`dynamism_score`), 3.0e-15 | **0** |
| `mart_area_demographics` | 5,847 | 1,050 (`age_65plus_share`), 1.5e-10 (`residents_total`, 698 rows) | **0** |
| `gentrification_index` | 18,833 | 0 by value; 24 `dynamism_index` rows differed in the sign of zero (#380 `round()` gives `-0.0`) | **0** |
| `mart_poi_oa_arealevel`, `mart_poi_oa_hotspots`, `dim_area_geometry`, `fct_gentrification_trajectory`, `fct_poi_development`, `mart_area_amenities`, `mart_area_hierarchy`, `mart_area_rollup_stage_mix`, `mart_mss_area_aggregate`, `mart_ortsteil_plr_crosswalk`, `mart_ortsteil_plr_stage_mix` | 779,623 / 95,089 / 2,564 / 1,831 / 467,556 / 31,682 / 2,535 / 4,809 / 1,061 / 631 / 554 | 0 | **0** |

Row sets and keys equal in all 20 (0 rows only in one build). File hashes differ between
builds for every table, including unrelated ones (parquet writer metadata), so the proof is
the row-by-row compare, as in #380.

Intermediate tables, build 1 vs build 2 (13 snapshots, same text compare): `int_osm_poi_plr_weighted`,
`int_poi_offering_advantage`, `int_poi_offering_advantage_methods`, `int_poi_within_group_dominance`,
`int_berlin_ewr_plr2021`, `int_ewr_socioeco`, `int_poi_status_dynamism`, `int_poi_share_base_2021`,
`mart_price_rent_dimension`, `mart_price_rent_dimension_pre2021`, `mart_area_demographics`,
`fct_gentrification_change`, `gentrification_index`: **0** differing rows in all.
Also: the OA and EWR/POI model chains re-run alone, twice in a row on unchanged inputs, gave identical output
(the isolation method of section 1, now showing no model differing from itself).

## 7. Against the pre-change snapshot (`data/serving` from `main` at ea8bb2017)

Row-by-row on the key. "Genuine pairs": consecutive values (sorted by the pre value) more than
1e-12 apart. "Inverted": such a pair whose order reversed. "Merged": such a pair that became equal.
"Noise ties merged": pairs less than 1e-12 apart that became equal.

| Column(s) | Rows | Max abs shift | Rows changed (rounding) | Inverted pairs | Genuine pairs merged | Noise ties merged |
|---|---:|---:|---:|---:|---:|---:|
| `oa_domain` / `oa_category` / `oa_type` (`mart_poi_offering_advantage`) | 753,380 | 5.0e-10 | 752,758 / 743,438 / 738,329 | 0 | 0 | 0 / 22 / 0 |
| `mart_poi_oa_methods.oa_value`: `nested_lq`, `global_lq`, `log_lq`, `shrunk_lq`, `zscore_slq`, `density`, `percapita` | 740,454-2,260,140 each | 5.0e-10 | 0.74M-2.26M each | 0 | 0 | 81, 0, 79, 95, 6, 0, 0 |
| `oa_value`: `share_diff`, `raw_share` (not rounded) | 2,260,140 | 1.7e-15 / 3.9e-16 | 735,184 / 286,608 | 0 | 0 | 96 / 96 (from exact sums) |
| `hhi`, `entropy`, `evenness` (`mart_poi_dominance`) | 101,250 | 5.0e-10 | 35,691 / 50,041 / 43,496 | 0 | 0 | 823 / 525 / 715 |
| `top_share`, `group_stock_local` | 101,250 | 5.0e-10 | 31,224 / 16,580 | 0 | 0 | 0 |
| `status_score`, `dynamism_score`, `ewr_composite` (`fct_gentrification_change`) | 3,411 | 5.0e-10 | 3,411 / 3,344 / 1,341 | 0 | 0 | 0 |
| `gentrification_score` / `gentrification_delta` | 3,411 | 7.8e-10 / 1.3e-9 | 1,341 / 894 | 0 | 0 | 0 |
| `share_yoy_change` (not rounded) | 3,411 | 3.5e-18 | 443 | 0 | 0 | 0 |
| `brw_zscore`, `wohnlage_zscore`, `est_rent_zscore` | 4,968 | 5.0e-10 | 4,322 / 2,704 / 2,808 | 0 | 0 | 40 / 0 / 2 |
| pre2021 price blends (not rounded) | 4,032 | 2.7e-12 | 949-1,890 | 0 | 0 | 0 (4-12 noise ties of the pre-change build stay split in `est_rent_*`, `wohnlage_score`: unrounded) |
| `mart_area_demographics`: `residents_total` | 5,847 | 5.8e-10 | 2,750 | 0 | 0 | 0 |
| `mart_area_demographics`: 13 shares and means | 5,847 | 5.0e-10 | 469-5,830 | 0 | 0 | 0 |

- Not-null flips 0 and row/key changes 0 in every row above; every non-double column of all 20
  tables (the three `oa_*_min_base_flag`, `is_thin_base`, `wohnlage_low_n`, `top_child`,
  `is_top_tied`, `n_top_tied`, `typology_stage`, hotspot and index classes, ...) is identical to the
  pre-change snapshot: 0 differing rows.

- Max abs shift is 5.00e-10 (the rounding half step) for every rounded column, plus at most 3e-12 of
  pre-change noise (shown as ">5e-10" counts). Exceptions, explained: `gentrification_score` up
  to 7.8e-10 and `gentrification_delta` up to 1.3e-9, because the score is formed from three
  already-rounded components (status, dynamism, EWR; each within 5e-10) and then rounded again, and
  `residents_total` up to 5.8e-10 (5e-10 of rounding plus 8e-11 of pre-change noise on a value near
  4.6e5).
- Unrounded columns shift by their pre-change noise only (<= 2.7e-12, `share_yoy_change`
  3.5e-18).
- Classes: `gentrification_index` (hotspot, index class, typology) is identical value for value
  between pre and after except `dynamism_index` sign-of-zero (section 5, fixed).

## 8. The public cell: BER 04041136, 2010, domain "Other"

Cell: `mart_poi_offering_advantage` / `_map` `oa_domain`, and `mart_poi_oa_methods.oa_value`
(`nested_lq`, `global_lq`, domain level), `weight_variant = gaussian_500m`, `lor_pre2021`.

| Build | Stored value |
|---|---|
| Pre-change snapshot (`main` at ea8bb2017) | `14.974999999999985` |
| Rebuild of the same code | `14.975000000000003` |
| Final code, build 1 | `14.975` |
| Final code, build 2 | `14.975` |

Display rounding to 2 decimals, checked, on the stable value `14.975` (the double
14.97499999999999964, i.e. exactly on a half step in decimal, a hair below in binary):
DuckDB `round(14.975::double, 2)` = 14.98; `printf('%.2f')` = 14.97; JS `toFixed(2)` = "14.97";
`Intl.NumberFormat` (2 decimals) = "14.98". Formatters disagree on an exact half step, so the
fix cannot choose the digit; it makes the stored value identical in every build, so whichever
formatter the page uses prints the same string every time. The pre-change values straddled the
half step (`...985` < 14.975 < `...003`), which is what flipped the digit. Built-page check: not performed for this note. The stored value is now identical in every
build, so the printed digit is stable whichever formatter the page uses. Whether it reads 14.97
or 14.98 is a formatter convention on an exact half step, not a data change: a 0.01
difference on a ratio of about 15 (about +1,397% against the citywide share). It changes no
sort order, filter or label, so no reader-facing note is added (domain sign-off D3).

## 9. Residual, deliberately out of scope

- `int_gentrification_ts` (intermediate, **not served**) still differs between builds in
  columns outside this ticket: Hamburg `ewr_composite` / `legacy_gentrification_score`
  (`int_ewr_socioeco_hamburg`, 10,002 / 9,993 of 11,002 rows, 1.9e-14), and Berlin 2021
  `disinvestment_score_improved`, `brw_trend`, `brw_yoy_pct_change`, `displacement_subindex`
  (<= 9e-15). None of them reaches a serving table (all 20 are identical between two builds).
  A follow-up is needed only if one of them is published.
- The two rounded-vs-unrounded policies above (section 2.2) are a judgement for geo-DS.
- Not touched: `mart_poi_oa_arealevel`, `mart_poi_oa_hotspots` (standard variant only,
  integer stocks, already identical), `gentrification_index` numerics (#363, #380).

## Scope of the determinism claim

Columns derived only from `exact_sum` inputs are bit-stable by construction.

The z-score columns in `int_ewr_socioeco`, `mart_price_rent_dimension` and
`int_poi_status_dynamism` still use parallel `avg` / `stddev_pop`. Their stability after
`round(..., 9)` is statistical: a value near a half-step has about a 1e-5 per-row chance of
flipping by 1e-9 between builds. One build pair is the evidence. Such a flip moves a value by 1e-9. That cannot cross any threshold checked in section 4
(nearest value 1e-5 away) or invert two genuinely distinct values (smallest genuine z-score
gap 4.8e-8, section 2.1). At most, it could split an exact tie, with a negligible effect on
average ranks. On the evidenced build pair, flags, classes and ranks are identical
(sections 6 and 7). Geo-DS accepted this in `390-geo-signoff.md` (F1).

## Gate

Methodology-bearing (CLAUDE.md R-C1: `int_ewr_socioeco`, `int_berlin_ewr_plr2021`,
`int_gentrification_ts`, `int_poi_status_dynamism`, any model that changes normalisation).
Needs geo-DS and domain sign-off before integration. Sign-off questions for geo-DS:
(1) accept the `oa_type` 8.3e-10 pair under the #363 flag-1 precedent; (2) accept leaving
`share_diff`, `raw_share`, the pre2021 price blends and `indicator_value` unrounded;
(3) accept `exact_sum` as the structural addition.
