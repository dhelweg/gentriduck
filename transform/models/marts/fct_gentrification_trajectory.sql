-- fct_gentrification_trajectory.sql
-- R-A8 (#78): Longitudinal gentrification trajectory & stage model (2013–2025).
--
-- Classifies each PLR's social-status trajectory across the full MSS time series
-- (editions: 2013, 2015, 2017, 2019, 2021, 2023, 2025 — up to 7 biennial observations)
-- into one of five trajectory types aligned with Dangschat's (1988) double
-- invasion-succession cycle and the Döring & Ulbricht (2016) vulnerability framework.
--
-- Theory basis (R-C2 grounding rule):
-- Dangschat (1988): double invasion-succession cycle — pioneers → gentrifiers →
-- displacement pressure; early upgrading then accelerating escalation.
-- Thesis §3.2 (Gentrifizierung als Prozess): phases of the gentrification process.
-- ADR-0008 (R-A7 #77): multi-dimensional typology; D1 = social-status outcome.
-- Döring & Ulbricht (2016): vulnerability-positive orientation; persistently
-- deprived areas as the pre-gentrification frontier.
--
-- Trajectory classification method:
-- Rule-based trend analysis on D1 status_index across all available MSS editions.
-- D1 ordinal: 1=hoch (least deprived) … 4=sehr_niedrig (most deprived).
-- Vulnerability-positive: higher status_index = more deprived / more vulnerable.
--
-- FIVE trajectory types:
-- 1. 'stable-established'    — consistently low status_index (1–2) throughout;
-- no sustained worsening trend. Thesis: outer-city
-- affluent areas. (Dangschat: pre-invasion stable zone)
-- 2. 'persistently-deprived' — consistently high status_index (3–4) throughout;
-- no material improvement. Thesis: chronic deprivation
-- zones. (Dangschat: more deprived / more vulnerable zone)
-- 3. 'improving'             — status_index decreased materially over the panel
-- (area status improved, deprivation fell). Could
-- indicate gentrification-driven displacement complete,
-- or genuine social mobility. Requires domain
-- interpretation. (Dangschat: succession complete or
-- upgrading under way)
-- 4. 'declining'             — status_index increased materially over the panel
-- (deprivation worsened). Counter-gentrification or
-- suburban decline trajectory. Escalation of
-- vulnerability.
-- 5. 'mixed'                 — significant within-panel variation without a clear
-- dominant trend; or trajectory type indeterminate from
-- available editions. E.g. V-shaped (improved then
-- worsened) or N-shaped; or only one edition available.
--
-- LOR vintage handling (geo-DS condition, index-definition.md §2.5; R-A3 geo C4):
-- The 2021 LOR reform redistributed 447 → 542 PLRs; int_gentrification_ts
-- carries area_vintage='lor_pre2021' for editions ≤2019 and 'lor_2021' for ≥2021.
-- Cross-vintage deltas MUST NOT be computed directly because the same area_code
-- may refer to different geographic boundaries on each side of the reform.
-- Trajectories are computed within EACH VINTAGE SEPARATELY and then unioned:
-- - lor_pre2021 trajectory uses editions 2013, 2015, 2017, 2019 (4 observations)
-- - lor_2021 trajectory uses editions 2021, 2023, 2025 (3 observations)
-- A per-PLR summary uses the lor_2021 trajectory where available; the lor_pre2021
-- trajectory is surfaced alongside for comparison and is not combined arithmetically
-- with the lor_2021 values.
--
-- Output grain:
-- (city_code, area_code, area_vintage) — one trajectory summary per PLR per vintage.
-- The companion per-year view (fct_gentrification_change) already covers the
-- year-level grain; this mart adds the across-time trajectory classification.
--
-- Validation:
-- Cross-checked against seed_gentrification_ground_truth labels via R-B2 back-test.
-- Known hotspot PLRs (persistently deprived) and coldspot PLRs (stable-established)
-- validated in analysis/backtest_index.py.
--
-- BERLIN-ONLY SCOPE, HISTORICAL (#125, staging decision -- not a methodology
-- change): as of the H1 (#40) integration, int_gentrification_ts also carries
-- Hamburg rows (city_code='HH', ADR-0014). This mart stayed Berlin-only for a
-- time: the trajectory thresholds (status_delta >= 1, status_range <= 1, etc.)
-- were derived and back-tested (R-B2) against Berlin's biennial MSS panel and
-- had not been reviewed for Hamburg's annual Sozialmonitoring panel, and the H1
-- sign-offs (docs/epic-h/H1-geo-signoff.md, H1-domain-signoff.md) scoped their
-- PASS to int_gentrification_ts pipeline wiring only ("no dashboard/report is
-- published from it yet").
-- METHODOLOGY QUESTION flagged for the gate (#125): do these Berlin-calibrated
-- trajectory thresholds transfer to Hamburg's annual (not biennial) cadence
-- unmodified, or does "status_delta >= 1 within the panel" mean something
-- different when editions are 1 year apart instead of 2? Answered by H-C2
-- (#159) below: yes, once the classification input is bounded to a matched
-- year-span window -- see #314 update further down for how Hamburg was
-- subsequently admitted into this mart using that fix.
--
-- H-C2 (#159) matched year-span classification window (geo-DS spike
-- docs/epic-h/159-hc2-geo-spike.md): the METHODOLOGY QUESTION above is answered
-- for the panel-length dimension by bounding the `ts` CTE's input to each
-- (city_code, area_vintage)'s most recent `trajectory_window_years` (dbt var,
-- default 6, transform/dbt_project.yml) years, rather than every ingested
-- edition. Rationale (panel-length vs rate-of-change conflation): the
-- `status_delta >= 1` first-to-last check integrates over however many years
-- the panel spans, so an unbounded 12-year Hamburg panel (13 annual editions)
-- encodes a ~3x slower per-year rate than Berlin's 4-6 year panels for the
-- identical "+/-1 ordinal step" threshold, inflating Hamburg's improving+
-- declining share from ~14-16% (Berlin-length window) to 21.5% (full panel) --
-- see the spike's evidence (2). The spike separately confirmed (evidence
-- section 2 of the same doc) that the `status_range <= 1` stability check does
-- NOT need a matching cadence fix: Hamburg's status_index is sticky (64% of
-- areas never move, only 4.3% exceed range 1, across all 13 annual editions),
-- so "more editions -> more wobble" does not materialize and the range
-- tolerance is left unchanged.
-- A year-span window (not an edition-count window) is used because it is
-- cadence-agnostic -- correct for any future city regardless of annual,
-- biennial, or other cadence -- per the spike's R1. `trajectory_window_years =
-- 6` is chosen because it equals Berlin's longest single-vintage span
-- (lor_pre2021, 2013-2019), which makes the window a PROVABLE NO-OP FOR
-- BERLIN: lor_pre2021 (max=2019, span 6yr, 4 editions) and lor_2021 (max=2025,
-- span 4yr, 3 editions) both already fall within a 6-year window, so every
-- edition is retained and Berlin's published trajectory_type classifications
-- are unchanged -- verified by direct before/after warehouse comparison (see
-- H-C2 #159 PR). This is why the fix needs no R-B2 re-calibration. For Hamburg
-- (city_code='HH', area_vintage='current', max=2025) the window trims the
-- input to snapshot_year >= 2019, i.e. ~7 of the 13 annual editions (2019-2025,
-- a 6-year span) -- Berlin-comparable. At the time #159 landed, Hamburg rows
-- were still excluded upstream of this window filter (see the now-superseded
-- H3/#314-history note below); #314 (below) subsequently admitted them.
-- Left out of scope (spike R2, Berlin-affecting): endpoint-only status_delta
-- (first vs last edition only, ignoring interior years) is fragile --
-- ~19-25% of Hamburg's full-panel trend calls flip under 3-edition-smoothed
-- endpoints -- but fixing that (smoothing or a regression slope) would change
-- Berlin's output too and would reopen the R-B2 back-test; deferred to a
-- future issue if pursued, and would need its own fresh dual sign-off.
-- #159 itself did NOT widen accepted_values beyond ["BER"] (spike R4) -- it
-- was Berlin-output-preserving groundwork, not a Hamburg-publication decision;
-- publishing Hamburg trajectories needed a separate fresh geo-DS +
-- domain-expert dual sign-off referencing this spike, per the #125/#158
-- precedent. That sign-off is #314's job (see below).
--
-- H3 (#237) scope guard, HISTORICAL -- superseded by #314 below: the H3 dual
-- sign-off (docs/epic-h/H3-geo-signoff.md, H3-domain-signoff.md) admitted
-- Hamburg into gentrification_index ONLY, and widened the global
-- `published_cities` var to ["BER","HH"] to do so (see dbt_project.yml). H3
-- condition 4 required this trajectory mart remain city_code='BER' -- the
-- Berlin-calibrated trajectory thresholds (status_delta >= 1, status_range <=
-- 1) had not yet been reviewed against Hamburg's annual cadence at that time,
-- so the `ts_with_vintage_max` CTE filtered on a literal city_code='BER'
-- instead of published_cities_filter, decoupling this mart's scope from the
-- publication-readiness var that gentrification_index shared with Hamburg.
--
-- #314 (Hamburg admission into this mart): with #159's cadence-normalized
-- `trajectory_window_years` window dual-signed-off PASS
-- (docs/epic-h/159-hc2-geo-signoff.md, 159-hc2-domain-signoff.md) and this
-- ticket's own fresh dual sign-off (docs/epic-h/314-*-signoff.md) confirming
-- the widening itself is faithful (per the #237/#302/#303 admission-into-mart
-- precedent), the H3 scope guard above is lifted: `ts_with_vintage_max` now
-- filters via the `published_cities_filter` macro (see macros/
-- published_cities_filter.sql; currently ["BER","HH"], dbt_project.yml)
-- instead of a literal 'BER', and Hamburg rows
-- are classified using the SAME #159 window/thresholds as Berlin -- no
-- Hamburg-specific re-derivation, per #159's own finding that the thresholds
-- transfer once the input window is span-matched. `accepted_values` in
-- schema.yml is correspondingly widened to ["BER","HH"]. Berlin's output is
-- unaffected (still the #159 no-op guarantee); see docs/epic-h/159-hc2-geo-spike.md
-- §evidence and this file's PR for the before/after regression check.
--
-- dbt_meta_owner: data-engineer
-- geo-ds-sign-off: docs/methodology/R-B2-geo-signoff.md (R-B2 #71 PASS used as basis)
-- geo-ds-spike: docs/epic-h/159-hc2-geo-spike.md (H-C2 #159, matched-window fix)
-- geo-ds-sign-off: docs/epic-h/159-hc2-geo-signoff.md (H-C2 #159 PASS, window fix)
-- domain-sign-off: docs/epic-h/159-hc2-domain-signoff.md (H-C2 #159 PASS, window fix)
-- geo-ds-sign-off: docs/epic-h/314-*-geo-signoff.md (#314, HH admission -- pending)
-- domain-sign-off: docs/epic-h/314-*-domain-signoff.md (#314, HH admission -- pending)
-- depends_on: {{ ref('int_gentrification_ts') }}
{{
    config(
        materialized="table",
        meta={
            "dbt_meta_owner": "data-engineer",
            "trajectory_method": (
                "Rule-based trend on D1 status_index within LOR vintage. "
                "Dangschat (1988) theory. R-A8 #78."
            ),
        },
    )
}}

with
    -- Raw panel from int_gentrification_ts (all editions, inhabited PLRs only),
    -- annotated with each (city_code, area_vintage)'s most recent edition year
    -- so the H-C2 (#159) window filter below can bound the classification
    -- input to a matched year-span (see header note).
    -- Window function is materialized here, then filtered in the next CTE,
    -- because a window function cannot be referenced in the WHERE clause of
    -- the SELECT that defines it (same two-layer pattern as
    -- int_poi_status_dynamism.sql's header note on DuckDB's window-function
    -- restrictions).
    ts_with_vintage_max as (
        select
            city_code,
            area_code,
            area_vintage,
            snapshot_year,
            status_index,
            dynamik_index,
            typology_stage,
            is_uninhabited,
            max(snapshot_year) over (
                partition by city_code, area_vintage
            ) as vintage_max_year
        from {{ ref("int_gentrification_ts") }}
        -- #314: widened from a literal city_code='BER' filter (H3 #237 scope
        -- guard, now lifted -- see header note) to published_cities_filter, so
        -- Hamburg (city_code='HH') is admitted into this mart using the SAME
        -- #159 (docs/epic-h/159-hc2-geo-spike.md) cadence-normalized
        -- trajectory_window_years=6 window and unmodified thresholds as
        -- Berlin -- no Hamburg-specific re-derivation, per #159's finding that
        -- the Berlin-calibrated thresholds transfer once the input window is
        -- span-matched. Berlin rows are unaffected: published_cities currently
        -- resolves to ["BER","HH"] (dbt_project.yml), a superset of the prior
        -- literal 'BER' filter, so no Berlin row is newly excluded or altered.
        where is_uninhabited = false and {{ published_cities_filter("city_code") }}
    ),

    -- H-C2 (#159): restrict the classification input to each
    -- (city_code, area_vintage)'s most recent `trajectory_window_years` (var,
    -- default 6) years -- a matched year-span window, not an edition-count
    -- window (cadence-agnostic; see header note). Provable no-op for Berlin:
    -- lor_pre2021 (max=2019) keeps snapshot_year >= 2013 = all 4 editions;
    -- lor_2021 (max=2025) keeps snapshot_year >= 2019 = all 3 editions.
    ts as (
        select
            city_code,
            area_code,
            area_vintage,
            snapshot_year,
            status_index,
            dynamik_index,
            typology_stage,
            is_uninhabited
        from ts_with_vintage_max
        where
            snapshot_year
            >= (vintage_max_year - {{ var('trajectory_window_years', 6) }})
    ),

    -- Pivot to per-PLR per-vintage aggregate statistics
    -- Compute: count of editions, first/last status_index, min/max, mean, std
    -- These feed the trajectory classification rule.
    -- Cross-vintage boundary is enforced by partitioning on area_vintage.
    per_plr_agg as (
        select
            city_code,
            area_code,
            area_vintage,
            count(snapshot_year) as n_editions,
            min(snapshot_year) as first_edition,
            max(snapshot_year) as last_edition,
            -- First and last D1 status within this vintage (for trend direction)
            first(status_index order by snapshot_year) as status_index_first,
            last(status_index order by snapshot_year) as status_index_last,
            min(status_index) as status_index_min,
            max(status_index) as status_index_max,
            avg(status_index) as status_index_mean,
            -- Status delta: positive = worsened; negative = improved.
            -- Only meaningful if n_editions > 1 within this vintage.
            (
                last(status_index order by snapshot_year)
                - first(status_index order by snapshot_year)
            ) as status_delta,
            -- Range of status values within this vintage (volatility measure)
            (max(status_index) - min(status_index)) as status_range,
            -- Dominant typology stage: most frequent typology_stage across editions
            mode(typology_stage) as dominant_stage,
            -- Count of editions with improving typology (pioneer-signal,
            -- active-gentrification,
            -- consolidation-pressure, improving-vulnerable, stable-established)
            count_if(
                typology_stage in (
                    'pioneer-signal',
                    'active-gentrification',
                    'consolidation-pressure',
                    'improving-vulnerable',
                    'stable-established'
                )
            ) as n_editions_improving_stage,
            -- Count of editions at highest deprivation (status_index = 4)
            count_if(status_index = 4) as n_editions_sehr_niedrig,
            -- Count of editions at lowest deprivation (status_index = 1)
            count_if(status_index = 1) as n_editions_hoch
        from ts
        group by city_code, area_code, area_vintage
    ),

    -- Apply trajectory classification rules
    -- Thresholds (index-definition.md §3.1, R-A8):
    -- status_delta >= +1: 'declining' (worsened by ≥1 ordinal step)
    -- status_delta <= -1: 'improving' (improved by ≥1 ordinal step)
    -- Both stable ends: 'stable-established' if first/last ≤ 2, mean ≤ 2.5, range ≤ 1
    -- Both deprived ends: 'persistently-deprived' if first/last ≥ 3, mean ≥ 2.5,
    -- range ≤ 1
    -- (the mean acts only as an ordinally equivalent "at least half the readings in
    -- the band" guard, an explicit exception to index-definition.md §3.1; see §3.5,
    -- #386)
    -- Otherwise: 'mixed' (volatile, indeterminate, or single-edition)
    --
    -- Priority order for disambiguation:
    -- 1. Single-edition trajectories → 'mixed' (not enough data to classify trend)
    -- 2. status_delta and mean classify the dominant direction
    -- 3. 'stable' ends (low deprivation through panel): stable-established
    -- 4. 'deprived' ends (high deprivation through panel): persistently-deprived
    with_trajectory as (
        select
            city_code,
            area_code,
            area_vintage,
            n_editions,
            first_edition,
            last_edition,
            status_index_first,
            status_index_last,
            status_index_min,
            status_index_max,
            status_index_mean,
            status_delta,
            status_range,
            dominant_stage,
            n_editions_improving_stage,
            n_editions_sehr_niedrig,
            n_editions_hoch,
            -- Trajectory type classification (R-A8 rules, Dangschat framework)
            case
                -- Single observation: cannot classify a trend
                when n_editions <= 1
                then 'mixed'
                -- Clear worsening trend: status_index increased by ≥1 ordinal step
                -- (more deprived at end than at start)
                when status_delta >= 1
                then 'declining'
                -- Clear improving trend: status_index decreased by ≥1 ordinal step
                -- (less deprived at end than at start)
                when status_delta <= -1
                then 'improving'
                -- Stable trajectory: first AND last both in the low-deprivation range
                -- (status_index ≤ 2 = hoch or mittel), and limited within-panel
                -- variation
                when
                    status_index_first <= 2
                    and status_index_last <= 2
                    and status_index_mean <= 2.5
                    and status_range <= 1
                then 'stable-established'
                -- Persistently deprived: first AND last both in the high-deprivation
                -- range
                -- (status_index ≥ 3 = niedrig or sehr_niedrig), limited within-panel
                -- variation
                when
                    status_index_first >= 3
                    and status_index_last >= 3
                    and status_index_mean >= 2.5
                    and status_range <= 1
                then 'persistently-deprived'
                -- All other patterns (V-shape, oscillating, small delta without clear
                -- ends)
                else 'mixed'
            end as trajectory_type
        from per_plr_agg
    ),

    -- Compute trajectory validity score and additional flags
    final as (
        select
            city_code,
            area_code,
            area_vintage,
            n_editions,
            first_edition,
            last_edition,
            status_index_first,
            status_index_last,
            status_index_min,
            status_index_max,
            round(status_index_mean, 3) as status_index_mean,
            status_delta,
            status_range,
            trajectory_type,
            dominant_stage,
            n_editions_improving_stage,
            n_editions_sehr_niedrig,
            n_editions_hoch,
            -- Trajectory confidence: higher when more editions are available
            -- and the trajectory is non-mixed
            case
                when trajectory_type = 'mixed'
                then 'low'
                when n_editions >= 3
                then 'high'
                else 'medium'
            end as trajectory_confidence,
            -- Flag: area with high sustained vulnerability across the panel
            -- (useful for back-test validation against hotspot seed)
            (status_index_mean >= 3.0) as is_persistently_vulnerable,
            -- Flag: area with consistently low deprivation (coldspot indicator)
            (status_index_mean <= 1.5) as is_persistently_affluent,
            -- #358 (docs/epic-g/358-spec.md Rev. 1 §1, geo C1): dominant_stage is
            -- shown on the Berlin area page ("Most common stage"), so it gets the
            -- cycle position + exact public label from the shared
            -- typology_stage_display() macro (Dangschat 1988; Clay 1979; Smith 1979
            -- -- see the macro header). NULL -> 'No stage on record'. Display-only,
            -- appended after the pre-#358 columns.
            {{ typology_stage_display('dominant_stage', prefix='dominant_') }},
            -- #376 (R-C2; docs/epic-g/376-trajectory-label-proposal.md §3, domain
            -- sign-off PASS for these exact strings; index-definition.md §3.5):
            -- public display label of trajectory_type from the shared
            -- trajectory_type_label() macro. Rule: net change in the official D1
            -- status class between the first and latest edition of the #159 window
            -- (status_delta >= 1 -> 'Status class fell'; <= -1 -> 'Status class rose';
            -- classes 1-2 / 3-4 at both ends with range <= 1 -> 'Stayed at middle or
            -- high' / 'Stayed at low or very low status'). The `mixed` key splits on
            -- n_editions: >= 2 -> 'No clear direction', <= 1 -> 'Too few readings'.
            -- Display-only: trajectory_type stays the key and no classification
            -- changes. Appended after the pre-#376 columns.
            {{ trajectory_type_label('trajectory_type', 'n_editions') }}
            as trajectory_label
        from with_trajectory
    )

select *
from final
