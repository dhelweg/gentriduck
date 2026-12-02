-- test_374_hh_poi_city_total_inside_stadtteil.sql
-- #374 (geo triage condition 2): no POI in a Hamburg stock or city total lies
-- outside a Stadtteil. Every Hamburg area_code carrying POIs -- in the POI
-- join (int_osm_poi_hamburg), in the C5 counts and city totals
-- (int_poi_c5_share_native) and in the OA panel stocks and city stocks
-- (int_poi_oa_native_panel) -- must be a Gebiet with a Stadtteil edge in
-- dim_area_hierarchy. Before #374, 106001 (outside the city) carried 200 to
-- 458 POIs a year (2019-2025) into these totals.
-- Returns one row per offending (source_model, area_code). Zero rows = pass.
{{ config(severity="error") }}

with
    edges as (
        select area_code
        from {{ ref("dim_area_hierarchy") }}
        where city_code = 'HH' and area_level = 'subarea_l2'
    ),

    poi_areas as (
        select distinct 'int_osm_poi_hamburg' as source_model, area_code
        from {{ ref("int_osm_poi_hamburg") }}
        where area_code is not null
        union all
        select distinct 'int_poi_c5_share_native' as source_model, area_code
        from {{ ref("int_poi_c5_share_native") }}
        where city_code = 'HH' and total_poi_count > 0
        union all
        select distinct 'int_poi_oa_native_panel' as source_model, area_code
        from {{ ref("int_poi_oa_native_panel") }}
        where city_code = 'HH' and parent_stock_local > 0
    )

select p.source_model, p.area_code
from poi_areas as p
left join edges as e on p.area_code = e.area_code
where e.area_code is null
