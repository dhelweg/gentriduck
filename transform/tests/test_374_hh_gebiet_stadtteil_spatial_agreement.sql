-- test_374_hh_gebiet_stadtteil_spatial_agreement.sql
-- #374, R-C2 geometric check of seed_hamburg_stadtteil_nummer: for every
-- Gebiet assigned by the code-prefix rule, the Stadtteil it overlaps most
-- (LGV WFS polygons, EPSG:25832) is the assigned one, and the Gebiet lies
-- inside the city (in_city_area_share >= 0.99). This covers the Stadtteil
-- numbers without a scored Gebiet (18, 19, 90, 99, 105) and the unscored
-- Gebiete, and would catch a seed row pointing at the wrong Stadtteil or a
-- redrawn boundary in a future WFS edition.
-- Returns one row per violation. Zero rows = pass.
{{ config(severity="error") }}

select gebiet_code, stadtteil_code, dominant_overlap_stadtteil_code, in_city_area_share
from {{ ref("int_hamburg_gebiet_stadtteil") }}
where
    assignment_method = 'code_prefix'
    and (
        dominant_overlap_stadtteil_code is distinct from stadtteil_code
        or in_city_area_share < 0.99
    )
