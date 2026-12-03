-- int_osm_fast_food_subtype.sql  (#366)
-- Cuisine-derived fast-food sub-type for every OSM POI classified poi_type = 'Other
-- Fast Food'.
-- Grain: one row per (city_code, snapshot_year, osm_id). City-agnostic (ADR-0005):
-- reads every
-- city present in stg_osm_poi and carries its city_code through unchanged (the legacy
-- lowercase
-- Berlin value is kept, as in stg_osm_poi / int_osm_poi_harmonized).
--
-- SCOPE (consult §1, option b): this is a SEPARATE column consumed only by the H1b
-- robustness
-- row (analysis/thesis_hypothesis_suite.py). The shared taxonomy, poi_type,
-- int_osm_poi_harmonized,
-- int_poi_features_pivot and every OA / dominance / index mart are untouched, so
-- published values
-- do not move. Re-typing nodes in the taxonomy is a separate follow-up ticket (option
-- a). The
-- 2018 thesis sub-types (crosswalk L43-48) therefore stay unpopulated.
--
-- Methodology (R-C2 citations):
-- * Mapping lives in seed_fast_food_cuisine_map (token -> subtype). Source for every
-- token:
-- OSM wiki `Key:cuisine` (https://wiki.openstreetmap.org/wiki/Key:cuisine,
-- semicolon-separated
-- multi-values) and docs/epic-c/366-design-consult.md §3 (geo-DS) + domain decisions
-- D1/D2.
-- * Tokens: lowercase, trim, split on ';' and also ','. Empty tokens are dropped.
-- * Precedence (consult §3): any doner_kebab token wins regardless of other tokens (the
-- robustness row removes the maximum plausible spit-roast format set); otherwise
-- burger > pizza > asian > fries_sausage (seed column subtype_precedence).
-- * Qualifier tokens (seed requires_format_token = true; domain D1): an
-- origin-adjectival or
-- generic cuisine token maps only when the same POI also carries an unconditional
-- token of the
-- same subtype; it never defines a sub-type on its own. Qualifier-only POIs fall to
-- other_tagged and are flagged has_qualifier_only_token (internal diagnostic only,
-- D1a).
-- * A POI with a non-empty cuisine but no mapped token is other_tagged; a POI with no
-- cuisine
-- tag is untagged. Neither is ever folded silently into a named sub-type (consult §2).
-- * Tag-drift caveat (consult §2, ADR-0017 C-2): cuisine tagging on amenity=fast_food
-- ramps up
-- from about 2010 (Berlin about 37% tagged in 2010 to about 79% in 2026), which is tag
-- maturation, not behaviour. seed_poi_tag_drift models key migrations
-- (osm_key/osm_value ->
-- canonical) and does not fit a secondary-tag coverage ramp, and adding a row would
-- feed
-- int_osm_poi_harmonized and move published values; the caveat is therefore carried
-- here and
-- per snapshot in int_osm_fast_food_cuisine_coverage.cuisine_tag_coverage.
-- dbt_meta_owner: data-engineer
{{ config(materialized="view", meta={"dbt_meta_owner": "data-engineer"}) }}

with
    fast_food as (
        select
            city_code, snapshot_year, osm_id, nullif(trim(cuisine), '') as cuisine_raw
        from {{ ref("stg_osm_poi") }}
        where poi_type = 'Other Fast Food'
    ),

    tokens as (
        select
            f.city_code,
            f.snapshot_year,
            f.osm_id,
            lower(trim(u.raw_token)) as cuisine_token
        from
            fast_food as f,
            unnest(string_split(replace(f.cuisine_raw, ',', ';'), ';')) as u(raw_token)
        where f.cuisine_raw is not null and trim(u.raw_token) <> ''
    ),

    mapped as (
        select
            t.city_code,
            t.snapshot_year,
            t.osm_id,
            t.cuisine_token,
            m.subtype,
            m.subtype_precedence,
            coalesce(m.requires_format_token, false) as is_qualifier
        from tokens as t
        left join
            {{ ref("seed_fast_food_cuisine_map") }} as m
            on t.cuisine_token = m.cuisine_token
    ),

    unconditional as (
        select distinct city_code, snapshot_year, osm_id, subtype
        from mapped
        where subtype is not null and not is_qualifier
    ),

    effective as (
        select m.*
        from mapped as m
        where
            m.subtype is not null
            and (
                not m.is_qualifier
                or exists (
                    select 1
                    from unconditional as u
                    where
                        u.city_code = m.city_code
                        and u.snapshot_year = m.snapshot_year
                        and u.osm_id = m.osm_id
                        and u.subtype = m.subtype
                )
            )
    ),

    per_poi as (
        select
            city_code,
            snapshot_year,
            osm_id,
            arg_min(subtype, subtype_precedence) as mapped_subtype
        from effective
        group by city_code, snapshot_year, osm_id
    ),

    token_stats as (
        select
            city_code,
            snapshot_year,
            osm_id,
            count(distinct cuisine_token) as cuisine_token_count,
            bool_or(is_qualifier) as has_qualifier_token
        from mapped
        group by city_code, snapshot_year, osm_id
    )

select
    f.city_code,
    f.snapshot_year,
    f.osm_id,
    f.cuisine_raw is not null as has_cuisine_tag,
    coalesce(s.cuisine_token_count, 0) as cuisine_token_count,
    coalesce(s.cuisine_token_count, 0) > 1 as is_multi_value,
    case
        when p.mapped_subtype is not null
        then p.mapped_subtype
        when f.cuisine_raw is not null
        then 'other_tagged'
        else 'untagged'
    end as fast_food_subtype,
    -- internal diagnostic input (domain D1a): a qualifier token present but not
    -- backed by a
    -- format token of its own subtype. Never published.
    (
        p.mapped_subtype is null and coalesce(s.has_qualifier_token, false)
    ) as has_qualifier_only_token
from fast_food as f
left join
    per_poi as p
    on f.city_code = p.city_code
    and f.snapshot_year = p.snapshot_year
    and f.osm_id = p.osm_id
left join
    token_stats as s
    on f.city_code = s.city_code
    and f.snapshot_year = s.snapshot_year
    and f.osm_id = s.osm_id
