# #380: round `dynamism_score_improved` to 9 decimals (methodology-gate note)

- **Date:** 2026-12-02. **Branch:** `feat/380-dynamism-rounding` (from develop `c5f5a6398`).
- **Change:** `dynamism_score_improved = round(<z-score>, 9)` in `int_poi_status_dynamism_improved`
  and `int_poi_status_dynamism_improved_pre2021`. This is the same treatment #363 gave
  `status_score_improved` (`docs/epic-c/363-geo-tolerance-note.md` §7). No other logic changed.
- **Grounding (R-C2):** §7 of the #363 note. Rounding, not a fixed summation order, so that
  mathematically equal values become exact ties (Spearman average ranks), and every consumer agrees.

## 1. Tie margin (before the change, within the partition the z-score and any rank use)

Partition = `city_code x snapshot_year` (the model's `w_year` window). Evidence: the warehouse
before the change, distinct values per partition.

| Set | Distinct values | Gaps < 1e-12 (noise-split ties) | Gaps in [1e-12, 1e-9) | Smallest genuine gap |
|---|---:|---:|---:|---:|
| `int_poi_status_dynamism_improved` (lor_2021) | 9,502 | 74 | 0 | 1.87e-8 |
| `int_poi_status_dynamism_improved_pre2021` | 4,360 | 124 | 0 | 1.67e-6 |
| `gentrification_index` improved rows (3,411) | 3,180 | 67 | 0 | 1.56e-6 |

- `round(, 9)` takes distinct values 9,502 -> 9,428 (= 9,502 - 74), 4,360 -> 4,236 (= 4,360 - 124),
  3,180 -> 3,113 (= 3,180 - 67). It merges exactly the noise-split ties and nothing else.
- The smallest genuine gap is above the 1e-9 step in every set, so no genuine tie margin is lost.
- Pairs ordered before and tied after (110 / 217 / 113 pairs): the largest pre-change gap among them
  is 2.4e-15 (7.2e-16 pre2021). Rank inversions between before and after: 0 in all three sets.

## 2. Class thresholds and downstream consumers

- The only consumer of `dynamism_score_improved` is `int_gentrification_ts`, which passes it
  to `gentrification_index.dynamism_index` where `variant = 'improved'`.
- That variant has **no class cut on this column**. `dynamism_class`, `status_class`, `*_bi`,
  `typology_stage`, `stage_number` are NULL by construction (header of `gentrification_index.sql`, l. 236+).
  So there is no boundary to be within 1e-9 of.
- `mart_area_rollup_stage_mix` reads only `variant = 'live_data'`. `analysis/` reads only
  `status_score_improved`/`status_index` of the improved lineage (`c_three_way_comparison.py`). `web/pages` read only
  `variant = 'live_data'`. Nothing ranks or classes `dynamism_score_improved`.
- Compared row by row (3,411 improved rows, key city/area/period/variant), before vs after:
  `dynamism_class` and `status_class` differ in **0** rows (both NULL in all 3,411);
  `status_index` differs in 0 rows; every `dynamism_index` equals `round(before, 9)` exactly
  (0 mismatches), max |after - before| = 5.0e-10.
- Same row-by-row result on both intermediate models: 0 values differ from `round(before, 9)`,
  `status_score_improved` unchanged (0 rows).

## 3. Rounding-boundary exposure (honest note)

Rounding removes noise except for values that sit within the noise of a half-step (x.5e-9).
Observed values closest to a half-step: 1.9e-14, 2.1e-14, 4.4e-14 and 7.2e-14 absolute
(lor_2021, 2014/2026/2022/2014); noise is <= 5.8e-14. Such a value could in principle round
to the neighbouring step in a later build (a 1e-9 change, no tie or class effect). In the two builds below none did.
`status_score_improved` carries the same exposure from #363.

## 4. Determinism (two full `uv run poe build` runs, warehouse snapshotted after each)

Both builds: `PASS=1315 WARN=2 ERROR=0 SKIP=0 NO-OP=7 TOTAL=1324`.
Snapshots (parquet) after build 1 vs build 2, full outer join on the key:

| Snapshot | Rows | Non-null values | Rows differing (any of dynamism, status) | Max abs diff |
|---|---:|---:|---:|---:|
| `int_poi_status_dynamism_improved` | 10,191 | 9,649 | **0** | 0.0 |
| `int_poi_status_dynamism_improved_pre2021` | 5,566 | 5,118 | **0** | 0.0 |
| `gentrification_index` improved `dynamism_index` | 3,411 | 3,411 | **0** | 0.0 |

Before the change the issue measured 3,329 of 3,411 values differing between two builds.
