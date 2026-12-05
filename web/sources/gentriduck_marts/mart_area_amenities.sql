-- I20-web (#254): reads the F2/#34 parquet export directly; path is relative to the
-- Evidence
-- process cwd (web/, where `npm run sources`/`build`/`dev` execute), one level up to
-- the repo
-- root. Everyday-infrastructure counts at PLR grain and rolled up to BZR/PGR/Bezirk
-- (#252) --
-- display-only, not an index input (mart's own header comment).
-- #405 (#398 domain F3b): explicit column list instead of `select *`, as defence in
-- depth. No
-- cuisine column may reach the browser; the same pattern as mart_poi_dominance.sql's
-- is_public_safe filter.
select
    city_code,
    area_level,
    area_code,
    area_vintage,
    snapshot_year,
    n_schools,
    n_kindergartens,
    n_doctors,
    n_dentists,
    n_pharmacies,
    n_supermarkets,
    n_playgrounds,
    n_transit_stops,
    gastro_poi_count
from read_parquet('../data/serving/mart_area_amenities.parquet')
