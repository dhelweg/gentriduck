-- test_374_hh_gebiet_stadtteil_method_counts.sql
-- #374: expected use of the non-rule paths in int_hamburg_gebiet_stadtteil.
-- - 'nearest_centroid_fallback' (last resort for a Stadtteil number missing
-- from seed_hamburg_stadtteil_nummer): expected 0. A row here means a new
-- number appeared in the WFS -- check it and extend the seed; do not accept a
-- nearest-centroid parent silently (that fallback put 106001 in Schnelsen).
-- - 'unassigned_outside_city': expected exactly {'106001'} (the placeholder
-- rectangle near Quickborn, checked against the live WFS 2026-12-01). Any
-- other Gebiet here, or 106001 missing, needs a look.
-- Replaces test_dim_area_hierarchy_hh_l2_fallback_guard (#282), which guarded
-- the OA-D1b nearest-Stadtteil fallback this rule retires.
-- Returns one row per unexpected Gebiet. Zero rows = pass.
{{ config(severity="error") }}

with
    expected_outside(gebiet_code) as (values ('106001')),

    gs as (
        select gebiet_code, assignment_method
        from {{ ref("int_hamburg_gebiet_stadtteil") }}
    )

select gebiet_code, assignment_method, 'fallback_used' as violation
from gs
where assignment_method = 'nearest_centroid_fallback'
union all
select gebiet_code, assignment_method, 'unexpected_outside_city' as violation
from gs
where
    assignment_method = 'unassigned_outside_city'
    and gebiet_code not in (select e.gebiet_code from expected_outside as e)
union all
select
    e.gebiet_code,
    gs.assignment_method,
    'expected_outside_city_not_flagged' as violation
from expected_outside as e
inner join gs on e.gebiet_code = gs.gebiet_code
where gs.assignment_method != 'unassigned_outside_city'
