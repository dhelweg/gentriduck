# #375 — Geo-data-scientist methodology sign-off (R-C1)

Branch `feat/375-mss-polarity` (2251becb7, ddc13abf8, 777c8db3e), reviewed as `git diff develop...HEAD`.
Basis: the approved polarity memo, as amended by the domain review. Where the two differ, the domain text wins.

## Scope reviewed

- B5 §2, §3 and §5 corrections
- B6 "Erratum (#375)"
- staging, intermediate and marts `schema.yml` descriptions (marts l.120–121 is held for #388 and was not reviewed here)
- `gentrification_index.sql` and `test_358` comments
- `web/pages/index.md` P1
- `web/pages/thesis-recheck.md` P2 (prose, tooltip and map title)

## Verification of statistical claims

| Claim | Source checked | Result |
|---|---|---|
| Thesis `status_index`/`dynamik_index` are the official MSS indices: four indicators, Dynamik = 2-year change | Thesis §4.2.1.3, p. 31 ("Der Dynamik-Index basiert jeweils auf der Veränderung der letzten zwei Jahre") | OK |
| Thesis projected cuts: binary at 0 (`> 0` → negativ/niedrig, `<= 0` → positiv/hoch); 3-class at ±0.5 | `reference/system/80_result_full_plr.sql` l.6–22; thesis §5.2.4, p. 59 | OK |
| Official MSS cuts: Dynamik ±1; Status −1 / +1 / +1.5 (hoch/mittel/niedrig/sehr niedrig) | `reference/system/50_lor_mss_idx_bzr_idx.sql` l.15–29 | OK |
| Dynamik index = z-score of the sum of the change z-scores | `50_lor_mss_idx_bzr_z.sql` (`dynamik_summe = Σ zd1..zd4`) and `_idx.sql` l.26. I recomputed z(`dynamik_summe`) on the BZR golden: max \|Δ\| = 0.015 across 137 rows (rounding only). | OK |
| B5 §3 rows | `reference/goldens/20180909_result_full_plr.csv` | OK. Reuterkiez: dyn −0.7345 → `positiv`, status 0.4916 → `mittel`, official Dynamik `stabil`. Boulevard Kastanienallee: raum_id **10020519** (Marzahn-Hellersdorf), dyn −2.482, status +1.856, official class `sehr niedrig`. Kollwitzplatz: status −0.8655 → `hoch` (official `mittel`), dyn +0.0067 → `neutral`, binary `negativ`. Volkspark Prenzlauer Berg: status +0.528 → **`niedrig`**, so the row fix is correct. Ernst-Reuter-Platz: consistent. |
| B5 class/z tables (ranges, e.g. `positiv` −5.08 … −0.50) | Serving parquet, PLR thesis variants: dynamism_index min −5.080, max 4.695 | Consistent |
| r(status, dynamik), PLR standard = −0.23 | Golden CSV and serving parquet: r = −0.2279, n = 436 | OK. The sign reading is correct: higher status_index = lower status, which goes with lower (more favourable) Dynamik. |
| Thesis p. 84 caveat (gentrified high-status areas show slightly negative Dynamik) | Thesis text: "Damit hätten gentrifizierte Gebiete … mit einem hohen sozialen Status eine leicht negative Dynamik" | Quoted faithfully |
| P2 map: the shaded value is the BZR-recomputed MSS 2017 Dynamik z-score for the changes 2014→2016 | `stg_thesis_2018_result_bzr` ← `20180909_result_full_bzr.csv`, `zeit = 201612`. Serving `standard`/`bzr`: n = 137, mean ≈ 0, sd ≈ 1.00, i.e. a z-score of the summed change z-scores, recomputed for Bezirksregionen (Abb. 9-22/9-23). MSS 2017 covers the 2-year window ending 31.12.2016. | OK. "Higher = developed worse than Berlin", "around 0 = in line with the city" and "direction, not speed" are all correct. |
| index.md P1: `low` status class = more unemployment and benefit receipt than the city | MSS convention (D1 ordinal, niedrig) | OK. The previous "low = wealthier" text was wrong and is now fixed. |

The B6 erratum points to lines in the file as originally signed. The erratum says so explicitly, and its corrections match the B5 evidence above. Withdrawing C-3 and its replacement mandate is correct. The hypothesis restatement matches Tabelle 6-16 (p. 78), as already established in the memo.

## Non-blocking notes

1. `transform/tests/test_358_status_trend_live_data_only.sql`: the comment has a dangling line that contains only `-- and`. This is cosmetic; please reflow it on the next edit.
2. `intermediate/schema.yml` `status_class_bi` says "binary … high/medium/low". This contradiction existed before this change, and the binary class has only two values. Tidy it in #388 or later.
3. P2 tooltip: "higher = worse than Berlin" is shorter than the map title's "developed worse". It is acceptable as written, but "developed worse" would be fully parallel to the title.
4. "darker = developed worse" depends on Evidence's default scalar ramp mapping higher values to darker shades. The web reviewer should confirm this on the rendered build.

## Verdict

All statistical claims in the applied text are verified against the thesis, `reference/system/*.sql`, the goldens and the serving parquet. No required changes.

Verdict: PASS
