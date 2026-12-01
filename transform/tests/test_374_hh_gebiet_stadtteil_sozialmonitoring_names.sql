-- test_374_hh_gebiet_stadtteil_sozialmonitoring_names.sql
-- #374, R-C2 official key: the Sozialmonitoring Integrierte
-- Stadtteilentwicklung (BSW, dl-de/by-2.0) names the Stadtteil of every scored
-- Gebiet, in the WFS editions (stg_hamburg_sozialmonitoring, 2013-2025) and
-- the report annexes (stg_hamburg_sozialmonitoring_indicators, 2016-2025).
-- For every (edition, Gebiet) the named Stadtteil must equal the WFS name of
-- the Stadtteil dim_area_hierarchy assigns.
-- Name normalisation: lower case without spaces, dots, colons and hyphens
-- (the sources write 'St.Pauli', 'St:Pauli', 'GroßBorstel',
-- 'KleinerGrasbrook'); Hamm-Nord, Hamm-Mitte and Hamm-Süd -- the former
-- Stadtteile, named so in earlier editions -- read as Hamm.
-- Returns one row per mismatching (source, edition, Gebiet). Zero rows = pass.
{{ config(severity="error") }}

with
    named as (
        select 'wfs' as src, edition, area_code, stadtteil_name
        from {{ ref("stg_hamburg_sozialmonitoring") }}
        where area_code is not null and nullif(trim(stadtteil_name), '') is not null
        union all
        select distinct
            'annex' as src,
            edition_year as edition,
            gebiet_id as area_code,
            stadtteil_name
        from {{ ref("stg_hamburg_sozialmonitoring_indicators") }}
        where gebiet_id is not null and nullif(trim(stadtteil_name), '') is not null
    ),

    stadtteil_names as (
        select distinct area_code, area_name
        from {{ ref("stg_hamburg_geo") }}
        where city_code = 'HH' and area_level = 'subarea_l1'
    ),

    edges as (
        select area_code, parent_area_code
        from {{ ref("dim_area_hierarchy") }}
        where city_code = 'HH' and area_level = 'subarea_l2'
    ),

    compared as (
        select
            n.src,
            n.edition,
            n.area_code,
            n.stadtteil_name as source_name,
            s.area_name as assigned_name,
            regexp_replace(lower(n.stadtteil_name), '[\s.:-]', '', 'g') as src_norm,
            regexp_replace(lower(s.area_name), '[\s.:-]', '', 'g') as assigned_norm
        from named as n
        left join edges as e on n.area_code = e.area_code
        left join stadtteil_names as s on e.parent_area_code = s.area_code
    )

select src, edition, area_code, source_name, assigned_name
from compared
where
    assigned_norm is null
    or case
        when src_norm in ('hammnord', 'hammmitte', 'hammsüd') then 'hamm' else src_norm
    end
    != assigned_norm
