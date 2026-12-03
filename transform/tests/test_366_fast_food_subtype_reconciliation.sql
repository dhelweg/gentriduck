-- #366 reconciliation: per city x snapshot, the fast_food_subtype counts sum to the
-- count of
-- poi_type = 'Other Fast Food' POIs in stg_osm_poi (no row lost or duplicated by the
-- multi-value
-- split), and the coverage model's n_fast_food agrees. Zero rows = pass.
with
    src as (
        select city_code, snapshot_year, count(*) as n_src
        from {{ ref("stg_osm_poi") }}
        where poi_type = 'Other Fast Food'
        group by city_code, snapshot_year
    ),
    sub as (
        select city_code, snapshot_year, count(*) as n_sub
        from {{ ref("int_osm_fast_food_subtype") }}
        group by city_code, snapshot_year
    ),
    cov as (
        select city_code, snapshot_year, n_fast_food
        from {{ ref("int_osm_fast_food_cuisine_coverage") }}
    )
select
    coalesce(src.city_code, sub.city_code) as city_code,
    coalesce(src.snapshot_year, sub.snapshot_year) as snapshot_year,
    src.n_src,
    sub.n_sub,
    cov.n_fast_food
from src
full outer join
    sub on src.city_code = sub.city_code and src.snapshot_year = sub.snapshot_year
left join
    cov
    on coalesce(src.city_code, sub.city_code) = cov.city_code
    and coalesce(src.snapshot_year, sub.snapshot_year) = cov.snapshot_year
where src.n_src is distinct from sub.n_sub or sub.n_sub is distinct from cov.n_fast_food
