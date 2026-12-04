# #366 invariance evidence

Row count and an order-independent checksum (`sum(hash(row)::hugeint)` over the whole row) of the
shared models, taken from the warehouse before the #366 models existed and again after a full
`dbt build` at commit ea07a3731626 (1338 PASS, 2 WARN, 0 ERROR; build-result
`data/build-results/ea07a3731626-dbt.json`, exit_code 0). The #366 change adds one seed, two views and
tests only; the shared taxonomy, `poi_type`, the ingest and every mart are untouched.

| Model | Rows before | Rows after | Checksum before | Checksum after | Identical |
|---|---|---|---|---|---|
| int_poi_features_pivot | 25668 | 25668 | 234611414014697284739333 | 234611414014697284739333 | yes |
| int_poi_oa_native_panel | 2227768 | 2227768 | 20546647090608375900017356 | 20546647090608375900017356 | yes |
| int_poi_offering_advantage | 753380 | 753380 | 6951631503848507586393650 | 6951631503848507586393650 | yes |
| int_poi_offering_advantage_arealevel | 779623 | 779623 | 7195482022336764470320313 | 7195482022336764470320313 | yes |
| int_poi_offering_advantage_methods | 753380 | 753380 | 6943475810347104351208064 | 6943475810347104351208064 | yes |
| int_poi_within_group_dominance | 101250 | 101250 | 935968213264089233396444 | 935968213264089233396444 | yes |
| mart_poi_dominance | 101250 | 101250 | 935968213264089233396444 | 935968213264089233396444 | yes |
| mart_poi_oa_arealevel | 779623 | 779623 | 7189244443473625185187680 | 7189244443473625185187680 | yes |
| mart_poi_oa_hotspots | 95089 | 95089 | 878473505271133610445279 | 878473505271133610445279 | yes |
| mart_poi_oa_methods | 18806020 | 18806020 | 173437906108849688585599507 | 173437906108849688585599507 | yes |
| mart_poi_offering_advantage | 753380 | 753380 | 6944619222901351261859911 | 6944619222901351261859911 | yes |
| mart_poi_offering_advantage_map | 423538 | 423538 | 3910204621400237110543659 | 3910204621400237110543659 | yes |
| gentrification_index | 18833 | 18833 | 175121556110709451344538 | 175121556110709451344538 | yes |
| int_osm_poi_harmonized | 2149660 | 2149660 | 19825997237299753683116556 | 19825997237299753683116556 | yes |

Result: all models identical before and after. The #366 models are separate views
(`int_osm_fast_food_subtype`, `int_osm_fast_food_cuisine_coverage`) read only `stg_osm_poi` and the seed;
nothing downstream refers to them except `analysis/thesis_hypothesis_suite.py`.

Mapping commit (pre-registered, committed before any analysis run): 2932d7a8c.
