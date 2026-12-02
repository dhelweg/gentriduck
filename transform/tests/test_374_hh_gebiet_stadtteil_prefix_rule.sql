-- test_374_hh_gebiet_stadtteil_prefix_rule.sql
-- #374: every Hamburg Gebiet's Stadtteil in dim_area_hierarchy equals the
-- Gebiet-code prefix rule -- Stadtteil number = the code minus its last 3
-- digits, looked up in seed_hamburg_stadtteil_nummer (8/9/10 -> Hamm). The
-- prefix is re-derived here from the code string, not read from
-- int_hamburg_gebiet_stadtteil.stadtteil_nummer.
-- Checks, over all WFS Gebiete (stg_hamburg_geo, scored or not):
-- - an inside-city Gebiet whose number is in the seed has exactly one edge,
-- to the seed's Stadtteil;
-- - a Gebiet flagged outside the city has no edge;
-- - no Hamburg Gebiet edge points at a code that is not a WFS Gebiet.
-- Returns one row per violation. Zero rows = pass.
{{ config(severity="error") }}

with
    gebiete as (
        select distinct area_code
        from {{ ref("stg_hamburg_geo") }}
        where city_code = 'HH' and area_level = 'subarea_l2'
    ),

    expected as (
        select
            g.area_code,
            k.stadtteil_code as prefix_stadtteil_code,
            coalesce(gs.is_outside_city, false) as is_outside_city
        from gebiete as g
        left join
            {{ ref("seed_hamburg_stadtteil_nummer") }} as k
            on try_cast(substr(g.area_code, 1, length(g.area_code) - 3) as integer)
            = k.stadtteil_nummer
        left join
            {{ ref("int_hamburg_gebiet_stadtteil") }} as gs
            on g.area_code = gs.gebiet_code
    ),

    edges as (
        select area_code, parent_area_code, count(*) over (partition by area_code) as n
        from {{ ref("dim_area_hierarchy") }}
        where city_code = 'HH' and area_level = 'subarea_l2'
    )

select
    e.area_code,
    e.prefix_stadtteil_code as expected_parent,
    h.parent_area_code as actual_parent,
    case
        when e.is_outside_city
        then 'outside_city_gebiet_has_edge'
        when h.area_code is null
        then 'missing_edge'
        when h.n > 1
        then 'duplicate_edge'
        else 'parent_differs_from_prefix_rule'
    end as violation
from expected as e
left join edges as h on e.area_code = h.area_code
where
    (e.is_outside_city and h.area_code is not null)
    or (
        not e.is_outside_city
        and e.prefix_stadtteil_code is not null
        and (
            h.area_code is null
            or h.n > 1
            or h.parent_area_code != e.prefix_stadtteil_code
        )
    )
union all
select
    h.area_code,
    cast(null as varchar) as expected_parent,
    h.parent_area_code as actual_parent,
    'edge_for_unknown_gebiet' as violation
from edges as h
left join gebiete as g on h.area_code = g.area_code
where g.area_code is null
