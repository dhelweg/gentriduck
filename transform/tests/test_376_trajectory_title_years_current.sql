{{ config(severity="warn") }}
-- test_376_trajectory_title_years_current.sql
-- #376 (domain follow-up F2, docs/epic-g/376-domain-signoff.md): the published BigValue
-- titles "Status trajectory, 2021–2025" (Berlin) and "Status trajectory, 2019–2025"
-- (Hamburg) hard-code the trajectory window years. This WARN-only guard fires when the
-- citywide min(first_edition) / max(last_edition) of fct_gentrification_trajectory
-- for the
-- published vintage stop matching those years (for example when the 2027 editions
-- land and
-- the #159 window moves). It warns instead of failing because new data is legitimate;
-- the
-- warning is a prompt to update the titles. (Hard-coding sits in this test and the page
-- titles only, never in a shared model.)
--
-- When it fires, update the years in the four BigValue titles (and the methodology §3
-- "Status trajectory (not a stage)" sentence):
-- - web/pages/berlin/area/[code].md
-- - web/pages/berlin/area-detail.md
-- - web/pages/hamburg/area/[code].md
-- - web/pages/hamburg/area-detail.md
--
-- Returns the (city, vintage) rows whose window no longer matches. Zero rows = pass.
with
    expected as (
        select t.city_code, t.area_vintage, t.first_year, t.last_year
        from
            (
                values ('BER', 'lor_2021', 2021, 2025), ('HH', 'current', 2019, 2025)
            ) as t(city_code, area_vintage, first_year, last_year)
    ),

    actual as (
        select
            city_code,
            area_vintage,
            min(first_edition) as first_year,
            max(last_edition) as last_year
        from {{ ref("fct_gentrification_trajectory") }}
        group by city_code, area_vintage
    )

select
    ex.city_code,
    ex.area_vintage,
    ex.first_year as title_first_year,
    ex.last_year as title_last_year,
    a.first_year as data_first_year,
    a.last_year as data_last_year
from expected as ex
left join actual as a on ex.city_code = a.city_code and ex.area_vintage = a.area_vintage
where
    a.first_year is distinct from ex.first_year
    or a.last_year is distinct from ex.last_year
