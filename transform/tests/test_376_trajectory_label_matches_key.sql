-- test_376_trajectory_label_matches_key.sql
-- #376 (docs/epic-g/376-trajectory-label-proposal.md §3, §5 L6): trajectory_label must
-- agree with the trajectory_type key in fct_gentrification_trajectory. Every
-- (trajectory_type, n_editions band) maps to exactly one pinned label (the `expected`
-- CTE):
-- - the four non-mixed keys map to their label regardless of n_editions;
-- - `mixed` with n_editions >= 2 -> 'No clear direction';
-- - `mixed` with n_editions <= 1 -> 'Too few readings' (so 'Too few readings' occurs
-- only where n_editions <= 1, and a one-reading area is never labelled as a swing).
-- A key with no pinned row (a new, unmapped key) or a label that differs from its
-- pinned label is a failure, so a trajectory key can never reach the site unlabelled
-- or mislabelled.
--
-- Returns rows that VIOLATE the invariant. Zero rows = pass.
with
    expected as (
        select t.trajectory_type, t.min_editions, t.max_editions, t.trajectory_label
        from
            (
                values
                    ('improving', 0, 1000000, 'Status class rose'),
                    ('declining', 0, 1000000, 'Status class fell'),
                    (
                        'stable-established',
                        0,
                        1000000,
                        'Stayed at middle or high status'
                    ),
                    (
                        'persistently-deprived',
                        0,
                        1000000,
                        'Stayed at low or very low status'
                    ),
                    ('mixed', 2, 1000000, 'No clear direction'),
                    ('mixed', 0, 1, 'Too few readings')
            ) as t(trajectory_type, min_editions, max_editions, trajectory_label)
    )

select
    f.city_code,
    f.area_code,
    f.area_vintage,
    f.trajectory_type,
    f.n_editions,
    f.trajectory_label,
    ex.trajectory_label as expected_trajectory_label
from {{ ref("fct_gentrification_trajectory") }} as f
left join
    expected as ex
    on f.trajectory_type = ex.trajectory_type
    and f.n_editions between ex.min_editions and ex.max_editions
where
    ex.trajectory_label is null
    or f.trajectory_label is distinct from ex.trajectory_label
