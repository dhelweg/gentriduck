# #337 step 2: geo-DS sign-off on node-to-way migration and the C5 decision

Signer: geo-data-scientist (spatial/statistical lens). Separate session, **not R4**. This decides
whether the method changes, so ADR-0027 R4 is excluded; Opus under R6 (new method decision).
The domain lens signs separately (`docs/epic-c/337-domain-signoff.md`).

Reviewed at `afe3f8660` (branch `feat/337-node-way-migration`):
`docs/epic-c/337-node-way-migration-evidence.md` (pre-registration §§1-3 at `fd6533bd7`, results §4),
`docs/epic-c/337-node-way-migration-year-city.csv`, `ingestion/berlin/osm/measure_node_way_migration.py`,
`docs/methodology/index-definition.md` §1.6, §2.4, §8, `int_poi_status_dynamism.sql`, and the
gitignored outputs in `data/raw/osm/migration/`. The warehouse (`data/gentriduck.duckdb`) was not opened.

## Verdict

**Verdict: PASS**

This verdict covers the measurement as evidence. The decision is **option (d): no change to the
governed C5 term. Node-only stays the primary measure, with the limitation stated and quantified,
and a migration-corrected robustness variant is added to the §8 sensitivity plan.** Binding
conditions B1-B3 are below. Findings F1-F5 each have replacement text.

## 1. The measurement holds up as evidence

- **Pre-registration was followed.** Window, radius, match key, location rule and placebo were
  committed before the run, and the reported primary is exactly that specification. The departures
  are disclosed and do not matter: the 63 events dated 2007 change no headline share by more than
  0.1 pp, and the -730 d placebo was added for symmetry.
- **The signal is far above chance and the matches look like real redraws.**
  - The migration share is 14.3% in Berlin and 19.8% in Hamburg. The placebo gives 0.5-0.6%, about
    25-35 times less.
  - The median match distance is 6.9 m, the median time gap is 0 days, and 89.3% of matches fall in
    the same changeset as the node deletion. That pattern fits a mapper redrawing the same object, not
    coincidence (cf. Barron, Neis & Zipf 2014 on history-based intrinsic OSM quality indicators).
- **The result is robust to the specification.**
  - Across the 3x3 window/radius grid the share is 12.4-15.9% in Berlin and 17.1-21.9% in Hamburg.
  - Key=value matching, category matching, open ways and latest-location centroids each move it by
    0.8 pp or less.
  - The known biases mostly point downward: relations are not read, large footprints can fall outside
    the 50 m radius, and redraws later than 180 d are missed. The one upward bias is about 0.5 pp of
    chance matches. The figures are therefore close to, and probably slightly below, the true share.
- **The CRS and distance handling are acceptable for a match radius.**
  - Equirectangular metres at 53°N over distances of 50 m or less have negligible error.
  - Areas are assigned in the native UTM zone of each city (EPSG:25833 and EPSG:25832), as
    index-definition §0.3 requires.
- **Limits that the data cannot resolve, already disclosed:**
  - 85.7% of Berlin removals and 80.2% of Hamburg removals have no matching way gain. These removals
    mix real closures, tag-schema drift and redraws outside the window, and nothing in this
    measurement separates them.
  - The numbers measure how big the migration artefact is. They do not measure how many businesses
    closed.

## 2. Decision-relevant checks I ran (read-only)

**Method.** I used scratch scripts that are not committed; B2 makes this run reproducible in the
repo. The steps were:
1. Read the Jan-1 snapshots `data/raw/osm/{berlin,hamburg}/YYYY.parquet` for 2009-2026.
2. Assign each node by point-in-polygon in the native CRS to the D3 grain: Berlin PLR 2021, which
   approximates `int_poi_share_base_2021` (that model remaps by crosswalk), and Hamburg
   statistisches Gebiet, the grain `int_osm_poi_hamburg` joins to. Hamburg Stadtteil was run as well.
3. Build a "corrected" count: the observed node count plus the cumulative primary-rule migrated
   removals in that area dated before the Jan-1 snapshot. This assumes the way persists, so it is an
   upper bound on the correction.
4. Recompute the D3 quantities exactly as `int_poi_status_dynamism` defines them: share; yearly
   change in share; a z-score per year, winsorized at ±3; and `status_score`.
