-- test_dominance_even_cell_is_tied.sql
-- #379 (domain sign-off D4 of #363): known-tie check that does not depend on
-- any particular row existing. A group cell with n_children > 1 whose
-- top_share equals 1 / n_children (to 9 decimals, the tie-break's own
-- rounding) is perfectly even -- every child holds the maximum share -- so it
-- MUST be flagged is_top_tied with n_top_tied = n_children. Conversely a cell
-- with n_top_tied tied children cannot have top_share above 1 / n_top_tied.
-- Returns violating rows; zero rows = test passes. Vacuously passes when no
-- perfectly even cell exists in the data.
select
    city_code,
    snapshot_year,
    area_code,
    area_vintage,
    weight_variant,
    dominance_group,
    n_children,
    n_top_tied,
    is_top_tied,
    top_share
from {{ ref("mart_poi_dominance") }}
where
    area_code is not null
    and (
        (
            n_children > 1
            and abs(top_share * n_children - 1) < 1e-8
            and (not is_top_tied or n_top_tied != n_children)
        )
        or (top_share * n_top_tied > 1 + 1e-8)
    )
