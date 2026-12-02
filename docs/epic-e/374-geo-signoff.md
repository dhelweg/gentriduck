# #374 geo-DS sign-off (R-C1): Hamburg Gebiet → Stadtteil by code prefix; 106001 outside the city

- **Date:** 2026-12-02. **Branch:** `feat/374-hh-gebiet-stadtteil` (base 8215450ee, head 1f77d8f93).
- **Scope:** ff4468c00 (dbt), f7d1257f4 + 609373dd1 (#371 rerun), 2982b0b20 + bd8918a8e (#355 rerun).
- **Checked against:** `docs/epic-e/374-geo-triage.md`. Warehouse opened read-only.

## Triage conditions

| Condition | Status | Evidence |
|---|---|---|
| C1: apply the prefix rule to all 943 hierarchy Gebiete | Met | `int_hamburg_gebiet_stadtteil`: 942 `code_prefix`, 1 `unassigned_outside_city`, 0 fallback. Tests `test_374_*_prefix_rule`, `_method_counts`, `_spatial_agreement`, `_sozialmonitoring_names`. |
| C2: 106001's POIs leave the Hamburg city totals upstream | Met | `int_osm_poi_hamburg` joins only `not is_outside_city` Gebiete, so 106001's POIs get `area_code = NULL` like any other out-of-city POI. That is upstream of every stock and city total (development, C5, OA, amenities). 0 POIs on 106001 in the warehouse. Test `test_374_hh_poi_city_total_inside_stadtteil`. |
| #355 re-run and report | Met | Regenerated. Deviation item 14 reports the changes. |
| Open question: is 106 Neuwerk? | Resolved | DE checked the WFS. 106001 is a 5-vertex axis-aligned rectangle (17.5 km²) near Quickborn. Neuwerk is 105001. The other 942 Gebiete sum to 754.58 km², which equals the Stadtteil and Bezirk totals. So excluding 106001 is the right call, not a geometry repair. |

## Upstream POI removal

- **Placement is right.** The exclusion is applied at the spatial join, the single entry point for Hamburg POIs. Downstream aggregates cannot see 106001's POIs, so they cannot leak into other HH aggregates or into the denominators. This is how Berlin already treats POIs outside the city.
- **The Schnelsen OA move is explained.** Up to 458 non-Hamburg POIs (2025) leave a single Stadtteil's stock. That shifts Schnelsen's LQ-based domain OA a lot (e.g. Gastronomy 0.785 → 0.882, Vacancy 0.194 → 0.371). City-wide stocks change by only 0.5–0.8 %. The new values are the correct ones. The old ones were contaminated.
- **The criterion is documented.** "Outside" means less than half of the Gebiet's area lies inside the union of the Stadtteil polygons. This is transparent and reproducible.

## R-C2 citations

Present:
- `int_hamburg_gebiet_stadtteil.sql` cites the LGV WFS layers, EPSG:25832 / ADR-0014 and ADR-0005.
- `int_osm_poi_hamburg.sql` cites R-C2 and the outside-city criterion, and marks the exclusion as gated.
- `int_poi_offering_advantage_arealevel.sql` marks the earlier "106001 looks plausible" reading as superseded by #374.

## Disclosure under preregistration discipline

- **#371 §7.8 "Data correction #374".**
  - The table is machine-generated from the two CSVs, before → after, against 8215450ee.
  - It states that no rule changed and ties the fix to §5, which already required stocks from the children inside the unit polygon.
  - Honest and sufficient.
- **Preregistration-log note.** Matches the triage wording. It is a data correction, not an amendment. Correct.
- **Primary count (correcting my triage).** My triage said "32 primaries", which was wrong. The BH-family primary rows number **28**: T8 16 + N 4 + X8 8 interaction rows. Of these, 20 rows have `role = primary` and 8 have `role = interaction`. The X8_ge5000 rows are sensitivity rows and are not counted. All 28 verdicts are unchanged.
- **Flips: no blind ratification needed.**
  - Both #371 non-primary flips sit at a CI bound of about ±0.001: H3b pivot-2023 is a sensitivity row; H3c OA-basket is a secondary row.
  - The #355 H2 A1.1 (i) row is a sensitivity row, p 0.0500 → 0.0480.
  - All three are outside every BH family. None of them feeds the statement rule or a public page.
  - They come from a data correction, not an analyst choice, so there are no forking paths.
  - The three new flags are all of the "sign unstable around zero" kind.
  - Disclosure is enough. Findings text must not cite these rows as new support. They are knife-edge.
- **#355: regenerating is ratified.** Regenerating with disclosure is better than leaving outputs known to be contaminated. Berlin is byte-identical, 0 primary verdicts change, and the flip is disclosed in item 14.
- **Item 14 citation "commit 609373dd1" is acceptable.** The #355 output files are identical at 8215450ee and 609373dd1, so the comparison base is factually right. Optional: name 8215450ee instead, so it matches #371 §7.8. Not blocking.

## Risks

- The 0.5-overlap outside-city criterion is only exercised by one Gebiet. If a future WFS vintage adds a border sliver near 50 %, the result could be unstable. The spatial-agreement and method-count tests would catch it.
- The A5 list stays on the pre-correction run (52 rows). That is acceptable because it is frozen by design, but it should stay labelled that way.

## Sign-off JSON

```json
{"verdict":"pass","rationale":"Both triage conditions met (prefix rule on all 943 Gebiete, 0 fallback; 106001 excluded at the POI spatial join, upstream of all HH stocks and city totals). 106001 is verified non-Hamburg (area closure 754.58 km2). 0 of 28 BH-family primary verdicts change. 3 knife-edge non-primary flips are disclosed in generated tables and the preregistration log as a data correction. R-C2 citations present.","risks":["0.5-overlap criterion tested on one Gebiet only","A5 list is pre-correction by design"],"recommendations":["Optionally cite 8215450ee in #355 item 14 for symmetry with #371 7.8","Do not cite the three flipped non-primary rows as new support"]}
```

## Addendum (2026-12-02): domain C2 text and the §3.6 rounding fix

Scope: 0682a165c, 3710b0c86, 23b03f67b, d5656cc5c (head d5656cc5c).

**1. Domain C2 wording (E1c §7.8 and the † footnote): accurate.**
- The numbers are right:
  - H3b upper CI bound 0.000136 → −0.001072, NOT SIGNIFICANT → SUPPORTED;
  - H3c lower bound 0.002825 → −0.000283, CONTRADICTED → NOT SIGNIFICANT.
- The §5 table cells match: [−0.469, −0.001] and [−0.000, 0.162].
- "Within about 0.001 of zero" is fair: the largest bound is 0.00107.
- "Uncorrected non-primary rows, outside every confirmatory family, not findings" matches P354 §5.4.
- The † marker is on exactly those two rows.

**2. Rounding fix: appropriate.**
- **Why 1e-9 fits.** The quantity is a population-weighted mean of integer status-class codes (1–4). It lives on a 0–4 scale, and noise from the weight arithmetic is about 1e-15. Two units can only differ for real if their class mixes or weights differ. With Bezirksregion populations of about 10^3–10^5, a real difference is of order 1/total weight, at least about 1e-6, and in practice far larger. So 1e-9 sits orders of magnitude between noise and signal. It is the same reasoning as `363-geo-tolerance-note.md` §7 (absolute 1e-9 on a bounded score), so the citation is apt.
- **Effect.** The row is a context/validity row with no threshold or verdict. It is restored to 0.856904.
- **Outputs check.** Compared with 609373dd1, the CSV differs only in `run_sha`: 492/492 rows, all other columns equal, which I checked myself. The #374 table is back to 212 rows / 211 estimates (E1c line 1222).
- **Other exposure in `thesis_matched_panel.py`.** I checked every `weighted_mean` that is then ranked:
  - `unit_levels` (U, T*, T3M, C) and the §4.2 backcast (S1/S3/S4) average continuous indicator values. Exact ties there need identical real-valued children, so noise-split ties are not a realistic risk.
  - The A4.3 Stadtteil context rho is the same: continuous inputs, no threshold.
  - The backcast has a 0.90 pass threshold. A noise-level rank change could only matter if rho sat within about 1e-4 of 0.90, which it does not.
  - No other place takes a weighted mean of discrete codes. I see no further exposure. As a hygiene step, if a future discrete-code input is added there, round it the same way.
- **R-C2.** The new code comment cites the tolerance note §7.

The addendum does not change the verdict.

Verdict: PASS
