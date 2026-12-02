-- dim_area_hierarchy.sql
-- #242 (I18, geo-hierarchy pages): parent/child links for dim_area's area
-- levels, so a reader (and the web layer) can walk the geographic ladder in
-- either direction (Bezirk -> Prognoseraum -> Bezirksregion -> Planungsraum
-- for Berlin; district -> subarea_l1 -> subarea_l2 for Hamburg).
--
-- Kept as a SEPARATE model rather than a parent_area_code column on dim_area
-- (ticket's "your call" option) so the area dimension's own dedup/grain logic
-- (which collapses both LOR vintages into one row per area_code) stays
-- untouched. Since #352 this model sits BELOW dim_area, not on top of it:
-- int_dim_area_base -> dim_area_hierarchy -> int_hamburg_gebiet_names
-- -> int_area_display_name_override -> dim_area
-- (the Hamburg Gebiet display names need this model's Gebiet -> Stadtteil
-- edge).
--
-- Grain: one row per (city_code, area_level, area_code) THAT HAS a resolvable
-- parent. Not every dim_area row necessarily appears here (see Hamburg
-- subarea_l2 note below) -- this is a set of resolved EDGES, not a full
-- re-statement of dim_area.
--
-- #352: the Berlin prefix-nesting CTEs below read area codes from
-- int_dim_area_base (dim_area's source-name layer, same rows and codes)
-- instead of dim_area itself. dim_area now derives Hamburg Gebiet display
-- names from this model's Gebiet -> Stadtteil edge, so reading dim_area here
-- would be a cycle. Codes only; no edge changes.
--
-- =============================================================================
-- Berlin: LOR code-prefix nesting (PLR ⊃ BZR ⊃ PGR ⊃ Bezirk)
-- =============================================================================
-- Grounding (R-C2): the Berlin LOR RAUMID scheme nests by construction -- an
-- 8-digit PLR code is [2-digit Bezirk][2-digit Prognoseraum][2-digit
-- Bezirksregion][2-digit Planungsraum-within-BZR], i.e. every finer-grain
-- code's leading digits literally ARE its coarser-grain parent's code. This
-- is the same derivation int_mss_bzr_aggregate.sql's "CODE HIERARCHY" comment
-- already documents and uses for its own PLR->BZR->Bezirk rollup (verified
-- there against the 2018 thesis BZR raum_ids: "all 137 thesis BZR codes are
-- found via this derivation"; see also ADR-0003 §Geographies for the PRG/BZR/
-- PLR/Bezirk level definitions). PGR/BZR code VALUES differ between the
-- pre-2021 and 2021 LOR vintages (the 2021 reform renumbered/redrew PGR and
-- BZR boundaries -- confirmed against seed_lor_crosswalk_2006_to_2021: at
-- dominant/max-weight PLR match, ~99% of PGR-prefix and 100% of BZR-prefix
-- values differ pre2021-vs-2021 for the SAME physical area), but that does
-- NOT affect this derivation: substr(child_area_code, 1, N) always reads off
-- THAT SAME CODE STRING's own vintage's parent digits, so no cross-vintage
-- crosswalk is needed for PLR->BZR->PGR derivation itself (only the Bezirk
-- (top, 2-digit) level is administratively stable across the 2021 reform --
-- see the singular test test_dim_area_hierarchy_bezirk_vintage_stable.sql,
-- which reuses the existing int_berlin_lor_crosswalk_dominant_2021 crosswalk
-- to confirm this empirically rather than asserting it un-tested).
--
-- Bezirk itself is not yet a populated dim_area row (Epic C; see
-- seed_dim_area_level.csv's "'bezirk' level is deferred" note and dim_area's
-- own accepted_values test, which already anticipates the 'bezirk' level_code
-- string without a backing seed/geometry row). PGR's parent_area_code is
-- still recorded here as a plain 2-digit code -- it is a real, well-defined
-- administrative fact even though its own dim_area row doesn't exist yet.
--
-- =============================================================================
-- Hamburg: district <- subarea_l1, sourced from the WFS (not derived)
-- =============================================================================
-- stg_hamburg_geo.parent_area_code is the Bezirk code straight from the LGV
-- WFS 'bezirk' property on the Stadtteil (subarea_l1) layer (see
-- ingest_hamburg_geo.py's WFS_LAYERS['stadtteil']['parent_prop']) -- this is
-- source-provided, not a derivation, so it is simply passed through here.
--
-- MERGED EWR Stadtteil pairs (#313 C-1): this WFS-sourced edge (the
-- hh_l1_to_district CTE below) only covers the 104 individual official
-- Stadtteile the WFS digitizes. Hamburg's EWR-equivalent Stadtteil source
-- (stg_hamburg_ewr_stadtteil) additionally publishes 4 small-count
-- disclosure-control MERGED Stadtteil pairs per year (e.g. '02117/118'),
-- which have no WFS feature/geometry of their own and so cannot resolve
-- through this pass-through edge. These 4 pairs are covered instead by an
-- explicit, hardcoded `hh_l1_merged_to_district` CTE (see that CTE's own
-- comment, below, for the full grounding: which 4 pairs, which Bezirk each
-- resolves to and why, and the 15,310-resident / 4.1%-of-Hamburg-Mitte
-- undercount this fixes) -- see also
-- docs/epic-h/313-hh-area-demographics-geo-signoff.md (F1) and
-- 313-hh-area-demographics-domain-signoff.md (D-1).
--
-- subarea_l2 (statistisches Gebiet) -> subarea_l1 (Stadtteil): since #374
-- (2026-12-01) by the Gebiet-code prefix rule, resolved in the Hamburg-
-- specific int_hamburg_gebiet_stadtteil (ADR-0005). A Gebiet code is the
-- Stadtteil number plus a 3-digit serial ('41001' = Schnelsen, number 41);
-- seed_hamburg_stadtteil_nummer maps the number to the Stadtteil-Schluessel
-- (8/9/10 = the former Hamm-Nord/-Mitte/-Sued -> Hamm). R-C2: the key is
-- confirmed by the Sozialmonitoring Stadtteil names (BSW, all 862 scored
-- Gebiete) and by the LGV WFS geometry (all 942 Gebiete inside the city) --
-- see that model's header and its tests.
--
-- History: OA-D1b (#240, ADR-0024 D4, 2026-07-17) read the Gebiet code as
-- not prefix-derivable (its length varies 4-6 digits against the 5-digit
-- Schluessel) and used centroid-in-polygon containment with a nearest-
-- Stadtteil fallback for the 2 Gebiete whose centroid fell in no Stadtteil.
-- The prefix is the Stadtteil NUMBER, not the Schluessel, hence the seed.
-- The rule reproduces the OA-D1b assignment for all 942 inside-city
-- Gebiete; it changes only 106001, which the fallback had put in Schnelsen
-- (6.5 km away). 106001 is a placeholder rectangle outside Hamburg and now
-- has NO edge here (flagged is_outside_city in int_hamburg_gebiet_stadtteil;
-- its POIs leave the Hamburg totals, see int_osm_poi_hamburg). 90001 stays in
-- Gut Moor (prefix 90; its concave polygon's centroid is 16 m outside itself).
-- The nearest-centroid method survives there only as a flagged last resort
-- for a Stadtteil number missing from the seed (expected 0).
--
-- GATE: methodology-bearing (spatial method of this edge) -- geo-DS +
-- domain-expert R-C1 dual sign-off required before integration into develop
-- (CLAUDE.md Methodology gate).
--
-- =============================================================================
-- Berlin Ortsteil: TWO DIFFERENT mechanisms for TWO DIFFERENT relationships (#269)
-- =============================================================================
-- #269 (I-ortsteile) resolves the "Berlin Ortsteil non-nesting case" flagged
-- above, and splits it explicitly into two relationships that do NOT share a
-- mechanism:
--
-- 1. Ortsteil -> Bezirk: NESTS CLEANLY (added HERE, code-prefix derivation,
-- same pattern as the LOR PLR->BZR->PGR->Bezirk edges above). Ortsteil is a
-- legally-defined Bezirk subdivision (Berlin Bezirksverwaltungsgesetz Sec.2)
-- -- unlike the LOR ladder, an Ortsteil's Bezirk parent is a SOURCE-PROVIDED
-- fact (the WFS `sch` attribute's own 2-digit prefix; see
-- ingest_ortsteil_geometries.py and stg_berlin_ortsteil.sql), so this edge
-- is a straight pass-through of stg_berlin_ortsteil.parent_area_code, the
-- same treatment as the Hamburg subarea_l1->district edge just above, not a
-- substr() re-derivation.
--
-- 2. Ortsteil <-> PLR: DOES NOT NEST (deliberately NOT added here). A single
-- PLR frequently spans more than one Ortsteil and vice versa -- there is no
-- single resolvable parent, so adding it to THIS model would violate the
-- model's own documented grain ("every child area has at most one parent by
-- construction"). This relationship is a genuine area-overlap spatial join,
-- built as its own gated intermediate model,
-- int_berlin_plr_ortsteil_overlap.sql (methodology-bearing -- geo-DS
-- sign-off required per the #269 ticket gate) -- see that model's header
-- for the method, the straddling-PLR count, and the dominant-assignment
-- rationale.
{{
    config(
        materialized="view",
        meta={"dbt_meta_owner": "data-engineer"},
    )
}}

with
    -- Berlin: PLR (8-digit) -> BZR (leading 6 digits).
    -- lpad(area_code, 8, '0') kept as a defensive no-op safety net: before #266,
    -- int_thesis_2018_area_index carried some thesis-golden PLR raum_ids with the
    -- leading zero dropped for Bezirk 1-9 (7 chars, e.g. '1033102' not '01033102'),
    -- which flowed unchanged into dim_area (dim_area.sql has no padding step) and
    -- would otherwise silently derive a wrong/truncated BZR parent from the raw
    -- 7-char string. #266 fixed this AT SOURCE (int_thesis_2018_area_index.sql now
    -- emits already-padded area_code) -- this lpad is now always a no-op for every
    -- row but is kept as a cheap defensive guard against any future un-padded
    -- source. WFS-sourced PLR codes (stg_berlin_lor) were already correctly 8-char.
    ber_plr_to_bzr as (
        select
            city_code,
            area_level,
            area_code,
            'bzr' as parent_area_level,
            substr(lpad(area_code, 8, '0'), 1, 6) as parent_area_code
        from {{ ref("int_dim_area_base") }}
        where city_code = 'BER' and area_level = 'plr'
    ),

    -- Berlin: BZR (6-digit) -> PGR (leading 4 digits)
    ber_bzr_to_pgr as (
        select
            city_code,
            area_level,
            area_code,
            'pgr' as parent_area_level,
            substr(area_code, 1, 4) as parent_area_code
        from {{ ref("int_dim_area_base") }}
        where city_code = 'BER' and area_level = 'bzr'
    ),

    -- Berlin: PGR (4-digit) -> Bezirk (leading 2 digits)
    ber_pgr_to_bezirk as (
        select
            city_code,
            area_level,
            area_code,
            'bezirk' as parent_area_level,
            substr(area_code, 1, 2) as parent_area_code
        from {{ ref("int_dim_area_base") }}
        where city_code = 'BER' and area_level = 'pgr'
    ),

    -- Hamburg: Stadtteil (subarea_l1) -> Bezirk (district). parent_area_code
    -- is source-provided (WFS 'bezirk' property), not derived -- see header.
    -- DISTINCT because stg_hamburg_geo carries a single 'current' vintage per
    -- area_code already (see that model's own dedup), matching dim_area's grain.
    hh_l1_to_district as (
        select distinct
            city_code,
            area_level,
            area_code,
            'district' as parent_area_level,
            parent_area_code
        from {{ ref("stg_hamburg_geo") }}
        where
            city_code = 'HH'
            and area_level = 'subarea_l1'
            and parent_area_code is not null
    ),

    -- Hamburg: the 4 MERGED disclosure-control Stadtteil pairs -> Bezirk
    -- (#313 C-1). Hamburg's EWR-equivalent Stadtteil source
    -- (stg_hamburg_ewr_stadtteil) publishes 99 units per year, not the 104
    -- individual official Stadtteile the LGV WFS digitizes: 95 individual
    -- codes plus 4 small-count-disclosure-control MERGED pairs whose
    -- area_code is a slash-joined composite of its two constituent
    -- Stadtteil-Schluessel (stable across all 12 confirmed years,
    -- 2013-2024; see stg_hamburg_ewr_stadtteil.sql's header). These
    -- composite codes have no WFS feature of their own -- the WFS only ever
    -- digitizes the 104 individual Stadtteile -- so hh_l1_to_district above
    -- (a straight pass-through of the WFS's own 'bezirk' attribute) has NO
    -- edge for them, and mart_area_demographics.sql's hh_with_district inner
    -- join silently dropped all 4 from every Hamburg district rollup before
    -- this fix (15,310 residents / 0.78% of Hamburg in 2024, concentrated as
    -- a 4.1% undercount of Hamburg-Mitte and a 1.4% undercount of Harburg --
    -- see docs/epic-h/313-hh-area-demographics-geo-signoff.md F1 and
    -- 313-hh-area-demographics-domain-signoff.md D-1 for the full finding).
    --
    -- An explicit hardcoded VALUES crosswalk is used here rather than a
    -- substr()/code-prefix derivation (the pattern used elsewhere in this
    -- model): a slash-joined two-fragment code (e.g. '02117/118') has no
    -- well-formed prefix position to read a parent digit from, so a
    -- derivation would be either wrong or a disguised hardcode anyway --
    -- hardcoding the 4 source-confirmed facts directly is the honest choice
    -- (same conclusion the domain sign-off reaches independently).
    --
    -- District assignment fact for each pair (verified independently against
    -- stg_hamburg_geo's own WFS-sourced parent_area_code for each
    -- constituent individual Stadtteil code -- both halves of every pair
    -- share the same Bezirk, so no allocation judgement is being made, only
    -- a lookup of an unambiguous fact):
    -- 02117/118 = Kleiner Grasbrook (02117) + Steinwerder (02118)
    -- -> Hamburg-Mitte, Bezirk '1'
    -- 02119/120 = Waltershof (02119) + Finkenwerder (02120)
    -- -> Hamburg-Mitte, Bezirk '1'
    -- 02702/703 = Neuland (02702) + Gut Moor (02703)
    -- -> Harburg, Bezirk '7'
    -- 02711/712 = Moorburg (02711) + Altenwerder (02712)
    -- -> Harburg, Bezirk '7'
    -- District codes are the plain (non-zero-padded) single-digit strings
    -- '1'/'7' -- confirmed to match hh_l1_to_district's/dim_area's own
    -- Hamburg district area_code format (queried directly against the built
    -- warehouse: dim_area's HH district rows are area_code in
    -- ('1','2','3','4','5','6','7'), and hh_l1_to_district emits the SAME
    -- un-padded single-digit strings for these Bezirke via the WFS
    -- pass-through -- not a 2-digit padded code).
    hh_l1_merged_to_district(
        city_code,
        area_level,
        area_code,
        parent_area_level,
        parent_area_code
    ) as (
        values
            ('HH', 'subarea_l1', '02117/118', 'district', '1'),
            ('HH', 'subarea_l1', '02119/120', 'district', '1'),
            ('HH', 'subarea_l1', '02702/703', 'district', '7'),
            ('HH', 'subarea_l1', '02711/712', 'district', '7')
    ),

    -- Berlin: Ortsteil -> Bezirk (#269, I-ortsteile). Source-provided parent
    -- code (WFS `sch` prefix, passed through by stg_berlin_ortsteil), same
    -- pass-through treatment as hh_l1_to_district above -- see header.
    ber_ortsteil_to_bezirk as (
        select distinct
            city_code,
            area_level,
            area_code,
            'bezirk' as parent_area_level,
            parent_area_code
        from {{ ref("stg_berlin_ortsteil") }}
        where
            city_code = 'BER'
            and area_level = 'ortsteil'
            and parent_area_code is not null
    ),

    -- Hamburg: statistisches Gebiet (subarea_l2) -> Stadtteil (subarea_l1).
    -- #374: the Gebiet-code prefix rule (Stadtteil number = code minus its
    -- last 3 digits), resolved in the Hamburg-specific
    -- int_hamburg_gebiet_stadtteil (ADR-0005) -- see that model's header for
    -- the rule, its R-C2 evidence (Sozialmonitoring Stadtteil names, LGV WFS
    -- geometry) and the flags. Gebiete outside the city (106001) get no edge;
    -- the nearest-centroid last resort is flagged there (expected 0).
    hh_l2_to_l1 as (
        select
            cast('HH' as varchar) as city_code,
            cast('subarea_l2' as varchar) as area_level,
            gebiet_code as area_code,
            cast('subarea_l1' as varchar) as parent_area_level,
            stadtteil_code as parent_area_code
        from {{ ref("int_hamburg_gebiet_stadtteil") }}
        where stadtteil_code is not null
    ),

    unioned as (
        select *
        from ber_plr_to_bzr
        union all
        select *
        from ber_bzr_to_pgr
        union all
        select *
        from ber_pgr_to_bezirk
        union all
        select *
        from hh_l1_to_district
        union all
        select *
        from hh_l1_merged_to_district
        union all
        select *
        from ber_ortsteil_to_bezirk
        union all
        select *
        from hh_l2_to_l1
    )

select city_code, area_level, area_code, parent_area_level, parent_area_code
from unioned