5. Compare observed with corrected, and correlate both with the per-area migration share and with
   MSS 2021/2023/2025 (`data/raw/berlin/mss`).

| Check | Berlin PLR (n≈541) | Hamburg stat. Gebiet (n≈940) |
|---|---|---|
| Cumulative migrated removals / node count at Jan-1 2026 (city) | 7,211 / 150,651 = 4.8% | 4,077 / 66,472 = 6.1% |
| Per-area relative correction, p50 / p90 (2016-2026) | 4.6-5.7% / 10-16% | 4.8-6.1% / 18-23% |
| Spearman, observed vs corrected `dynamism_score`, per year 2010-2026 (min / median) | 0.977 / 0.994 | 0.959 / 0.981 |
| Same, with the widest grid cell (180 d / 100 m) | 0.974 / 0.993 | 0.957 / 0.978 |
| Areas that change side of the median (the §1.6 D3 split), per year (max / median) | 4.8% / 3.0% | 7.4% / 3.5% |
| Spearman, observed vs corrected `status_score` | ≥ 0.995 | ≥ 0.993 |
| Two-year share deltas at the MSS edition windows (2013-15 … 2023-25): Spearman, observed vs corrected | 0.984-0.998; terciles change for 2.0-9.2% of areas | n/a |
| Areas with ≥ 30 removals (needed to estimate an area-level rate) | 475 / 542 | **227 / 942** |

**MSS coupling (Berlin)** = Spearman between the 2-year D3 share delta and the MSS Status or Dynamik
class, computed on observed and on corrected counts.
- Over the 11 windows and 3 editions, the coefficient moves by **at most 0.02**. The sign never
  flips except where |ρ| is below 0.01.
- Some coefficients sit near the naive α = 0.05 threshold (|ρ| ≈ 0.084 at n = 541) and cross it.
  Example: 2023-25 share delta vs MSS 2023 Dynamik moves from -0.074 to -0.088. For borderline rows
  the correction can therefore decide a naive significance label, though not the direction.

**Is the correction correlated with the target?**
- **Social status.** Spearman of the relative correction with MSS Status is -0.10 to -0.16 in
  2016-2021 and -0.04 in 2026. The 2016 median correction is 7.5% in status class 1 (high status) and
  3.4% in class 4. The correlation is weak and fades over time. Correlation with MSS Dynamik is
  |ρ| ≤ 0.10.
- **Inner vs outer city.** The share of removals that are migrations is **higher in outer
  districts**.
  - Berlin: Marzahn-Hellersdorf 20.6%, Neukölln 18.1%, Steglitz-Zehlendorf 17.9%; against Mitte
    12.9%, Friedrichshain-Kreuzberg 12.3%, Charlottenburg-Wilmersdorf 7.4%.
  - Hamburg: Wandsbek/Bergedorf about 24%, Mitte 16.2%.
  - Relative to the count, Berlin's inner districts (01, 02, 08) and the rest are equal (4.8% vs 4.9%
    in 2026).
  - The driver is area-like categories (parking, schools, playgrounds; evidence §4.4), which are
    more common in outer districts.
  - The public page's statement that redrawing is "likelier in well-mapped inner-city areas" is
    therefore **not supported** (F4).
- **Event shocks are the exception to the small average effect.**
  - A few single-changeset bulk redraws, mostly shopping centres, produce large local one-year
    shocks. Hamburg changeset 113543473 (Nov 2021) redrew 97 POIs, mostly clothing, in Stadtteil
    02101. Altogether 222 core-commerce migrations fell in 02101/02103 in 2021, and Hamburg's
    core-commerce node total *fell* (9,338 → 9,270).
  - For a **core-commerce-only** share at Hamburg statistisches Gebiet, the 2021→22 delta has
    observed-vs-corrected Spearman **0.51**, with 47% of areas changing side of the median. The cause
    is the shrinking city denominator: it flips the sign of the share change in every unchanged area.
    For the total-POI D3 used by the index, the same year gives 0.959.
  - Every other city-year for core commerce is ≥ 0.95.
  - Changesets with ≥ 20 migrated removals are rare: 10 changesets hold 337 of 14,103 matches (2.4%).
    Berlin's largest is 45, in 12200515 in 2026.

