# #337 step 1 - OSM node-to-way migration: measurement (pre-registration)

Status: **PRE-REGISTERED, scan not yet run.** This section is committed before any result was
looked at. Results are appended in a later commit. Measurement only: no index, ingest output,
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
(visible, still no mapped POI tag, or moved out of the bbox is *excluded*). Timestamp = timestamp of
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
