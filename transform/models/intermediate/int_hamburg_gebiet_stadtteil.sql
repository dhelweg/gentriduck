-- int_hamburg_gebiet_stadtteil.sql
-- #374: Hamburg statistisches Gebiet (subarea_l2) -> Stadtteil (subarea_l1),
-- one row per Gebiet in the LGV WFS layer (all 943, scored or not), with how
-- each one was assigned. Hamburg-specific (ADR-0005): dim_area_hierarchy's
-- Hamburg Gebiet step reads its edges from here, and int_osm_poi_hamburg
-- reads the outside-city flag.
--
-- =============================================================================
-- Rule (R-C2): the Gebiet code carries its Stadtteil number
-- =============================================================================
-- A Gebiet code is the Stadtteil number followed by a 3-digit Gebiet serial
-- ('41001'..'41012' = Schnelsen, Stadtteil number 41), so
-- stadtteil_nummer = the code minus its last 3 digits. The number is mapped
-- to the current Stadtteil-Schluessel by seed_hamburg_stadtteil_nummer
-- (106 numbers, 104 Stadtteile; 8/9/10 are the former Hamm-Nord/-Mitte/-Sued,
-- all now Hamm 02108). Evidence for the key, verified 2026-12-01 (#374):
-- - Official key: the Sozialmonitoring Integrierte Stadtteilentwicklung (BSW,
-- dl-de/by-2.0; WFS editions 2013-2025 and report annexes "Bericht <E> -
-- Anhang" 2016-2025, Tabellenblatt I) names the Stadtteil of every scored
-- Gebiet. All 862 scored Gebiete agree with the rule once spellings are
-- normalised ('St.Pauli', 'GroßBorstel') and Hamm-Nord/-Mitte/-Sued are
-- read as Hamm (test_374_hh_gebiet_stadtteil_sozialmonitoring_names).
-- - Geometry: LGV WFS HH_WFS_Statistische_Gebiete / HH_WFS_Verwaltungsgrenzen
-- (dl-de/by-2.0). For all 942 Gebiete inside the city, the rule gives the
-- Stadtteil that contains the Gebiet centroid (or, for 90001, whose concave
-- polygon has its centroid 16 m outside itself, the Stadtteil it overlaps
-- 99.99 %), so the rule reproduces the OA-D1b spatial crosswalk
-- (test_374_hh_gebiet_stadtteil_spatial_agreement). Numbers 18, 19, 90, 99
-- and 105 have no scored Gebiet and rest on this geometric check alone.
--
-- Why not centroid containment any more (the OA-D1b method): it needed a
-- nearest-Stadtteil fallback for 2 Gebiete, and the fallback put 106001 in
-- Schnelsen although its code is not Schnelsen's (41) and its polygon lies
-- outside Hamburg. The code is a published key; geometry stays as a check.
--
-- =============================================================================
-- 106001: outside the city, no Stadtteil
-- =============================================================================
-- The WFS feature 106001 is an axis-aligned 5-vertex rectangle
-- (flaeche 17,496,744 m2, centroid about 9.904 E / 53.713 N, near
-- Quickborn, Schleswig-Holstein). It overlaps no Stadtteil, and the other 942
-- Gebiete already tile the city (754.58 km2 = the Stadtteil and Bezirk
-- totals), so there is no gap in Hamburg it could belong to; Stadtteil
-- number 106 has no other Gebiet and no Sozialmonitoring score. It is a
-- placeholder geometry in the source, not a Hamburg area. Rule: a Gebiet
-- with less than half of its area inside the union of the Stadtteil
-- polygons is outside the city -- no Stadtteil, and (int_osm_poi_hamburg)
-- no POIs, so its OSM POIs leave the Hamburg city totals like any other
-- POI beyond the city boundary. Every inside Gebiet has a share of ~1.0.
--
-- assignment_method:
-- 'code_prefix'               -- the rule above (expected: 942)
-- 'unassigned_outside_city'   -- outside the city, no parent (expected:
-- 106001 only)
-- 'nearest_centroid_fallback' -- LAST RESORT, expected 0: an inside-city
-- Gebiet whose Stadtteil number is not in the seed (a new number in a
-- future WFS edition). Assigned by the OA-D1b method (centroid in polygon,
-- else nearest polygon by ST_Distance) so the hierarchy stays complete,
-- but test_374_hh_gebiet_stadtteil_method_counts fails until the seed is
-- extended.
--
-- GATE: methodology-bearing (spatial method of a hierarchy edge and the
-- Hamburg POI city totals) -- geo-DS + domain-expert R-C1 sign-off.
{{
    config(
        materialized="table",
        meta={"dbt_meta_owner": "data-engineer"},
    )
}}

with
    gebiete as (
        select distinct city_code, area_code, geometry_wkb
        from {{ ref("stg_hamburg_geo") }}
        where
            city_code = 'HH' and area_level = 'subarea_l2' and geometry_wkb is not null
    ),

    stadtteile as (
        select distinct area_code as stadtteil_code, geometry_wkb
        from {{ ref("stg_hamburg_geo") }}
        where
            city_code = 'HH' and area_level = 'subarea_l1' and geometry_wkb is not null
    ),

    gebiet_geoms as (
        select
            city_code,
            area_code as gebiet_code,
            -- Stadtteil number = the code minus its 3-digit Gebiet serial.
            try_cast(
                substr(area_code, 1, length(area_code) - 3) as integer
            ) as stadtteil_nummer,
            st_geomfromwkb(geometry_wkb) as geom
        from gebiete
    ),

    -- Area of each Gebiet inside each Stadtteil it intersects (both layers
    -- EPSG:25832, ADR-0014 -- areas in m2, no reprojection).
    gebiet_overlaps as (
        select
            g.gebiet_code,
            s.stadtteil_code,
            st_area(
                st_intersection(g.geom, st_geomfromwkb(s.geometry_wkb))
            ) as overlap_m2
        from gebiet_geoms as g
        inner join
            stadtteile as s on st_intersects(g.geom, st_geomfromwkb(s.geometry_wkb))
    ),

    in_city as (
        select
            g.gebiet_code,
            coalesce(sum(o.overlap_m2), 0)
            / nullif(st_area(any_value(g.geom)), 0) as in_city_area_share,
            arg_max(o.stadtteil_code, o.overlap_m2) as dominant_overlap_stadtteil_code
        from gebiet_geoms as g
        left join gebiet_overlaps as o on g.gebiet_code = o.gebiet_code
        group by g.gebiet_code
    ),

    -- LAST RESORT (expected 0 rows -- see header): the OA-D1b centroid rule,
    -- centroid in a Stadtteil polygon, else the nearest one by ST_Distance,
    -- tie-break on stadtteil_code.
    nearest_centroid as (
        select gebiet_code, stadtteil_code
        from
            (
                select
                    g.gebiet_code,
                    s.stadtteil_code,
                    row_number() over (
                        partition by g.gebiet_code
                        order by
                            st_distance(
                                st_centroid(g.geom), st_geomfromwkb(s.geometry_wkb)
                            ) asc,
                            s.stadtteil_code asc
                    ) as rn
                from gebiet_geoms as g
                inner join stadtteile as s on true
            ) as ranked
        where rn = 1
    ),

    assigned as (
        select
            g.city_code,
            g.gebiet_code,
            g.stadtteil_nummer,
            c.in_city_area_share,
            c.dominant_overlap_stadtteil_code,
            case
                when coalesce(c.in_city_area_share, 0) < 0.5
                then 'unassigned_outside_city'
                when k.stadtteil_code is not null
                then 'code_prefix'
                else 'nearest_centroid_fallback'
            end as assignment_method,
            k.stadtteil_code as prefix_stadtteil_code,
            n.stadtteil_code as nearest_stadtteil_code
        from gebiet_geoms as g
        left join in_city as c on g.gebiet_code = c.gebiet_code
        left join
            {{ ref("seed_hamburg_stadtteil_nummer") }} as k
            on g.stadtteil_nummer = k.stadtteil_nummer
        left join nearest_centroid as n on g.gebiet_code = n.gebiet_code
    )

select
    city_code,
    gebiet_code,
    stadtteil_nummer,
    case
        assignment_method
        when 'code_prefix'
        then prefix_stadtteil_code
        when 'nearest_centroid_fallback'
        then nearest_stadtteil_code
    end as stadtteil_code,
    assignment_method,
    assignment_method = 'unassigned_outside_city' as is_outside_city,
    in_city_area_share,
    dominant_overlap_stadtteil_code
from assigned