## 3. Decision: option (d)

**(b) An area-level migration term in C5: rejected.**
1. *Small effect where the index uses D3.* Annual dynamism ranks agree at ρ ≥ 0.959 (median 0.98-0.99).
   Median-split reassignments are 2-7%, about the same as the year-to-year noise the QA-winsor and
   the §8.5 cut-point perturbation already bound. Status ranks agree at ρ ≥ 0.993.
2. *The term would be an estimate, not an observation.*
   - It depends on the match rule (grid range ±2 pp).
   - It contains about 0.5 pp of chance matches, misses relations, and needs a persistence assumption.
   - At Hamburg's D3 grain only 227 of 942 areas have the ≥ 30 removals needed for a stable area rate.
     For three quarters of the units, an area-level term would add estimation noise of about the same
     size as the bias it removes. That conflicts with the transparency principle of OECD/JRC (2008):
     prefer a documented simple method plus sensitivity analysis to an opaque adjustment.
3. *It would break comparability with the thesis.*
   - The 2018 thesis counts nodes only: OSM2Hive `HiveNodeImporter`, `reference/system/10_staging_osm.sql`
     and `20_transform_osm_poi.sql`, Helweg 2018.
   - Epic B is a directional revival (CLAUDE.md, Epic B framing), and the A3 golden agreement is
     measured on that node-only construct.
4. *C5's premise survives.* C5 (C5-geo-signoff; ADR-0008 Decision 5) relies on coverage artefacts
   being roughly common-mode, so that they cancel in shares. Migration relative to the count is
   roughly uniform across districts and status classes: 4.8% vs 4.9% inner/outer, |ρ| ≤ 0.16 with
   status. It is roughly common-mode in the same sense.

**(c) Extracting closed ways as POIs: rejected for now.**
- **It changes the construct.** The way-gain set (143,554 closed-way POI-type gains in two city
  bboxes) is of the same order as the node set. It is dominated by natively area-mapped parking,
  schools and recreation, not by migrated shops. D3 would become a different measure with its own
  completeness drift (building-import and campaign waves; cf. Hamburg 2021). It would also lose
  comparability with the thesis and the goldens.
- **It adds a new spatial method**, which needs its own pre-registration and sign-off:
  - way history in the extractor (≈ 51 min per scan, node-location resolution);
  - a centroid-vs-polygon assignment rule for footprints that span PLR boundaries (MAUP);
  - de-duplication of node+way double mapping, which OSM's "One feature, one OSM element" guideline
    discourages but does not prevent.
- The OSHDB literature treats geometry-type changes as a known history pitfall to be handled
  explicitly, not silently merged (Raifer et al. 2019).
- This is not justified by an effect of the size measured. Revisit (c) only if D3 is ever narrowed
  to a **core-commerce-only** headline measure. The Hamburg 2021 shock shows that this is where the
  bias stops being negligible.

**(a) Documented limitation only: not enough on its own.** The average bias is small, but it is not
zero. Bulk-redraw events can decide a borderline naive significance label or swing a domain-level
(core-commerce) share in one city-year. Analyses that consume domain-level features (H1b, OA,
offering relevance) are exposed to it. A disclosure alone would leave the published lead-lag rows
unchecked against the artefact.

**Therefore (d):** the primary D3/C5 stays as it is (node-only, share-normalised), and a
**migration-corrected robustness variant** becomes a §8 sensitivity item (§8.7 below). The variant
adds back cumulative migrated removals per area. It is run on the published H3a/H3b cross-lagged
rows (E1 Berlin, E5 Hamburg) and on the domain-level rows. A row whose verdict changes is labelled
migration-sensitive and is not counted as a finding.
- **City-agnostic (ADR-0005).** The measurement script already keys on a city table. The variant
  reads a per-(city, area, year) artefact and needs no Berlin-specific code.
- **Cost.** It reuses the existing `scan` output; no new tool or source.

## 4. Binding conditions

- **B1 (step 3).** Replace the "Measurement scope (2026-10-27)" paragraph of index-definition.md §2.4
  with the text in §5.1. Insert §8.7 (text in §5.2) in the same commit. This touches
  methodology-bearing files, so it needs both signers' PASS (this file plus the domain sign-off).
