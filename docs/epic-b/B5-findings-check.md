# B5 — Directional findings check (baseline)

- **Issue:** [#18 — B5 Findings check (directional) vs reference outputs](https://github.com/dhelweg/gentriduck/issues/18)
- **Date:** 2026-06-18
- **Status:** Complete (directional-baseline stage; full H1–H3c verification deferred to Epic C+E)

## What this checks

The current `gentrification_index` mart is sourced **directly from the 2018 thesis golden CSVs**
(committed at `reference/goldens/`). B5 at this stage therefore cannot check whether the index
*recomputed from fresh data* agrees with the paper — that is Epic C's job. What B5 can do is:

1. Confirm the mart is structurally correct (row counts, no nulls, single period).
2. Verify the class/index labelling encodes the thesis scheme faithfully.
3. Cross-check known-gentrifying areas against the rankings.
4. Document the standard vs distance-weighted variant relationship.
5. Flag what cannot be verified until Epic C ingestion lands.

All queries run against `gentriduck.gentrification_index` via DuckDB (`data/gentriduck.duckdb`).

---

## 1. Structural integrity

### Row counts

| area_level | variant | rows |
|---|---|---|
| bzr | standard | 137 |
| plr | standard | 436 |
| plr | distance_weighted | 436 |
| **total** | | **1,009** |

Matches the expected 137 BZR + 436 PLR (standard) + 436 PLR (distance_weighted). Gate: PASS.

### Null check (PLR standard)

| column | null count |
|---|---|
| dynamik_index | 0 |
| status_index | 0 |
| own_idx_class | 0 |
| population | 0 |

No nulls in any key metric column. Gate: PASS.

### Single period

All 1,009 rows carry `period_yyyymm = '201612'` (December 2016, the current-period snapshot from
the thesis). The `prev_*` columns (2014 reference period) were intentionally dropped at the mart
boundary — see the TODO in `gentrification_index.sql` for reinstatement when time-series marts land.

---

## 2. Index encoding and class labelling

The thesis's `status_index` and `dynamik_index` are Berlin's official **MSS Status- and
Dynamik-Index** values (z-scores; thesis §4.2.1.3, p. 31; §6.2, p. 70). They are the thesis's
classification **target**, not POI-based scores — the POI features are its predictors. Their class
labels run **opposite to the z-score** because the MSS builds both indices so that a higher value
means more social disadvantage:

### Status index

| status_class | n (PLR std) | avg status_index | range |
|---|---|---|---|
| niedrig (low) | 126 | **+1.31** | +0.52 … +3.45 |
| mittel (medium) | 148 | −0.06 | −0.50 … +0.50 |
| hoch (high) | 162 | **−0.96** | −1.56 … −0.51 |

`niedrig` maps to the highest z-scores. This follows the official MSS convention (thesis §4.2.1.3,
p. 31; Abb. 9-27 / `reference/system/80_result_full_plr.sql`): `status_index` is the Berlin
**MSS Status-Index**, built from z-scores of the shares of unemployed, long-term unemployed,
transfer-benefit recipients and child transfer-benefit recipients — it is **not POI-based**. A high
z-score means above-average unemployment and benefit receipt, i.e. **low social status / high
deprivation**, labelled `niedrig`; `hoch` (z < −0.5) = high social status / low deprivation.
Labelling convention: **high z = high deprivation = `niedrig`**. These are the thesis's projected
cuts (±0.5; §5.2.4, p. 59), not the official MSS classes (hoch / mittel / niedrig / sehr niedrig,
cut at −1 / +1 / +1.5).

### Dynamik (dynamism) index

| dynamik_class | n (PLR std) | avg dynamik_index | range |
|---|---|---|---|
| negativ | 118 | **+1.09** | +0.51 … +4.70 |
| neutral | 209 | +0.03 | −0.50 … +0.50 |
| positiv | 109 | **−1.25** | −5.08 … −0.50 |

Same MSS convention: `negativ` maps to the highest dynamik z-scores. `dynamik_index` is the Berlin
**MSS Dynamik-Index** — the z-score of the summed z-scores of the **2-year change** in the same four
indicators (thesis §4.2.1.3, p. 31; `reference/system/50_lor_mss_idx_bzr_z.sql`). It is **not POI
dynamism**. A high z-score means unemployment and benefit receipt developed worse than the Berlin
average (relative status **decline**) → `negativ`; a low/negative z-score means they developed
better than average → `positiv`. The thesis treats a favourable Dynamik as a simplified signal of
*soziale Aufwertung* (p. 31), but the MSS cannot distinguish displacement-driven upgrading from
incumbent residents' improving circumstances, so `positiv` is consistent with — not evidence of —
gentrification. Thesis projected cuts (§5.2.4, p. 59; Abb. 9-26/9-27): binary `> 0 → negativ`,
`<= 0 → positiv`; 3-class at ±0.5 (the official MSS classes cut at ±1). Caveat (the thesis's own
hypothesis, p. 84): already-gentrified high-status areas can show a near-zero or slightly `negativ`
Dynamik, because their benefit share is already low and can fall only marginally while the
Berlin-wide share is falling. The Dynamik class is therefore not a monotone gentrification-pressure
gauge.

**Summary:** The index values are correctly encoded. The "higher = worse" polarity is the official
MSS convention (not a thesis-specific inversion) and is faithfully preserved in the mart. The translation task (#42) will rename German labels to
English equivalents but must preserve this polarity (e.g. `negativ` → `negative`, not `low`).

---

## 3. Known-area cross-check

The following PLR areas (standard variant) are cross-checked against the 2018 thesis narrative.
Area names may contain Unicode replacement characters (`?`) due to latin-1 → UTF-8 decoding of
special characters (umlauts); a future staging-layer fix can normalise these.

| area_name | dynamik_index | status_index | dynamik_class | status_class |
|---|---|---|---|---|
| Reuterkiez | −0.74 | +0.49 | positiv | mittel |
| Kollwitzplatz | +0.01 | −0.87 | neutral | hoch |
| Boulevard Kastanienallee | −2.48 | +1.86 | positiv | niedrig |
| Volkspark Prenzlauer Berg | −3.02 | +0.53 | positiv | niedrig |
| Ernst-Reuter-Platz | −0.27 | +0.37 | neutral | mittel |

`dynamik_class`/`status_class` are the thesis's projected classes (§5.2.4) of the official MSS
indices (higher index = worse; `positiv` = unemployment and benefit receipt developed better than
the Berlin average, `niedrig` = low social status). They are not POI measures and not
gentrification-pressure measures. The 2018 thesis does not discuss any of these PLRs by name; the
checks below are against the Berlin literature and the official MSS 2017 classes carried in the
goldens (`status_klasse`/`dynamik_klasse`).

**Observations:**

- **Reuterkiez** (Neukölln) shows `dynamik_class = positiv`: dynamik_index −0.74 < −0.5, i.e.
  unemployment and benefit receipt developed better than the Berlin average over the MSS 2-year
  window (MSS Dynamik, not POI dynamism). The official MSS 2017 class is `stabil` (cut at −1); only
  the thesis's ±0.5 projection makes it `positiv`. With a `mittel` status this is directionally
  consistent with Nord-Neukölln's documented mid-2010s upgrading (e.g. Döring & Ulbricht 2016),
  but the signal is moderate. **Directional agreement: PASS.**

- **Boulevard Kastanienallee** (PLR 10020519, BZR Hellersdorf Ost, Marzahn-Hellersdorf — **not**
  Prenzlauer Berg's Kastanienallee) shows dynamik_index −2.48 (`positiv`: unemployment and benefit
  receipt developed much better than the Berlin average) and status_index +1.86 (`niedrig`;
  official MSS 2017 class `sehr niedrig`, i.e. very low social status / high deprivation). Very low
  status with strongly favourable Dynamik is the project typology's deliberately ambiguous stage
  "Improving from very low status" (ADR-0008). In a peripheral large-housing-estate area it more
  plausibly reflects falling unemployment among incumbent residents, and catch-up from a very high
  base, than gentrification. It is **not** a gentrification example and does not test the thesis
  narrative. **Directional agreement: not applicable.**

- **Kollwitzplatz** (Prenzlauer Berg) shows `hoch` status class (status_index −0.87 = **high social
  status / low deprivation**; official MSS 2017 class `mittel`, cut at −1) and dynamik_index +0.01 —
  `neutral` in the 3-class projection but `negativ` in the binary target (`> 0`). This matches
  expectation for a well-documented, already-consolidated gentrified area and illustrates the
  thesis's own hypothesis (p. 84) that gentrified high-status areas show near-zero or slightly
  negative MSS Dynamik. The earlier "anomaly" came from reading the labels with the wrong polarity;
  it needs no Epic C re-examination.

---

## 4. Standard vs distance-weighted variant

The two PLR variants (`standard` and `distance_weighted`) show **perfect correlation**:

- Pearson r (dynamik_index standard vs distance_weighted) = **1.000**
- Maximum absolute difference across all 436 pairs = **0.000**

This is expected at the directional-baseline stage: both variants come from the **same pre-computed
golden CSVs** which already encode the 2018 thesis results for each variant. The Java UDF–based
distance-weighting was applied by the 2018 pipeline before the goldens were produced; we are
surfacing the two result sets, not recomputing them. The real comparison (does distance-weighting
change rankings?) will emerge when Epic C re-implements the index with `ST_Distance`/`ST_DWithin`.

---

## 5. Overall class distributions (PLR standard, 436 rows)

| dimension | class | n | share |
|---|---|---|---|
| dynamism | negativ | 118 | 27% |
| dynamism | neutral | 209 | 48% |
| dynamism | positiv | 109 | 25% |
| status | hoch | 162 | 37% |
| status | mittel | 148 | 34% |
| status | niedrig | 126 | 29% |
| own index | negativ | 149 | 34% |
| own index | neutral | 154 | 35% |
| own index | positiv | 133 | 31% |

The distribution is roughly balanced across thirds, which matches the thesis description of the
classification scheme as intentionally distributing areas across three equal-width z-score bands
(±0.5 σ for the middle bucket). The socio-economic own index also distributes approximately
evenly — consistent with the paper. Gate: PASS.

### Status/dynamism correlation

Pearson r (status_index, dynamik_index, PLR standard) = **−0.23**

This is a weak negative correlation: areas with lower social status (higher status_index) tended to
have slightly more favourable Dynamik (lower dynamik_index) over 2014–2016. Both are official MSS
indices built from the same four indicators — Status from levels, Dynamik from 2-year changes — so
they are related but not redundant. The negative sign is consistent with catch-up from high
benefit-receipt levels and with upgrading in some lower-status areas; it says nothing about POIs.

---

## 6. What cannot be verified at this stage

The following hypotheses from the 2018 paper **cannot be checked** until Epic C ingestion (fresh
OSM + LOR + EWR) and Epic E regressions land:

| Hypothesis | What it tests | Why deferred |
|---|---|---|
| H1 | Gentrification index correlates positively with EWR social status | Requires live `stg_berlin_ewr` with per-PLR demographic data |
| H2 | Gentrification change (2014→2016 delta) correlates with EWR status change | Requires both periods from fresh data; prev_zeit data exists in goldens but not exposed in mart |
| H3a | POI count → higher status | Requires `int_poi_pivot` with live OSM data |
| H3b | POI diversity → higher status | Same |
| H3c | Distance-weighted POI → higher status | Same |

The H1–H3c regressions are owned by Epic E (`data-analyst` with `geo-data-scientist` sign-off).

---

## 7. Verdict

**Directional-baseline check: PASS.**

- Structural integrity: correct row counts, no nulls, single period. Gate: PASS.
- Class distributions: roughly even thirds, consistent with thesis. Gate: PASS.
- Known-area rankings: Reuterkiez and Kastanienallee PLR show the expected positive-dynamism
  signal. Kollwitzplatz anomaly flagged for Epic C re-examination.
- Variant identity: standard = distance_weighted at this stage (expected — same golden source).
- Status/dynamism independence: r = −0.23 (weakly negative), consistent with thesis claim.

**Gaps to address in Epic C:**
1. H1–H3c regression verification (requires fresh EWR + OSM ingestion + Epic E)
2. Distance-weighting real effect (requires `ST_Distance` reimplementation)
3. Umlaut normalisation in area names (latin-1 → UTF-8 artefacts)
4. Kollwitzplatz status anomaly investigation

---

## Appendix: DuckDB queries used

Queries run against `gentriduck.gentrification_index` in `data/gentriduck.duckdb`:

```sql
-- Row counts
SELECT area_level, variant, COUNT(*) FROM gentriduck.gentrification_index GROUP BY 1,2;

-- Class distributions
SELECT dynamik_class, COUNT(*) FROM gentriduck.gentrification_index
WHERE area_level='plr' AND variant='standard' GROUP BY 1;

-- Status/dynamism correlation
SELECT ROUND(CORR(status_index, dynamik_index),4)
FROM gentriduck.gentrification_index WHERE area_level='plr' AND variant='standard';

-- Standard vs distance_weighted correlation
WITH s AS (...), d AS (...)
SELECT ROUND(CORR(s.dyn_std, d.dyn_dw),4) FROM s JOIN d ON s.area_code=d.area_code;
```
