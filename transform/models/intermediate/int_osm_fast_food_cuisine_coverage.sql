-- int_osm_fast_food_cuisine_coverage.sql  (#366)
-- Per city x snapshot cuisine-tag coverage of 'Other Fast Food' POIs, plus city x
-- snapshot totals
-- (n tagged, n doner_kebab, n multi-value). City-agnostic (ADR-0005).
--
-- cuisine_tag_coverage = (fast-food POIs with a non-empty `cuisine`) / (all fast-food
-- POIs), over
-- the whole city (pre-registered definition, docs/epic-c/366-design-consult.md
-- "Pre-registration" 3).
-- meets_primary_coverage_threshold: the pre-registered 60% rule. Snapshots below it are
-- descriptive-only for the H1b robustness row (consult §2). The threshold was fixed
-- before any
-- H1b result was seen; do not change it after a run.
-- Only city x snapshot totals are exposed (domain D5a: no area-level doner_kebab
-- counts or shares).
-- dbt_meta_owner: data-engineer
{{ config(materialized="view", meta={"dbt_meta_owner": "data-engineer"}) }}

select
    city_code,
    snapshot_year,
    count(*) as n_fast_food,
    count(*) filter (where has_cuisine_tag) as n_tagged,
    count(*) filter (where fast_food_subtype = 'doner_kebab') as n_doner_kebab,
    count(*) filter (where is_multi_value) as n_multi_value,
    count(*) filter (where has_cuisine_tag)::double / count(*) as cuisine_tag_coverage,
    count(*) filter (where has_cuisine_tag)::double / count(*)
    >= 0.6 as meets_primary_coverage_threshold
from {{ ref("int_osm_fast_food_subtype") }}
group by city_code, snapshot_year