- **B2 (follow-up ticket; must land before the next regeneration of E1/E5 findings is integrated).**
  1. Extend `measure_node_way_migration.py`'s `match` stage to write a gitignored artefact of
     cumulative primary-rule migrated removals per (city, D3 area_code, year), all POIs and core
     commerce. For Berlin, assign through the same PLR 2021 remap as `int_poi_share_base_2021`; for
     Hamburg, use statistisches Gebiet.
  2. Add an opt-in variant to `analysis/e1_regressions.py` and `analysis/e5_hamburg_lead_lag.py` that
     reruns the H3a/H3b cross-lagged rows and the domain-level rows on the migration-corrected counts.
  3. Report both results side by side. Label every row whose verdict changes "migration-sensitive".
  4. Cite this sign-off in the SQL/script comments (R-C2).
- **B3 (public page, with the domain lens).** Replace the "Only points are counted" bullet on
  `web/pages/methodology.md` with the F4 text, or a domain-lens rewording that keeps the numbers and
  drops the inner-city claim. This changes a limitations statement, so it needs both gates and the
  web build rule.

## 5. Replacement texts

### 5.1 index-definition.md §2.4: replace the paragraph "**Measurement scope (2026-10-27).** … conditions 1-2)."

> **Measurement scope (2026-10-27; node-to-way decision 2026-12, #337).** D3 counts **POIs mapped as
> OSM nodes** at each snapshot date, as the 2018 thesis did (OSM2Hive node import,
> `reference/system/10_staging_osm.sql`). Deleted nodes are removed from every later snapshot (they
> were wrongly kept until `13fb28ef`; `docs/epic-c/OSM-extractor-fixes-2026-10-evidence.md`). A POI
> redrawn from a node to a closed way therefore reads as a removal. #337 measured this from the full
> way history (`docs/epic-c/337-node-way-migration-evidence.md`, pre-registered):
> - 14.3% of Berlin and 19.8% of Hamburg POI-node removals are such redraws (placebo 0.5%). For core
>   commerce the figures are 8.1% and 18.1%.
> - Redraws are concentrated in area-like categories: parking, schools, recreation.
> - Cumulatively they equal about 5-6% of the node count, roughly uniformly across districts and MSS
>   status classes.
>
> Adding them back changes the yearly `dynamism_score` ranking only slightly (Spearman with the
> observed ranking ≥ 0.95; 2-7% of areas change side of the median). **Decision (geo-DS and domain
> sign-offs `docs/epic-c/337-geo-signoff.md`, `docs/epic-c/337-domain-signoff.md`): C5 gets no
> area-level migration term and ways are not extracted.** The node-only construct stays primary. The
> migration-corrected variant is a required robustness check (§8.7), because single bulk redraws
> (e.g. a shopping centre in Hamburg-Altstadt, 2021) can shift one area-year strongly. A falling
> node count is never evidence of business closure.

### 5.2 index-definition.md: new §8.7, inserted after §8.6

> ### 8.7 Node-to-way migration robustness (#337)
> Re-run the H3a/H3b cross-lagged rows and every published domain-level D3 row on
> migration-corrected counts: observed nodes plus cumulative node removals matched to a same-type
> closed-way gain within 90 days and 50 m (`docs/epic-c/337-node-way-migration-evidence.md`).
> Report both side by side. A row whose verdict changes is labelled *migration-sensitive* and is not
> reported as a finding. This is a robustness check, not a correction; the primary D3 stays
> node-only (§2.4).

## 6. Findings

Findings F1-F3 apply to the evidence doc and do not block this PASS. F4 and F5 are carried by B3 and
B2.

- **F1 (evidence doc §4.3; wrong statement of the D3 grain).** §3 calls Hamburg Stadtteil "the area
  unit `int_osm_poi_hamburg` uses". That model joins to **statistisches Gebiet** (≈ 942 units), with
  Stadtteil as a roll-up. The pre-registration should stay unchanged; add a correction note.
  Append to §4.3:
  > *Correction (geo-DS, #337 F1):* the Hamburg D3 grain is statistisches Gebiet (`int_osm_poi_hamburg`),
  > not Stadtteil. The pre-registered Stadtteil statistics above are kept. At the Gebiet grain only
  > 227 of 942 areas reach 30 removals, and the per-area correction is more dispersed (p90 of
  > migrated/nodes 18-23% vs 10-16% for Berlin PLR); see `docs/epic-c/337-geo-signoff.md` §2.
- **F2 (evidence doc §4.6; matches concentrate in bulk changesets, not reported).** Append a bullet:
  > - Bulk redraws: 10 changesets with ≥ 20 matched removals each hold 337 of 14,103 matches (2.4%).
  >   The largest is Hamburg changeset 113543473 (Nov 2021, 97 matches, mostly clothing, Stadtteil 02101,
  >   a shopping-centre redraw). These produce local one-year shocks larger than the average effect.
- **F3 (evidence doc closing line; no pointer to the decision).** Replace the final paragraph
  ("Decision on a C5 migration term … was changed.") with:
  > The decision (#337 step 2) is option (d): no C5 migration term and no way extraction, with a
  > migration-corrected robustness variant (index-definition.md §8.7). See `docs/epic-c/337-geo-signoff.md`
  > and `docs/epic-c/337-domain-signoff.md`. No index, ingest output, dbt model or published value was
  > changed by this measurement.
- **F4 (public page; claim contradicted by the evidence).** `web/pages/methodology.md` says redrawing
  "is likelier in well-mapped inner-city areas, so it can pull their commercial dynamism down". The
  measured migration share is higher in outer districts in both cities (§2), and relative to the
  count it is uniform. Replacement bullet (for B3):
  > - **Only points are counted.** Only places mapped as points are counted, as in the 2018 thesis.
  >   When a mapper redraws a place as a building or area outline, it drops out of the count. We
  >   measured this in the full OpenStreetMap history: about one in seven removed points in Berlin
  >   and one in five in Hamburg is such a redraw. Most are car parks, schools and playgrounds, not
  >   shops. The effect is spread fairly evenly across the city and changes the area rankings only
  >   slightly. Single large redraws, such as a shopping centre, can still move one area in one year.
  >   We report a check that adds the redrawn places back ([#337](https://github.com/dhelweg/gentriduck/issues/337)).
  >   A fall in an area's count is not evidence that businesses closed. Nothing on this site treats a
  >   disappearing point of interest as a closure or as commercial displacement.
- **F5 (index exposure; borderline naive significance).** Correcting for migration moves the D3-vs-MSS
  rank coupling by ≤ 0.02, which is enough to move naive significance labels near |ρ| ≈ 0.084 (§2).
  B2 discharges this. Until then, no H3a/H3b row whose bootstrap CI ends within 0.02 of zero may be
  promoted from "borderline" in public copy. No replacement text is needed beyond the existing
  "(borderline)" labels.

## Findings ID list

F1, F2, F3, F4, F5. Binding conditions B1, B2, B3.

## Sources

- Helweg (2018), thesis; node-only extraction in `reference/system/10_staging_osm.sql`,
  `reference/system/20_transform_osm_poi.sql` (OSM2Hive `HiveNodeImporter`).
- OpenStreetMap Wiki, "One feature, one OSM element",
  https://wiki.openstreetmap.org/wiki/One_feature,_one_OSM_element (node vs. building-outline mapping
  of the same POI).
- Raifer, M., Troilo, R., Kowatsch, F., et al. (2019). OSHDB: a framework for spatio-temporal
  analysis of OpenStreetMap history data. *Open Geospatial Data, Software and Standards* 4:3.
- Barron, C., Neis, P., Zipf, A. (2014). A comprehensive framework for intrinsic OpenStreetMap quality
  analysis. *Transactions in GIS* 18(6), 877-895.
- OECD/JRC (2008). *Handbook on Constructing Composite Indicators*, §§ on uncertainty and sensitivity
  analysis.
- ADR-0002 (osmium/pyosmium), ADR-0005 (city-agnostic core), ADR-0008 Decision 5 (completeness),
  ADR-0027 R4/R5/R6; `docs/epic-c/C5-geo-signoff.md`; `docs/methodology/2026-10-evidence-integrity-geo-signoff.md`
  condition 2.
