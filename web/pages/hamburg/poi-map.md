---
title: POI & Offering Advantage map
sidebar_position: 5
---

<!--
  H3 (#237) scope (c): Hamburg's own POI & Offering Advantage page, mirroring
  pages/berlin/poi-map.md's structure. Unlike the gentrification-stage map (pages/hamburg/maps.md),
  this data does NOT depend on the H3 admission at all -- fct_poi_development,
  mart_poi_offering_advantage, and mart_poi_offering_advantage_map are city-agnostic marts
  (ADR-0005) that have carried real Hamburg rows since H1 (#40), already gated then. Confirmed
  against the built parquet on this branch: fct_poi_development 245,031 HH rows (2008-2026),
  mart_poi_offering_advantage_map 100,128 HH rows, weight_variant='standard' /
  methodology_variant='faithful' only (same headline choice already used for Berlin's map), 13 POI
  domains, area_vintage='current' throughout (no pre/post-2021 boundary split, unlike Berlin).

  Differences from /berlin/poi-map, all deliberate:
  - No price/rent "citywide context" section -- as of I21-i/#303, mart_price_rent_dimension now
    carries 104 Hamburg rows (Wohnlage tier composition + modelled Mietenspiegel rent), narrower
    IN KIND than Berlin's signal (no BRW/land-value equivalent, 2-tier not 3-tier Wohnlage,
    current-state-only), per docs/epic-h/303-price-rent-hamburg-{geo,domain}-signoff.md (both
    PASS). This page still does not build a display section from it -- that is separate,
    out-of-scope future work, not an assertion that no Hamburg price/rent data exists.
  - Uses the new `subarea_l2_live_data.geojson` for the choropleth (same file
    pages/hamburg/maps.md uses -- this page ignores that file's baked-in gentrification-index
    properties and only reads geometry + area_code, the same "geometry vehicle, values joined
    client-side" pattern /berlin/poi-map.md already uses against plr_live_data.geojson).
  - #352: the tooltip leads with the Gebiet's derived label (area_name, '<Stadtteil> · <OSM place
    name>' or '<Stadtteil> · Gebiet <code>', joined from dim_area_geometry in poi_map_data). The
    code is a small last line only where the label doesn't already contain it (code_note).
  - #353 (parity): click-through link added, same as /berlin/poi-map -- clicking a Gebiet opens
    its /hamburg/area/[code] profile page, which since #353 also shows that Gebiet's
    OA-by-domain radar.
  - Separate <PolygonMap> instance (#351; formerly <AreaMap>)/route from Berlin's, per the H3-domain-signoff.md structural guard
    (no shared cross-city component instance) -- same principle as pages/hamburg/maps.md.
  - #357: mart_poi_offering_advantage_map zero-fills Gebiet-years with no mapped place of a domain
    (is_zero_filled, poi_count 0, density 0, oa_domain NULL), so the density view draws them as 0
    instead of hatched "No data" (Retail 2025: 282 Gebiete). No oa_domain/oa_delta value changes.
-->

<script>
  import { base } from '$app/paths';
  // #351 review: same fix as /berlin/poi-map. <ButtonGroup defaultValue=...> never reaches
  // hand-written <ButtonGroupItem> children, so the stock item carries `default` instead, and every
  // read goes through `poiView` ('stock' unless the reader picked 'development').
  $: poiView = inputs.view === 'development' ? 'development' : 'stock';

  $: areaTooltip = [
    { id: 'area_name', showColumnName: false, valueClass: 'font-bold text-sm', fmt: 'id' },
    {
      id: inputs.metric.value === 'density'
        ? (poiView === 'stock' ? 'poi_density_per_km2' : 'density_delta')
        : (poiView === 'stock' ? 'oa_domain' : 'oa_delta'),
      title:
        (inputs.metric.value === 'density' ? 'POI density / km²' : 'Offering Advantage')
        + (poiView === 'development' ? ' (change vs. previous year)' : ''),
      fmt: 'num1'
    },
    { id: 'poi_count', title: 'Mapped places (this domain)', fmt: 'num0' },
    { id: 'code_note', title: 'Gebiet code', valueClass: 'text-xs opacity-60', fmt: 'id' }
  ];

  const divergingPalette = ['#e66101', '#fdb863', '#f7f7f7', '#b2abd2', '#5e3c99'];

  function symmetricDomain(rows, col, baseline) {
    const vals = rows.map((r) => r[col]).filter((v) => v !== null && v !== undefined && !isNaN(v));
    const maxAbsDev = vals.reduce((acc, v) => Math.max(acc, Math.abs(v - baseline)), 0) || 1;
    return [baseline - maxAbsDev, baseline + maxAbsDev];
  }
</script>

<Hero compact eyebrow="Chapter 3 — The Evidence" title="POI & Offering Advantage map" lede="Where shops, cafés, and other mapped places are concentrated across Hamburg, and how that commercial mix has grown over time — the same Offering Advantage construct used for Berlin, computed independently on Hamburg's own OpenStreetMap history." />

This map shows where different kinds of shops, cafés, and other mapped places ("points of
interest," or POIs) are concentrated across Hamburg — either as raw density, or as
**Offering Advantage (OA)**: how over- or under-represented a POI domain is in an area compared
to the citywide (Hamburg-wide) average for that domain. See
[ADR-0017](https://github.com/dhelweg/gentriduck/blob/main/docs/adr/0017-poi-offering-advantage-revival.md)
and [ADR-0018](https://github.com/dhelweg/gentriduck/blob/main/docs/adr/0018-causal-tiered-poi-selection.md)
for the full method, or the [methodology page](/methodology) for a plain-language walkthrough. This
data does not depend on Hamburg's gentrification-index admission (H3, #237) — it is a separate,
city-agnostic mart that has carried real Hamburg rows since H1 (#40).

<Alert status="info">
  <b>How to read this:</b> <b>OA = 1.0</b> means an area has exactly the Hamburg-wide average share
  of a POI domain; <b>above 1.0</b> means that domain is over-represented there, <b>below 1.0</b>
  means under-represented. <b>Density</b> is simply mapped-place count per km². Switch
  <b>"Stock vs. development"</b> to <b>"Change since previous year"</b> to see year-over-year
  movement instead of the point-in-time value. This map covers Hamburg only — its Offering
  Advantage baseline is computed against Hamburg's own citywide average, never pooled with
  Berlin's (see <a href="/methodology">methodology §6</a>'s structural rule against pooled
  cross-city comparison).
</Alert>

<Alert status="warning">
  <b>Gebiet names are labels; 0 and the grey hatching have set meanings.</b> Hamburg's
  statistische Gebiete carry only a numeric code, so each is labelled by its Stadtteil plus an
  OpenStreetMap neighbourhood name or its code (see the <a href="/hamburg/maps">gentrification
  map</a>); hover any area for its label. On the <b>POI density</b> view, a Gebiet with no mapped
  place of the selected domain that year is shown as <b>0</b>, the lowest colour on the scale. On
  the <b>Offering Advantage</b> view, a Gebiet is hatched grey ("No data") in two cases: the
  selected domain has no mapped place there that year (Offering Advantage is only computed for a
  domain present in the area), or the Gebiet-year is thinly mapped. Offering Advantage is a
  compositional ratio (a location quotient) — in a Gebiet-year with very few mapped places overall,
  a single new or removed business can swing its value disproportionately, so Gebiet-years below
  the same minimum-mapped-place threshold used for Berlin are hatched rather than given a
  potentially misleading value. The raw mapped-place count is always visible in the tooltip.
  <b>OSM's mapping coverage is not spatially neutral: completeness tends to correlate with
  area advantage, and poorer/peripheral areas are typically less thoroughly mapped than
  richer/central ones</b> (Haklay, M. 2010, "How Good is Volunteered Geographical Information?",
  *Environment and Planning B*). So a 0 or a blank Gebiet-year can reflect an OSM coverage gap
  rather than a real absence of commercial activity — please don't read it as evidence that
  nothing is happening there. Hamburg's own affluent Alster–Elbe axis against a deprived eastern/southern
  periphery is a sharper socio-spatial divide than Berlin's more mosaic pattern, so this
  cross-sectional under-mapping gradient may be even steeper here (see the
  <a href="/berlin/poi-map">Berlin POI map</a> for the same caveat applied there).
</Alert>

<Dropdown name="metric" title="Metric" defaultValue="density">
  <DropdownOption value="density" valueLabel="POI density (mapped places per km²)"/>
  <DropdownOption value="oa" valueLabel="Offering Advantage (location quotient vs. Hamburg-wide average)"/>
</Dropdown>

<Dropdown name="domain" title="POI domain" defaultValue="Retail">
  <DropdownOption value="Entertainment" valueLabel="Entertainment"/>
  <DropdownOption value="Gastronomy" valueLabel="Gastronomy"/>
  <DropdownOption value="Mobility" valueLabel="Mobility"/>
  <DropdownOption value="Office" valueLabel="Office"/>
  <DropdownOption value="Other" valueLabel="Other"/>
  <DropdownOption value="Public Service" valueLabel="Public Service"/>
  <DropdownOption value="Public Space" valueLabel="Public Space"/>
  <DropdownOption value="Religion" valueLabel="Religion"/>
  <DropdownOption value="Retail" valueLabel="Retail"/>
  <DropdownOption value="Services" valueLabel="Services"/>
  <DropdownOption value="Sports and Recreation" valueLabel="Sports and Recreation"/>
  <DropdownOption value="Tourism" valueLabel="Tourism"/>
  <DropdownOption value="Vacancy" valueLabel="Vacancy"/>
</Dropdown>

<Dropdown name="year" title="Year" defaultValue="2025">
  <DropdownOption value="2008" valueLabel="2008"/>
  <DropdownOption value="2009" valueLabel="2009"/>
  <DropdownOption value="2010" valueLabel="2010"/>
  <DropdownOption value="2011" valueLabel="2011"/>
  <DropdownOption value="2012" valueLabel="2012"/>
  <DropdownOption value="2013" valueLabel="2013"/>
  <DropdownOption value="2014" valueLabel="2014"/>
  <DropdownOption value="2015" valueLabel="2015"/>
  <DropdownOption value="2016" valueLabel="2016"/>
  <DropdownOption value="2017" valueLabel="2017"/>
  <DropdownOption value="2018" valueLabel="2018"/>
  <DropdownOption value="2019" valueLabel="2019"/>
  <DropdownOption value="2020" valueLabel="2020"/>
  <DropdownOption value="2021" valueLabel="2021"/>
  <DropdownOption value="2022" valueLabel="2022"/>
  <DropdownOption value="2023" valueLabel="2023"/>
  <DropdownOption value="2024" valueLabel="2024"/>
  <DropdownOption value="2025" valueLabel="2025"/>
  <DropdownOption value="2026" valueLabel="2026"/>
</Dropdown>

<ButtonGroup name="view" title="Stock vs. development" display="tabs" defaultValue="stock">
  <ButtonGroupItem value="stock" valueLabel="Stock (this year's value)" default/>
  <ButtonGroupItem value="development" valueLabel="Change since previous year"/>
</ButtonGroup>

<Alert status="warning">
  <b>"Change since previous year" for POI density is not adjusted for growing OSM coverage.</b>
  Mapper coverage grew fastest in Hamburg's earliest years (the coverage curve stabilizes only
  around ~2014–2015 — see the citywide growth chart further down this page), so an early-year
  density delta can reflect new OSM contributors catching up rather than real commercial change.
  Offering Advantage's "change" view is less exposed to this: it is a same-year ratio to the
  citywide average, so an area-uniform coverage shift cancels out; density's raw count carries no
  such protection. Read early-year density deltas cautiously, especially before ~2014.
  A fall in a count is not evidence that places closed. When a mapper redraws a shop as a building
  outline, it leaves the point count. In Hamburg a large redraw falls into 2021-22: counted as
  points, citywide core commerce falls by 86 places that year, but it would rise by about 190 if
  the redrawn places were added back (an overstatement, because it assumes every redrawn outline
  stays on the map). Read 2022 changes cautiously.
</Alert>

```sql poi_map_data
-- Single-query form (Berlin's berlin/poi-map.md precedent, that page's `poi_map_data` block):
-- delta columns computed on the RAW (pre-suppression) oa_domain over the full series via a
-- window function, suppression applied once at the very end based on THIS row's own
-- oa_domain_min_base_flag, then filtered to the selected year -- no cross-block query chaining
-- (Evidence sql blocks are independent DuckDB-WASM queries; this keeps the whole thing in one).
with
    base as (
        select
            area_code,
            snapshot_year,
            poi_density_per_km2,
            poi_count,
            oa_domain as oa_domain_raw,
            oa_domain_min_base_flag,
            poi_density_per_km2
            - lag(poi_density_per_km2) over (
                partition by area_code order by snapshot_year
            ) as density_delta,
            -- #357: same as /berlin/poi-map. Zero-filled rows (is_zero_filled, oa_domain
            -- NULL) get their own lag partition so oa_delta is exactly as before; the
            -- density lag runs over the complete yearly series.
            oa_domain - lag(oa_domain) over (
                partition by area_code, is_zero_filled order by snapshot_year
            ) as oa_delta_raw
        from gentriduck_marts.mart_poi_offering_advantage_map
        where
            city_code = 'HH'
            and weight_variant = 'standard'
            and methodology_variant = 'faithful'
            and poi_domain_h = '${inputs.domain.value}'
    ),
    -- #352: Gebiet labels (single 'current' vintage for Hamburg).
    names as (
        select area_code, area_name
        from gentriduck_marts.dim_area_geometry
        where city_code = 'HH' and area_level = 'subarea_l2'
    )
select
    b.area_code,
    n.area_name,
    -- #352 review: the Gebiet code as a separate tooltip line, only where the label doesn't
    -- already contain it (the '<Stadtteil> · Gebiet <code>' fallback labels do).
    case when strpos(n.area_name, 'Gebiet ' || b.area_code) > 0 then null else b.area_code end
        as code_note,
    b.poi_density_per_km2,
    b.poi_count,
    case when b.oa_domain_min_base_flag then null else b.oa_domain_raw end as oa_domain,
    b.density_delta,
    case when b.oa_domain_min_base_flag then null else b.oa_delta_raw end as oa_delta,
    b.oa_domain_min_base_flag,
    -- #353: basePath-aware click-through, same `${base}`-prefixed column as /berlin/poi-map.
    '${base}/hamburg/area/' || b.area_code as link
from base as b
left join names as n on b.area_code = n.area_code
where b.snapshot_year = ${inputs.year.value}
```

<PolygonMap
    data={poi_map_data}
    geoJsonUrl={`${base}/geo/subarea_l2_live_data.geojson`}
    geoId="area_code"
    areaCol="area_code"
    value={
        inputs.metric.value === 'density'
            ? (poiView === 'stock' ? 'poi_density_per_km2' : 'density_delta')
            : (poiView === 'stock' ? 'oa_domain' : 'oa_delta')
    }
    legendType="scalar"
    colorPalette={
        inputs.metric.value === 'density' && poiView === 'stock'
            ? undefined
            : divergingPalette
    }
    min={
        inputs.metric.value === 'oa'
            ? (poiView === 'stock'
                ? symmetricDomain(poi_map_data, 'oa_domain', 1)[0]
                : symmetricDomain(poi_map_data, 'oa_delta', 0)[0])
            : poiView === 'development'
                ? symmetricDomain(poi_map_data, 'density_delta', 0)[0]
                : undefined
    }
    max={
        inputs.metric.value === 'oa'
            ? (poiView === 'stock'
                ? symmetricDomain(poi_map_data, 'oa_domain', 1)[1]
                : symmetricDomain(poi_map_data, 'oa_delta', 0)[1])
            : poiView === 'development'
                ? symmetricDomain(poi_map_data, 'density_delta', 0)[1]
                : undefined
    }
    title="Hamburg statistisches Gebiet — {inputs.metric.value === 'density' ? 'POI density' : 'Offering Advantage'}, {inputs.domain.value}, {inputs.year.value}{poiView === 'development' ? ' (change vs. previous year)' : ''}"
    link="link"
    tooltip={areaTooltip}
    emptyMessage="No data for this domain/year combination."
/>

Click a Gebiet on the map to open its profile page, which also shows the Gebiet's full
OA-by-domain profile as a radar chart.

---

## Citywide context: POI growth

<Alert status="info">
  A simple citywide total of the same governed data used above — no new indicator, weight, or
  method is introduced here, so no separate methodology sign-off applies. Unlike
  <a href="/berlin/poi-map">Berlin's equivalent section</a>, there is no land-value/rent chart here:
  Hamburg's price/rent mart now carries narrower-in-kind data (Wohnlage tier composition +
  modelled Mietenspiegel rent, I21-i/#303) than Berlin's, but no chart or section is built from it
  on this page (see <a href="/hamburg">the Hamburg data hub</a>).
</Alert>

### Shops, cafés & amenities, citywide

```sql poi_citywide
select
    snapshot_year,
    sum(poi_count) as poi_count
from gentriduck_marts.fct_poi_development
where city_code = 'HH'
group by all
order by snapshot_year
```

<Alert status="info">
  As with Berlin, these are OpenStreetMap-derived counts — growing map-contributor coverage over
  time inflates early-year counts on its own, independent of real-world change. Read the early
  years cautiously.
</Alert>

<LineChart
    data={poi_citywide}
    x=snapshot_year
    y=poi_count
    title="Total mapped shops, cafés & amenities, city of Hamburg"
    yAxisTitle="Number of mapped places"
/>

#### What kinds of places make up that total? (latest year)

```sql poi_latest_year
select max(snapshot_year) as year
from gentriduck_marts.fct_poi_development
where city_code = 'HH'
```

```sql poi_mix_latest
select
    poi_category_h,
    sum(poi_count) as poi_count
from gentriduck_marts.fct_poi_development
where city_code = 'HH'
  and snapshot_year = ${poi_latest_year[0].year}
group by all
order by poi_count desc
limit 15
```

<BarChart
    data={poi_mix_latest}
    x=poi_category_h
    y=poi_count
    title="Top 15 categories of mapped places, {poi_latest_year[0].year}"
    yAxisTitle="Number of mapped places"
    swapXY=true
/>

## Honest caveats

- **OSM early-year completeness bias** — the citywide POI-growth chart's early years should be
  read cautiously, for the same reason as Berlin's (see [methodology §6](/methodology)).
- **Gebiet names are labels, not official names** — Hamburg's statistische Gebiete have only a
  numeric code, so each is shown as its Stadtteil plus an OpenStreetMap neighbourhood name or its
  code (see the [Hamburg data hub](/hamburg)).
- **No land value or rent chart on this page (yet)** — Hamburg's price/rent mart now carries
  narrower-in-kind data than Berlin's (Wohnlage tier composition + modelled Mietenspiegel rent,
  I21-i/#303: no BRW/land-value equivalent, 2-tier not 3-tier Wohnlage, current-state-only), but no
  chart or section is built from it on this page.
- **Offering Advantage and POI density are commercial-side signals, not the outcome variable** —
  see [methodology §1](/methodology).
- **On the Offering Advantage view, thinly-mapped Gebiete are suppressed, not shown as zero** —
  same D-3 minimum-mapped-place threshold as Berlin's map (#274, ADR-0017 D5 D-3); a hatched cell
  means "no place of this kind is mapped here" or "too thinly observed," never "commercially
  dead." The density view does show 0 where no
  place of the selected domain is mapped; that is a count of mapped places, so it too can reflect
  an OSM coverage gap.
- **This map's Offering Advantage baseline is Hamburg-wide, never pooled with Berlin's** — see
  [methodology §6](/methodology)'s structural rule against pooled cross-city comparison.

## Further reading

See [ADR-0017](https://github.com/dhelweg/gentriduck/blob/main/docs/adr/0017-poi-offering-advantage-revival.md)
for how Offering Advantage is computed, the [Hamburg gentrification-stage map](/hamburg/maps)
for the governed D1/D2 outcome, the [Hamburg data hub](/hamburg) for the full inventory of what is
and isn't built for Hamburg, or [methodology & data sources](/methodology) for the full
Berlin/Hamburg comparability caveats.

---

<FooterNav />
