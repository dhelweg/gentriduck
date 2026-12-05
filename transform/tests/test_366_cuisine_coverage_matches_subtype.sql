-- #366: cuisine_tag_coverage equals an independent recount from stg_osm_poi (tagged /
-- all) and
-- the untagged subtype count equals n_fast_food - n_tagged. Zero rows = pass.
with
    ind as (
        select
            city_code,
            snapshot_year,
            count(*) as n_all,
            count(*) filter (where nullif(trim(cuisine), '') is not null) as n_tag
        from {{ ref("stg_osm_poi") }}
        where poi_type = 'Other Fast Food'
        group by city_code, snapshot_year
    ),
    unt as (
        select city_code, snapshot_year, count(*) as n_untagged
        from {{ ref("int_osm_fast_food_subtype") }}
        where fast_food_subtype = 'untagged'
        group by city_code, snapshot_year
    )
select c.city_code, c.snapshot_year
from {{ ref("int_osm_fast_food_cuisine_coverage") }} as c
inner join ind on c.city_code = ind.city_code and c.snapshot_year = ind.snapshot_year
left join unt on c.city_code = unt.city_code and c.snapshot_year = unt.snapshot_year
where
    c.n_tagged <> ind.n_tag
    or abs(c.cuisine_tag_coverage - ind.n_tag::double / ind.n_all) > 1e-12
    or coalesce(unt.n_untagged, 0) <> ind.n_all - ind.n_tag
