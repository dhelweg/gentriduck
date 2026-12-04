# #337 step 1 - OSM node-to-way migration: measurement (pre-registration)

Status: **sections 1-3 were committed before any result was looked at (commit `fd6533bd7`); results
are section 4 onward, appended after the run (code `b26afc4d6`).** Measurement only: no index, ingest output,
dbt model or published value changes. The decision (#337 step 2) belongs to the geo-DS and domain
signers (R-C1); step 3 (index-definition.md 2.4 reference) follows them.

Question (geo-DS sign-off `docs/methodology/2026-10-evidence-integrity-geo-signoff.md`, binding
condition 2): what share of OSM POI-node "removals" since the deletion fix (`13fb28ef`) are really a
mapper redrawing the same POI as a closed way (building polygon)?

## 1. Inputs and scope

- `data/raw/osm/germany-internal.osh.pbf` (full history), read with `osmium` (pyosmium 4.3.1, already
  in the lockfile, ADR-0002) and DuckDB only. No new tool or source.
- Berlin and Hamburg, selected with the extractor's own bounding boxes (`BERLIN_*`, `HAMBURG_*`);
  the POI tag map is imported from `load_poi_mapping` (not duplicated). First-matching-tag wins,
  exactly as the extractor.
- Script: `ingestion/berlin/osm/measure_node_way_migration.py` (city table at its top; ADR-0005).
  Two stages: `scan` (one pass over the .osh.pbf) and `match` (windowed spatial match + aggregation).

## 2. Definitions (fixed before the run)

**Removal event (denominator).** A node version sequence where version v-1 was inside the city bbox
and carried a mapped POI tag, and version v is either `deleted` (not visible) or `tags_lost`
(version v is visible, inside the city bbox, and carries no mapped POI tag; a node whose version v
lies outside the bbox is excluded). *Wording clarified after review (#337 F6); the definition and the
code are unchanged.* Timestamp = timestamp of
version v; location = location of version v-1 (history files carry no location for deletions);
poi_type/domain/category/key=value = those of version v-1. Each such transition is one event (a node
that is deleted, restored and deleted again counts twice, as the snapshot logic would). Year = year of
the event timestamp. Headline = `deleted` + `tags_lost` together; both are also reported separately.

**Way gain (candidate).** A way version that is visible, **closed** (first node = last node, at least
4 node refs; open ways are counted but not used for the headline), and whose first-matching mapped
POI tag gives a poi_type different from the previous version's (previous version absent, deleted or of
another type). Timestamp = timestamp of the gaining version. Relations (multipolygon buildings) are
**not read** - a disclosed lower bound.

**Way location.** Centroid = arithmetic mean of member nodes' lon/lat. Each node's location is the
latest *visible* version with timestamp <= the way version's timestamp ("time-of-version"). A way
needs >= 3 resolvable distinct nodes and its centroid inside a city bbox. The same centroid from each
node's *latest* known location is also computed, and the displacement between the two is reported as
the approximation error (a). The vertex-spread (max vertex-to-centroid distance) is reported as (b),
the error of treating a building as a point.

**Match (migration).** A removal is a *migration* when a way gain exists with
- the same `poi_type` (primary; stricter variant: same OSM key=value; looser: same poi_category),
- gain timestamp within the window around the removal timestamp,
- centroid within the radius of the removal location (equirectangular metres).
If several qualify the nearest is the best match; a same-changeset candidate is preferred (changeset
equality is recorded as corroborating evidence, not required).

## 3. Pre-registered parameters

| Parameter | Primary | Sensitivity grid |
|---|---|---|
| Window (days, either side) | **90** | 30, 90, 180 |
| Radius (m, centroid to last node position) | **50** | 25, 50, 100 |
| Match key | same `poi_type` | key=value; poi_category |
| Way location | time-of-version centroid | latest-location centroid |
| Way shape | closed ways | all ways |

Placebo (chance-match rate): the primary window is shifted by +730 days (way gain 2 years *after*
the node removal +-90 d); any match there is coincidence, not migration.

Area statistics: Berlin PLR 2021 (`lor_2021_plr`, EPSG:25833) and Hamburg Stadtteil (`stadtteil`,
EPSG:25832; the area unit `int_osm_poi_hamburg` uses), point-in-polygon on the removal location.
Area share only where the area has >= 30 removals over 2008-2026; "top decile" = top 10% of those
areas by migration share. POI counts only, no business names.

Core-commerce sub-population (secondary headline, since benches, bus stops and mailboxes never become
buildings): poi_domain in {Retail, Gastronomy, Services}.

Years: all years with removals, 2008-2026 (2026 partial).

## 4. Run

One scan of `germany-internal.osh.pbf` (12.4 GB): **1 h 39 min** (nodes 47 min, ways 51 min), 1.0e9
objects, 29.8M in-bbox node versions held. 88,126 removal events (Berlin 61,268 + Hamburg 26,858,
including 63 dated 2007), 143,554 closed and 892 open way gains with a resolvable
centroid inside the two bboxes. Parameters exactly as section 3; every number below is the
pre-registered primary (90 d, 50 m, same poi_type, closed ways, time-of-version centroid) unless stated.
Per-year x city aggregates: `docs/epic-c/337-node-way-migration-year-city.csv`.

### 4.1 Headline

| | removals | matched as migration | share |
|---|---|---|---|
| Berlin, all POI types | 61,268 | 8,785 | **14.3%** |
| Hamburg, all POI types | 26,858 | 5,318 | **19.8%** |
| Berlin, core commerce (Retail, Gastronomy, Services) | 19,293 | 1,568 | **8.1%** |
| Hamburg, core commerce | 7,124 | 1,287 | **18.1%** |

The pre-registered year range was 2008-2026; the totals include the 63 events dated 2007 (no year
filter in the code). Excluding 2007 the headline shares are unchanged to 0.1 pp: Berlin 14.3%
(8,761 / 61,216), Hamburg 19.8% (5,315 / 26,847), core 8.1% and 18.1%.

Chance level (placebo, window shifted +-730 days): 0.5-0.6% of removals in both cities, 0.2-0.8%
core commerce. Match quality: median centroid distance 6.9 m (p90 26.6 m, truncated by the 50 m
radius), median time gap 0 days, **89.3% of matches share the changeset** of the node deletion.

### 4.2 By year (share of removals that are migrations, %)

| Year | Berlin n | Berlin all | Berlin core | Hamburg n | Hamburg all | Hamburg core |
|---|---|---|---|---|---|---|
| 2008 | 762 | 25.1 | 32.0 | 510 | 28.8 | 25.0 |
| 2009 | 1,374 | 30.4 | 38.8 | 1,280 | 33.2 | 40.8 |
| 2010 | 1,946 | 20.8 | 16.2 | 1,634 | 27.3 | 34.9 |
| 2011 | 2,364 | 25.2 | 16.8 | 1,359 | 27.7 | 28.3 |
| 2012 | 2,921 | 16.4 | 11.1 | 1,571 | 16.5 | 15.7 |
| 2013 | 2,569 | 18.4 | 10.3 | 1,425 | 22.5 | 22.7 |
| 2014 | 2,630 | 15.4 | 9.6 | 1,082 | 26.9 | 19.2 |
| 2015 | 3,774 | 11.7 | 5.9 | 1,741 | 12.6 | 12.6 |
| 2016 | 3,014 | 14.6 | 10.4 | 1,111 | 23.5 | 23.4 |
| 2017 | 3,678 | 14.7 | 10.2 | 945 | 14.4 | 8.1 |
| 2018 | 3,481 | 11.1 | 7.0 | 1,420 | 15.1 | 6.7 |
| 2019 | 3,412 | 13.9 | 6.7 | 1,453 | 20.8 | 18.0 |
| 2020 | 3,883 | 7.2 | 2.0 | 1,199 | 17.5 | 13.6 |
| 2021 | 2,912 | 12.8 | 4.8 | 1,940 | 34.4 | 48.0 |
| 2022 | 3,102 | 14.8 | 2.9 | 1,378 | 21.7 | 23.7 |
| 2023 | 3,554 | 21.9 | 6.7 | 1,880 | 13.6 | 14.1 |
| 2024 | 3,607 | 13.2 | 2.7 | 1,567 | 11.2 | 1.5 |
| 2025 | 7,116 | 9.4 | 4.3 | 1,811 | 9.3 | 2.8 |
| 2026 (partial) | 5,117 | 9.4 | 8.7 | 1,541 | 9.1 | 4.1 |

Deleted-node removals only (`deleted_pct` in the CSV) run higher than the pooled share in most years
(e.g. Berlin 2023 21.5%); `tags_lost` removals, which dominate 2025-2026 (Berlin 2025: 4,318 of 7,116),
are 10-11% matched in 2025-2026 (0-26% across all city-years). 2007 (52 Berlin events) is omitted above for size; it is in the CSV.

### 4.3 By area

Areas with >= 30 removals over 2007-2026 (the 63 events dated 2007 are included; the pre-registered
year range was 2008-2026). Berlin PLR 2021: 475 areas (5,094 removals fall outside any
PLR); share median 14.7%, IQR 9.5-20.6%, p10 6.2%, p90 26.9%, p95 31.4%, max 60.0%. Hamburg Stadtteil: 84
areas (4,293 unassigned); median 18.9%, IQR 14.0-25.6%, p10 9.7%, p90 33.3%, max 47.1%.

Top-decile areas (code: removals, migrated, share) - Berlin top 10 of 48: 11100203: 35, 21, 60.0%;
10200423: 54, 25, 46.3%; 08200832: 73, 32, 43.8%; 06200314: 51, 22, 43.1%; 10200417: 38, 15, 39.5%;
09300922: 49, 19, 38.8%; 03300411: 83, 32, 38.6%; 10100101: 42, 16, 38.1%; 09200818: 37, 14, 37.8%;
03200309: 30, 11, 36.7%. The largest decile area by volume is 12200515 (384, 123, 32.0%). Small
denominators (30-60) make the top end noisy. Hamburg top decile (10 areas): 02509: 68, 32, 47.1%;
02708: 44, 20, 45.5%; 02213: 42, 19, 45.2%; 02516: 69, 29, 42.0%; 02510: 132, 54, 40.9%; 02609: 32, 13,
40.6%; 02614: 195, 74, 37.9%; 02306: 365, 128, 35.1%; 02511: 189, 63, 33.3%; 02704: 93, 31, 33.3%.
Full lists are produced by the `match` stage in `data/raw/osm/migration/report_tables.md` (gitignored).

*Correction (geo-DS, #337 F1):* the Hamburg D3 grain is statistisches Gebiet (`int_osm_poi_hamburg`),
not Stadtteil. The pre-registered Stadtteil statistics above are kept. At the Gebiet grain only
227 of 942 areas reach 30 removals, and the per-area correction is more dispersed (p90 of
migrated/nodes 18-23% vs 10-16% for Berlin PLR); see `docs/epic-c/337-geo-signoff.md` §2.

### 4.4 By POI category (top 10 by removals; share matched)

Berlin: Mobility/Public Transport 9,976 (0.3%); Mobility/Individual 7,389 (**42.4%**); Retail/Food and
Drink 4,490 (15.3%); Gastronomy/Restaurant 3,718 (6.1%); Public Service/Education 3,408 (**34.5%**);
Public Space/Recycling 3,201 (1.3%); Public Space/Bench 2,285 (1.2%); Gastronomy/Cafe 2,218 (3.1%);
Retail/Clothing 1,999 (3.6%); Public Space/Phone 1,970 (0.1%).
Hamburg: Mobility/Individual 4,515 (**39.9%**); Mobility/Public Transport 2,783 (1.6%); Retail/Food and
Drink 1,826 (21.4%); Public Space/Phone 1,707 (0.0%); Gastronomy/Restaurant 1,301 (17.4%); Public
Space/Bench 1,273 (0.6%); Public Space/Recycling 984 (2.4%); Sports and Recreation/Recreation 923
(**67.9%**); Public Service/Education 919 (40.8%); Tourism/Sights 833 (2.5%).
Shares by category: point-like categories 0.0-3.6% (bench, public transport, phone, recycling, cafe,
clothing); area-like categories 34.5-67.9% (individual mobility/parking, education, recreation).

### 4.5 Sensitivity (share of removals matched, %, all POI types; core commerce in brackets)

| window / radius | Berlin | Hamburg |
|---|---|---|
| 30 d / 25 m | 12.4 (7.1) | 17.1 (16.0) |
| 30 d / 50 m | 13.9 (7.9) | 19.2 (17.5) |
| 30 d / 100 m | 14.6 (8.3) | 20.2 (18.2) |
| 90 d / 25 m | 12.8 (7.3) | 17.6 (16.5) |
| **90 d / 50 m (primary)** | **14.3 (8.1)** | **19.8 (18.1)** |
| 90 d / 100 m | 15.2 (8.5) | 21.0 (18.9) |
| 180 d / 25 m | 13.1 (7.4) | 18.2 (17.1) |
| 180 d / 50 m | 14.8 (8.4) | 20.5 (18.9) |
| 180 d / 100 m | 15.9 (8.9) | 21.9 (20.0) |
| same key=value | 14.3 (8.1) | 19.8 (18.1) |
| same poi_category | 15.0 (8.4) | 20.4 (18.8) |
| closed + open ways | 14.5 (8.1) | 19.9 (18.1) |
| latest-location centroid | 14.3 (8.1) | 19.7 (18.0) |
| placebo +730 d | 0.5 (0.2) | 0.6 (0.8) |
| placebo -730 d | 0.6 (0.3) | 0.6 (0.4) |

The -730 d placebo is not in the pre-registration (section 3 lists +730 only); it is reported for
symmetry and gives the same 0.6%.

Range over the 3x3 grid: Berlin 12.4-15.9% (core 7.1-8.9%), Hamburg 17.1-21.9% (core 16.0-20.0%).

### 4.6 Approximation error

- Way location is the centroid of vertices as of the way version's timestamp. Versus each node's
  *latest* location (closed gains, n = 143,554): shift p50 0.0 m, p90 4.4 m, p99 19.9 m; 3.4% shift
  > 10 m, 0.7% > 25 m. The latest-location scenario changes the share by -0.05 pp (Berlin) and -0.08 pp
  (Hamburg): negligible.
- Among the kept closed gains (every one has >= 3 resolved vertices by construction) the mean
  resolved-node share is 0.9997; 0.11% have fewer than all vertices resolved. The scan log's
  `unresolved=1,802,709` counts way versions with a new POI type that had fewer than 3 vertices inside
  the two city bboxes; nearly all lie outside Berlin and Hamburg (Germany-wide). It cannot be split into
  'outside the bbox' and 'inside but missing nodes' without a re-scan. Ways straddling a bbox edge are
  dropped or have a centroid biased towards the inside vertices: a small underestimate, not quantified.
  Of 1,964,408 way versions with a new POI type, 144,446 were kept.
- Centroid versus a point-POI: vertex spread (max vertex-to-centroid) p50 12.8 m, p90 51.1 m, p99
  154 m. For large footprints the 50 m centroid radius can miss a node placed near an edge; the 100 m
  radius run (+0.9 pp Berlin, +1.2 pp Hamburg) bounds this. Bias direction: the primary is a
  slight underestimate.
- Not modelled: multipolygon relation buildings (not read; a lower bound), nodes deleted without any
  way gain in the window by a later redraw (>180 d), and a way that absorbs several nodes (each
  removal counts, several removals may share one way: 13,093 distinct ways account for the 14,103
  matched removals; 720 ways absorb 1,730 removals, so 1,010 matched removals (7.2%) are a second or
  later node on a way already matched).
- Chance matches are ~0.5 pp (placebo); an over-count of that size is not removed from the figures.
- Bulk redraws: 10 changesets with ≥ 20 matched removals each hold 337 of 14,103 matches (2.4%).
  The largest is Hamburg changeset 113543473 (Nov 2021, 97 matches, mostly clothing, Stadtteil 02101,
  a shopping-centre redraw). These produce local one-year shocks larger than the average effect.

### 4.7 Comparison with the evidence doc's removal table

`OSM-extractor-fixes-2026-10-evidence.md` section 2 counts ghosts as removed POIs in the Jan-1 snapshots.
`deleted` events dated before 2016-01-01 total 15,065 (Berlin; incl. 35 from 2007) and 7,204 (Hamburg),
against 14,682 (Berlin) and 7,019 (Hamburg) removed POIs in the 2016 snapshot: a +2.6% excess in both
cities (nodes created and deleted between two Jan-1 snapshots never appear in a
snapshot). The event counts therefore reproduce the earlier removal table's scale. Per year, event
counts are gross removals during that year, not the change in the removed-share column.

### 4.8 Migrated removals relative to the node snapshot (numbers only)

- Migrated removals as a share of the Jan-1 node snapshot at the start of the year (Berlin snapshot
  size from the evidence doc, "after" column): Berlin 2012 478 / 35,828 = 1.3%; 2016 439 / 55,603 =
  0.8%; 2020 279 / 87,767 = 0.3%; 2024 476 / 145,285 = 0.3%. Hamburg 2012 260 / 22,100 = 1.2%; 2016
  261 / 36,615 = 0.7%; 2021 667 / 55,088 = 1.2%; 2024 176 / 66,128 = 0.3%.
- Cumulative to the 2016 snapshot (events 2007-2015): Berlin 3,429 migrated removals = 6.2% of the
  55,603 POIs; Hamburg 2,489 / 36,615 = 6.8%.
- Of all removals, 85.7% (Berlin) and 80.2% (Hamburg) have no matching way gain under the primary rule.
- Area dispersion: p10-p90 of the share is 6.2-26.9% (Berlin PLR) and 9.7-33.3% (Hamburg Stadtteil), so
  the per-area migration share is not uniform; it is not estimated against area covariates here.
- Hamburg 2021 (34.4%, core 48.0%) and Berlin 2023 (21.9%) are peaks; Hamburg Sports and
  Recreation/Recreation (playgrounds etc.) is 67.9% migrated.

The decision (#337 step 2) is option (d): no C5 migration term and no way extraction, with a
migration-corrected robustness variant (index-definition.md §8.7). See `docs/epic-c/337-geo-signoff.md`
and `docs/epic-c/337-domain-signoff.md`. No index, ingest output, dbt model or published value was
changed by this measurement.
