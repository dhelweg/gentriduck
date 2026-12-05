# E1c — Matched Berlin–Hamburg comparison of the thesis hypotheses (#371)

> **Generated** by `analysis/thesis_hypothesis_suite.py --panel matched` from `docs/epic-e/matched-comparison-results.csv` and `docs/epic-e/matched-comparison-metadata.json` — do not hand-edit (pre-registration §9.2). Interpretation is left to the reviewers and the analyst.

- **Run:** `run_sha` e68801273c0c; B = 1999 block-bootstrap draws; seed 42 (Hamburg X8 stream 43); α = 0.05; G = 24 k-means blocks per city.
- **Binding design:** `docs/methodology/371-matched-comparison-preregistration.md` (Revisions 1–3, Amendment 4, Amendment 4 revision 1, and Amendment 5 (post-results-generation, with its correction note, 4b3551bf); the M3 clarification of the §8.2 guard, ccf06121), with `docs/methodology/354-355-hypothesis-suite-preregistration.md` (Amendments 1–3) for the shared estimators. Data evidence: `docs/epic-e/371-data-checks.md`.
- **Gate:** methodology-bearing (R-C1). Geo-DS and domain `Verdict: PASS` on these results are required before integration into `develop` or any publication.

## 1. What is matched and what is not

E1c compares the eight thesis hypotheses in Berlin and Hamburg on a matched design. It removes the differences that design can remove: **grain** (Berlin Bezirksregion vs Hamburg Stadtteil, units of about 15,000–26,000 residents and 4–6 km²), **construct** (the same three labour-market and transfer indicators U, T, C in both cities, with Berlin T re-based to all recipients, T\*), **time** (the same editions, reference dates and 2-year windows), **POIs** (the same basket, OA definition, snapshots and feature list) and **claim** (a city difference is a tested, multiplicity-controlled statement). What it cannot remove: the indicator definitions are not identical (§3.2), OSM mapping density differs between the cities (§2.4), the shocks hit the two indicator sets differently (§4.4), and with n ≈ 100–143 units per city the power for city differences is low (§6.4). **A 'no difference detected' is never 'the same'.** The framing stays as in Epic B: a directional comparison, not a replication (pre-registration §1).

**Power (pre-registration §6.4, stated up front).** At n ≈ 130 vs 65 (H1a/H1b), SE(Δρ) ≈ √(1/130 + 1/65) ≈ 0.15 before the design effect, so MDD ≈ 0.42. For the H3 pooled rows (286 vs 198), MDD ≈ 0.26 before the design effect. **X8 can detect only large city differences.** Every interaction row prints its own MDD (2.8 × the bootstrap SE of Δ).

**Robust-DIFFERS rule (§6.3, D1, D8, D10; binding).** A city difference may be **stated** only if X8 gives DIFFERS under the primary **core-3H** **and** in the ≥ 5,000-resident panel (BH over that panel's 8 X8 rows, NO DATA rows not counted in m; Amendment 5, A5.2), **and** under the T-free construct (core-2, because Hamburg S5 excludes AsylbLG; data checks §3) Δ has the same sign **and** its unadjusted 95% block-bootstrap CI excludes 0 (sensitivity criterion, no BH); **and** its Δ has the same sign under core-3M (sign only). A DIFFERS that fails any condition is reported as "differs only under <condition>; not stated as a city difference". DIFFERS states only that the within-city association differs at the harmonised construct and the matched grain; it does not say that the processes differ. "Same verdict in both cities" is never shown as agreement unless X8 says NO DIFFERENCE DETECTED and the MDD is at most 0.30 (ρ) / 0.10 (AUC); even then it reads "no difference detected", never "the same".

**Scale caveat (R1).** The matched units (15–26k residents) are coarser than the scale at which gentrification is usually observed, so a null here does not rule out a neighbourhood-scale process.

**Binding page wording (R7):** "Welfare receipt is measured slightly differently in the two cities: Berlin's figure, derived from two published indicators, includes social assistance (mainly older and disabled people); Hamburg's includes asylum-seeker benefits. A city difference is only stated if it also appears without this indicator."

**Binding page wording wherever Hamburg change is shown (E9):** "In Hamburg, the welfare indicator includes asylum-seeker benefits. Where the city opens or closes refugee accommodation, an area's figure can change by tens of percentage points without any change among its existing residents. Such changes show where accommodation was placed. We do not read them as neighbourhood decline or improvement."

## 2. Side by side

Primary per city: BH across the city's 8 thesis primaries (T8). City difference: X8, BH across the 8 Δ = θ_BER − θ_HH. ρ: higher K = more disadvantage. *Italic* = "Holds?" (Berlin) / "Matches Berlin 2018?" (Hamburg), P354 §5.6 with Amendments 2–3.

| # | Hypothesis | 2018 thesis | Berlin matched | Hamburg matched | City difference tested |
|---|---|---|---|---|---|
| H1 | Der soziale Status einer Nachbarschaft hängt mit den lokalen Angebotsstrukturen zusammen. | supported | AUC 0.784 [0.692, 0.861], n = 143 (24 blocks), p_BH = 0.0020: **SUPPORTED** (acceptable); *holds* | AUC 0.730 [0.616, 0.821], n = 99 (24 blocks), p_BH = 0.0020: **SUPPORTED** (acceptable); *holds* | **NO DIFFERENCE DETECTED** (too imprecise to say the cities agree: MDD 0.193 > 0.10), Δ 0.054 [-0.076, 0.190], MDD 0.193, p_BH = 0.6211; flags: `small_units_flip (sign unstable around zero); core2_flip (sign unstable around zero)` |
| H1a | Umgebungen mit vielen Cafés haben einen vergleichsweise hohen sozialen Status. | undecided | ρ -0.249 [-0.452, -0.054], n = 130 (24 blocks), p_BH = 0.0256: **SUPPORTED** (small); *stronger than thesis* | ρ -0.487 [-0.699, -0.191], n = 67 (21 blocks), p_BH = 0.0080: **SUPPORTED** (moderate); *stronger than thesis* | **NO DIFFERENCE DETECTED** (too imprecise to say the cities agree: MDD 0.474 > 0.30), Δ 0.237 [-0.112, 0.529], MDD 0.474, p_BH = 0.5823 |
| H1b | Umgebungen mit vielen Fast Food Geschäften haben einen vergleichsweise niedrigeren sozialen Status. | supported | ρ 0.546 [0.385, 0.686], n = 130 (24 blocks), p_BH = 0.0020: **SUPPORTED** (large); *holds* | ρ 0.682 [0.492, 0.808], n = 67 (21 blocks), p_BH = 0.0020: **SUPPORTED** (large); *holds* | **NO DIFFERENCE DETECTED** (too imprecise to say the cities agree: MDD 0.320 > 0.30), Δ -0.136 [-0.357, 0.102], MDD 0.320, p_BH = 0.5823 |
| H1c | Umgebungen mit vielen Sportmöglichkeiten haben einen vergleichsweise hohen sozialen Status. | undecided | ρ 0.334 [0.119, 0.534], n = 143 (24 blocks), p_BH = 0.0053: **CONTRADICTED** (moderate); *opposite direction (thesis: undecided); consistent with the sign of the thesis's own planning-area OA correlations (Tabelle 6-14)* | ρ 0.168 [-0.088, 0.406], n = 99 (24 blocks), p_BH = 0.4382: **NOT SIGNIFICANT** (small); *consistent (still unclear)* | **NO DIFFERENCE DETECTED** (too imprecise to say the cities agree: MDD 0.464 > 0.30), Δ 0.165 [-0.135, 0.515], MDD 0.464, p_BH = 0.5823 |
| H2 | Die aktuellen lokalen Angebotsstrukturen haben einen Einfluss auf die zukünftige Veränderung des sozialen Status. | undecided | AUC 0.582 [0.521, 0.643], n = 429 (24 blocks), p_BH = 0.0256: **SUPPORTED** (negligible); *consistent (still unclear)*; flags: `small_units_flip (unadjusted significance change); core2_flip (unadjusted significance change); ewr_2022_interpolated` | AUC 0.509 [0.427, 0.574], n = 297 (24 blocks), p_BH = 0.8264: **NOT SIGNIFICANT** (negligible); *consistent (still unclear)*; flags: `small_units_flip (sign unstable around zero)` | **NO DIFFERENCE DETECTED** (too imprecise to say the cities agree: MDD 0.138 > 0.10), Δ 0.073 [-0.020, 0.174], MDD 0.138, p_BH = 0.5823; flags: `core3m_flip (unadjusted significance change); core2_flip (sign unstable around zero); ewr_2022_interpolated; w2_only; w24_weight_sensitive (unadjusted significance change)` |
| H3a | Die Veränderung des sozialen Status folgt der Veränderung der lokalen Angebotsstruktur, ist diesem also zeitlich nachgelagert. | rejected | ρ 0.036 [-0.092, 0.149], n = 286 (24 blocks), p_BH = 0.6103: **NOT SIGNIFICANT** (negligible); *consistent (rejected)*; flags: `ewr_2022_interpolated; w24_weight_sensitive (sign unstable around zero)` | ρ 0.044 [-0.118, 0.219], n = 198 (24 blocks), p_BH = 0.8264: **NOT SIGNIFICANT** (negligible); *consistent (rejected)*; flags: `small_units_flip (sign unstable around zero); maup_flip (sign unstable around zero)` | **NO DIFFERENCE DETECTED** (too imprecise to say the cities agree: MDD 0.302 > 0.30), Δ -0.007 [-0.230, 0.192], MDD 0.302, p_BH = 0.9355; flags: `small_units_flip (sign unstable around zero); core2_flip (sign unstable around zero); ewr_2022_interpolated; maup_flip (sign unstable around zero)` |
| H3b | Die Veränderung des sozialen Status geht der Veränderung der lokalen Angebotsstruktur voraus. | partly supported | ρ -0.036 [-0.166, 0.082], n = 286 (24 blocks), p_BH = 0.6103: **NOT SIGNIFICANT** (negligible); *not reproduced*; flags: `ewr_2022_interpolated` | ρ -0.067 [-0.234, 0.105], n = 198 (24 blocks), p_BH = 0.7460: **NOT SIGNIFICANT** (negligible); *not reproduced*; flags: `maup_flip (sign unstable around zero)` | **NO DIFFERENCE DETECTED** (too imprecise to say the cities agree: MDD 0.305 > 0.30), Δ 0.031 [-0.184, 0.242], MDD 0.305, p_BH = 0.9355; flags: `small_units_flip (sign unstable around zero); ewr_2022_interpolated; maup_flip (sign unstable around zero)` |
| H3c | Die Veränderung des sozialen Status geschieht zeitgleich mit der Veränderung der lokalen Angebotsstruktur. | undecided | ρ 0.026 [-0.062, 0.132], n = 429 (24 blocks), p_BH = 0.6103: **NOT SIGNIFICANT** (negligible); *consistent (still unclear)*; flags: `ewr_2022_interpolated; maup_flip (sign unstable around zero)` | ρ 0.018 [-0.095, 0.144], n = 297 (24 blocks), p_BH = 0.8264: **NOT SIGNIFICANT** (negligible); *consistent (still unclear)*; flags: `small_units_flip (sign unstable around zero); maup_flip (sign unstable around zero)` | **NO DIFFERENCE DETECTED**, Δ 0.008 [-0.148, 0.156], MDD 0.214, p_BH = 0.9355; flags: `core3m_flip (sign unstable around zero); ewr_2022_interpolated; maup_flip (sign unstable around zero); w24_weight_sensitive (sign unstable around zero)` |

**Statement rule (§6.3):** no city difference is stated; none of the 8 X8 rows gives DIFFERS under core-3H.

New hypotheses (§7; N1 and N2 confirmatory with BH within the pair, N3 exploratory; city differences exploratory and uncorrected):

| # | Hypothesis | Berlin matched | Hamburg matched | City difference (exploratory) |
|---|---|---|---|---|
| N1 | Among neighbourhoods with above-median disadvantage at the pivot, a relative growth of the commercial offering precedes a relative decline in officially measured disadvantage. | NO DATA: could not be tested at this grain (n = 142, 19 of 24 blocks < 20) | ρ 0.016 [-0.198, 0.239], n = 98 (20 blocks), p_BH = 0.9565: **NOT SIGNIFICANT** (negligible); flags: `core2_flip (sign unstable around zero)` | NO DATA |
| N2 | A relative shift in the gastronomy mix toward cafés precedes a relative decline in officially measured disadvantage. | ρ -0.010 [-0.148, 0.127], n = 243 (24 blocks), p_BH = 0.8604: **NOT SIGNIFICANT** (negligible); flags: `ewr_2022_interpolated; w24_weight_sensitive (sign unstable around zero)` | ρ 0.129 [-0.055, 0.307], n = 126 (21 blocks), p_BH = 0.3342: **NOT SIGNIFICANT** (small) | **NO DIFFERENCE DETECTED** (too imprecise to say the cities agree: MDD 0.325 > 0.30), Δ -0.139 [-0.370, 0.088], MDD 0.325, p = 0.2131; flags: `ewr_2022_interpolated` |
| N3 | Relative commercial growth in adjacent neighbourhoods precedes a relative decline in a neighbourhood's officially measured disadvantage, beyond its own commercial growth. | ρ -0.019 [-0.132, 0.104], n = 286 (24 blocks), p_BH = –: **NOT SIGNIFICANT** (negligible); flags: `ewr_2022_interpolated` | ρ -0.052 [-0.212, 0.114], n = 198 (24 blocks), p_BH = –: **NOT SIGNIFICANT** (negligible); flags: `small_units_flip (sign unstable around zero)` | **NO DIFFERENCE DETECTED**, Δ 0.033 [-0.163, 0.238], MDD 0.280, p = 0.7424; flags: `ewr_2022_interpolated` |

- Berlin N-family: BH runs with m = 1 (N1 is NO DATA and not a test, so it does not count toward m; A5, geo readings ruling 1).
- Berlin N1 **could not be tested at this grain**: the units above the median occupy fewer than 20 of the 24 blocks (PR §6.2 / P354 §5.3 floor). It is never read as 'not supported' (A5, domain O3). Its inference-sensitivity rows (G = 16, G = 36, iid, Bezirk) are in §5 under those headings and in the CSV with `cluster_unit` `spatial_block_k16`, `spatial_block_k36`, `iid` and `bezirk`.
- Hamburg N-family: BH runs with m = 2.

**Notes on the primary rows** (verbatim from the CSV `notes` column, binding texts omitted):

- BER H1: MAUP: not comparable (§6.5)
- BER H1a: significant at FDR 5%, not at family-wise 5%
- BER H2: significant at FDR 5%, not at family-wise 5%; small_units_flip: unadjusted significance change (primary p_unadj 0.01301, sign +1, ge5000 p_unadj 0.1051, sign +1, A5.1); core2_flip: unadjusted significance change (primary p_unadj 0.01301, sign +1, core2 p_unadj 0.9175, sign +1, A5.1); MAUP: not comparable (§6.5)
- BER H3a: w24_weight_sensitive: sign unstable around zero (primary p_unadj 0.6103, sign +1, W24 p_unadj 0.9325, sign -1, A5.1)
- BER N1: scope (D7): pools inner-city disadvantaged areas with peripheral large estates, public wording 'among the more disadvantaged half of neighbourhoods', never 'gentrifying areas' (PR §7.1); not reported: < 20 blocks; could not be tested at this grain (fewer than 20 occupied blocks, PR §6.2 / P354 §5.3), never 'not supported' (A5, domain O3)
- BER N2: an ordering test, not a warning, forecasting or investment indicator (D5a), described only as 'a shift in the gastronomy mix toward cafés', never as 'fewer fast-food outlets' (D5b); w24_weight_sensitive: sign unstable around zero (primary p_unadj 0.8604, sign -1, W24 p_unadj 0.7694, sign +1, A5.1)
- BER N3: exploratory (PR §7.3): the spatial lag smooths over the neighbours the block bootstrap keeps together
- HH H1: MAUP: not comparable (§6.5)
- HH H2: small_units_flip: sign unstable around zero (primary p_unadj 0.8264, sign +1, ge5000 p_unadj 0.9535, sign -1, A5.1); MAUP: not comparable (§6.5)
- HH H3a: small_units_flip: sign unstable around zero (primary p_unadj 0.6473, sign +1, ge5000 p_unadj 0.7314, sign -1, A5.1)
- HH H3c: small_units_flip: sign unstable around zero (primary p_unadj 0.7484, sign +1, ge5000 p_unadj 0.5303, sign -1, A5.1)
- HH N1: scope (D7): pools inner-city disadvantaged areas with peripheral large estates, public wording 'among the more disadvantaged half of neighbourhoods', never 'gentrifying areas' (PR §7.1); small_units_flip not evaluated: sensitivity not computable (< 20 blocks); core2_flip: sign unstable around zero (primary p_unadj 0.9565, sign +1, core2 p_unadj 0.6063, sign -1, A5.1)
- HH N2: an ordering test, not a warning, forecasting or investment indicator (D5a), described only as 'a shift in the gastronomy mix toward cafés', never as 'fewer fast-food outlets' (D5b)
- HH N3: exploratory (PR §7.3): the spatial lag smooths over the neighbours the block bootstrap keeps together; small_units_flip: sign unstable around zero (primary p_unadj 0.5043, sign -1, ge5000 p_unadj 0.8534, sign +1, A5.1)
- BER-HH H1: n_BER=143;n_HH=99;clusters_BER=24;clusters_HH=24; small_units_flip: sign unstable around zero (primary p_unadj 0.3882, sign +1, ge5000 p_unadj 0.5793, sign -1, A5.1); core2_flip: sign unstable around zero (primary p_unadj 0.3882, sign +1, core2 p_unadj 0.9715, sign -1, A5.1); MAUP: not comparable (§6.5); too imprecise to say the cities agree (MDD 0.193 > 0.10)
- BER-HH H1a: n_BER=130;n_HH=67;clusters_BER=24;clusters_HH=21; too imprecise to say the cities agree (MDD 0.474 > 0.30)
- BER-HH H1b: n_BER=130;n_HH=67;clusters_BER=24;clusters_HH=21; too imprecise to say the cities agree (MDD 0.320 > 0.30)
- BER-HH H1c: n_BER=143;n_HH=99;clusters_BER=24;clusters_HH=24; too imprecise to say the cities agree (MDD 0.464 > 0.30)
- BER-HH H2: n_BER=429;n_HH=297;clusters_BER=24;clusters_HH=24; core3m_flip: unadjusted significance change (primary p_unadj 0.1151, sign +1, core3m p_unadj 0.006003, sign +1, A5.1); core2_flip: sign unstable around zero (primary p_unadj 0.1151, sign +1, core2 p_unadj 0.8884, sign -1, A5.1); w24_weight_sensitive: unadjusted significance change (primary p_unadj 0.1151, sign +1, W24 p_unadj 0.02401, sign +1, A5.1); MAUP: not comparable (§6.5); w2_only: the W2-only exploratory Δ (2021–2023, uncorrected) is DIFFERS. It coincides with the Rechtskreiswechsel asymmetry (PR §4.4), and in W2 Hamburg shows no transferable discrimination, so that window differs in transferable discrimination only (Amendment 3, D6). The primary X8 row (W1–W3 pooled) is NO DIFFERENCE DETECTED; too imprecise to say the cities agree (MDD 0.138 > 0.10)
- BER-HH H3a: n_BER=286;n_HH=198;clusters_BER=24;clusters_HH=24; small_units_flip: sign unstable around zero (primary p_unadj 0.9355, sign -1, ge5000 p_unadj 0.5003, sign +1, A5.1); core2_flip: sign unstable around zero (primary p_unadj 0.9355, sign -1, core2 p_unadj 0.8794, sign +1, A5.1); too imprecise to say the cities agree (MDD 0.302 > 0.30)
- BER-HH H3b: n_BER=286;n_HH=198;clusters_BER=24;clusters_HH=24; small_units_flip: sign unstable around zero (primary p_unadj 0.8084, sign +1, ge5000 p_unadj 0.6143, sign -1, A5.1); too imprecise to say the cities agree (MDD 0.305 > 0.30)
- BER-HH H3c: n_BER=429;n_HH=297;clusters_BER=24;clusters_HH=24; core3m_flip: sign unstable around zero (primary p_unadj 0.8704, sign +1, core3m p_unadj 0.9705, sign -1, A5.1); w24_weight_sensitive: sign unstable around zero (primary p_unadj 0.8704, sign +1, W24 p_unadj 0.9525, sign -1, A5.1)
- BER-HH N1: scope (D7): pools inner-city disadvantaged areas with peripheral large estates, public wording 'among the more disadvantaged half of neighbourhoods', never 'gentrifying areas' (PR §7.1); n_BER=142;n_HH=98;clusters_BER=19;clusters_HH=20
- BER-HH N2: an ordering test, not a warning, forecasting or investment indicator (D5a), described only as 'a shift in the gastronomy mix toward cafés', never as 'fewer fast-food outlets' (D5b); n_BER=243;n_HH=126;clusters_BER=24;clusters_HH=21; too imprecise to say the cities agree (MDD 0.325 > 0.30)
- BER-HH N3: exploratory (PR §7.3): the spatial lag smooths over the neighbours the block bootstrap keeps together; n_BER=286;n_HH=198;clusters_BER=24;clusters_HH=24

**What FDR means.** Benjamini–Hochberg bounds the expected share of false claims among the rows marked significant in each family (T8 per city, N per city, X8); it does not protect each row. `p_holm` is reported for transparency and does not decide verdicts.

## 3. Validity and consistency checks

### 3.1 K against each city's own index (§3.6)

| Check | Edition / window | ρ | n | Threshold | Result |
|---|---|---|---|---|---|
| BER level | 2021 | 1.000 | 535 | 0.90 | pass |
| BER level | 2023 | 1.000 | 535 | 0.90 | pass |
| BER level | 2025 | 1.000 | 535 | 0.90 | pass |
| BER change | 2021-2023 | 0.995 | 535 | 0.80 | pass |
| BER change | 2023-2025 | 0.989 | 535 | 0.80 | pass |
| HH level | 2019 | 0.968 | 849 | 0.80 | pass |
| HH level | 2021 | 0.968 | 849 | 0.80 | pass |
| HH level | 2023 | 0.962 | 849 | 0.80 | pass |
| HH level | 2025 | 0.964 | 849 | 0.80 | pass |
| HH change (R19) | 2019-2021 | 0.558 | 849 | – | reported |
| HH change (R19) | 2021-2023 | 0.588 | 849 | – | reported |
| HH change (R19) | 2023-2025 | 0.524 | 849 | – | reported |
| HH change (R19pub) | 2019-2021 | 0.539 | 849 | – | reported |
| HH change (R19pub) | 2021-2023 | 0.588 | 849 | – | reported |
| HH change (R19pub) | 2023-2025 | 0.524 | 849 | – | reported |
| BER K vs own classes (matched) | 2021 | 0.882 | 143 | – | reported |
| BER K vs own classes (matched) | 2023 | 0.857 | 143 | – | reported |
| BER K vs own classes (matched) | 2025 | 0.885 | 143 | – | reported |
| HH K vs own classes (matched) | 2019 | 0.901 | 99 | – | reported |
| HH K vs own classes (matched) | 2021 | 0.896 | 99 | – | reported |
| HH K vs own classes (matched) | 2023 | 0.910 | 99 | – | reported |
| HH K vs own classes (matched) | 2025 | 0.906 | 99 | – | reported |
| BER rho(T*, S3) at PLR | 2019 | 0.998 | 535 | – | reported |
| BER rho(T*, S3) at PLR | 2021 | 0.997 | 535 | – | reported |
| BER rho(T*, S3) at PLR | 2023 | 0.997 | 535 | – | reported |
| BER rho(T*, S3) at PLR | 2025 | 0.996 | 535 | – | reported |

Reading (R6): the Berlin level check compares K with the #354 S composite built from overlapping indicators, so ρ ≈ 1 is expected by construction for core-3M; with T\* ≠ S3 the ≥ 0.90 threshold is informative (§3.7 Validity). The informative checks are Hamburg K vs Status-summe and K vs each city's own classes.

Divergence: none of the thresholds failed.

### 3.2 Hamburg z-to-share recovery (§3.3; repeated from data checks §2)

| Edition | Indicator | n | mean z | SD z | share min | share max | outside [−0.5, 100.5] | z / moments precision |
|---|---|---|---|---|---|---|---|---|
| 2019 | S3 | 852 | +0.0000 | 1.0000 | 0.03 | 75.51 | 0 | two_decimals / three_decimals |
| 2019 | S4 | 852 | +0.0010 | 1.0002 | -0.10 | 15.00 | 0 | two_decimals / three_decimals |
| 2019 | S5 | 852 | +0.0000 | 1.0001 | -0.06 | 87.26 | 0 | two_decimals / three_decimals |
| 2021 | S3 | 853 | +0.0000 | 0.9994 | -0.11 | 85.18 | 0 | two_decimals / three_decimals |
| 2021 | S4 | 853 | -0.0000 | 0.9996 | -0.01 | 20.23 | 0 | two_decimals / three_decimals |
| 2021 | S5 | 853 | +0.0001 | 0.9991 | 0.11 | 79.34 | 0 | two_decimals / three_decimals |
| 2023 | S3 | 856 | +0.0001 | 0.9994 | 0.14 | 84.73 | 0 | two_decimals / three_decimals |
| 2023 | S4 | 856 | +0.0001 | 0.9995 | -0.06 | 35.45 | 0 | two_decimals / three_decimals |
| 2023 | S5 | 856 | -0.0001 | 0.9993 | 0.00 | 93.90 | 0 | two_decimals / three_decimals |
| 2025 | S3 | 857 | -0.0001 | 0.9995 | -0.10 | 88.62 | 0 | two_decimals / three_decimals |
| 2025 | S4 | 857 | -0.0000 | 0.9994 | -0.03 | 28.95 | 0 | two_decimals / three_decimals |
| 2025 | S5 | 857 | +0.0002 | 0.9994 | 0.02 | 96.75 | 0 | two_decimals / three_decimals |

Hamburg S4 SD rounding (A4.3): the S4 SD is rounded to 3 decimals in the matched editions, a ±1.5–2.1 % scale uncertainty on S4 pp changes; ranks, AUC and Spearman are invariant. Any U change in pp carries "±2 % scale (annex SD rounding)".

### 3.3 Berlin 2019 backcast (§4.2)

| Comparison | Grain | ρ | n | Expected | Result |
|---|---|---|---|---|---|
| S1 | BZR | 0.992 | 143 | ≥ 0.90 | pass |
| S3 | BZR | 0.994 | 143 | ≥ 0.90 | pass |
| S4 | BZR | 0.989 | 143 | ≥ 0.90 | pass |
| S1_2023 - S1_2021 vs D1_2023 | PLR | 1.000 | 535 | ≥ 0.95 | pass |
| S3_2023 - S3_2021 vs D3_2023 | PLR | 1.000 | 535 | ≥ 0.95 | pass |
| S4_2023 - S4_2021 vs D4_2023 | PLR | 1.000 | 535 | ≥ 0.95 | pass |
| S1_2025 - S1_2023 vs D1_2025 | PLR | 1.000 | 535 | ≥ 0.95 | pass |
| S3_2025 - S3_2023 vs D3_2025 | PLR | 1.000 | 535 | ≥ 0.95 | pass |
| S4_2025 - S4_2023 vs D4_2025 | PLR | 1.000 | 535 | ≥ 0.95 | pass |

The BZR rows compare the backcast (anteil_2021 − dynamik_2021 on LOR 2021) with MSS 2019 crosswalked through `int_berlin_lor_crosswalk_dominant_pop_2021`, both aggregated with 31.12.2018 populations. The PLR rows compare anteil_E − anteil_(E−2) with the published dynamik_E.

Pre-registered descriptive ρ(T\*, S3) at PLR (§3.7 Validity): 2019: 0.998, 2021: 0.997, 2023: 0.997, 2025: 0.996.

## 4. Grain and minimum base

| City | Level | n | min | Q1 | median | Q3 | max | total |
|---|---|---|---|---|---|---|---|---|
| BER | PLR area (km², EPSG:25832) | 535 | 0.13 | 0.52 | 0.81 | 1.68 | 23.76 | 883.80 |
| BER | Bezirksregion area (km², EPSG:25832) | 143 | 0.71 | 2.35 | 4.10 | 7.08 | 43.41 | 892.36 |
| BER | PLR population 31.12.2024 | 535 | 503 | 4894 | 7237 | 9462 | 16901 | 3895504 |
| BER | Bezirksregion population 31.12.2024 | 143 | 4487 | 18247 | 26387 | 34388 | 64657 | 3895504 |
| BER | units < 5,000 residents / single-child units | 2 / 8 | | | | | | |
| HH | Gebiet area (km², EPSG:25832) | 849 | 0.04 | 0.19 | 0.35 | 0.63 | 15.60 | 610.69 |
| HH | Stadtteil area (km², EPSG:25832) | 99 | 0.55 | 2.72 | 5.89 | 9.01 | 35.36 | 721.08 |
| HH | Gebiet population 31.12.2024 | 849 | 311 | 1664 | 2209 | 2912 | 6685 | 1956529 |
| HH | Stadtteil population 31.12.2024 | 99 | 497 | 6486 | 15643 | 29304 | 95114 | 1956529 |
| HH | units < 5,000 residents / single-child units | 22 / 15 | | | | | | |

Share of units whose domain base is at least 10 POIs (§5; A1.1 needs ≥ 20%):

| City / grain / snapshot | Gastronomy | Retail | Services | Entertainment | Sports and Recreation |
|---|---|---|---|---|---|
| BER/fine/2025 | 0.49 | 0.56 | 0.25 | 0.18 | 0.26 |
| BER/matched/2019 | 0.86 | 0.90 | 0.57 | 0.42 | 0.59 |
| BER/matched/2021 | 0.87 | 0.90 | 0.59 | 0.45 | 0.62 |
| BER/matched/2023 | 0.90 | 0.92 | 0.64 | 0.47 | 0.74 |
| BER/matched/2025 | 0.91 | 0.92 | 0.64 | 0.47 | 0.83 |
| HH/fine/2025 | 0.12 | 0.15 | 0.04 | 0.01 | 0.01 |
| HH/matched/2019 | 0.62 | 0.69 | 0.35 | 0.23 | 0.32 |
| HH/matched/2021 | 0.67 | 0.69 | 0.40 | 0.23 | 0.38 |
| HH/matched/2023 | 0.67 | 0.69 | 0.45 | 0.26 | 0.38 |
| HH/matched/2025 | 0.68 | 0.72 | 0.53 | 0.28 | 0.42 |

Common feature lists, matched grain (written to the metadata before any fit): H1 44 categories, H2 42 categories; domains H1 13, H2 13.

Common feature lists, fine grain (written to the metadata before any fit): H1 12 categories, H2 9 categories; domains H1 13, H2 13.

## 5. Sensitivities

All rows below are outside every confirmatory family (uncorrected; P354 §5.4). They cannot change a primary verdict; they set the flags shown in §2.

### Secondary, exploratory and diagnostic rows of the primary run

| City | Hyp | Role | Operationalisation | Estimate [95% CI] | n | Verdict | Flags |
|---|---|---|---|---|---|---|---|
| BER | N3 | exploratory | partial Spearman(Wg(c)_P, dK_F | g(c)_P, dK_P, K_pivot); W = row-standardised queen contiguity of the match... | -0.019 [-0.132, 0.104] | 286 | NOT SIGNIFICANT | ewr_2022_interpolated |
| HH | N3 | exploratory | partial Spearman(Wg(c)_P, dK_F | g(c)_P, dK_P, K_pivot); W = row-standardised queen contiguity of the match... | -0.052 [-0.212, 0.114] | 198 | NOT SIGNIFICANT | small_units_flip (sign unstable around zero) |
| BER | H1 | secondary | domain-level OA 2025 (common domains) => K_2025 > 0 | 0.759 [0.654, 0.855] | 143 | SUPPORTED |  |
| BER | H1 | secondary | commercial-only category OA (4 commercial domains, common list) => K_2025 > 0 | 0.800 [0.716, 0.873] | 143 | SUPPORTED |  |
| BER | H1 | sensitivity | category OA + one base indicator per domain (A1.1 (i)) | 0.778 [0.689, 0.855] | 143 | SUPPORTED |  |
| BER | H1 | sensitivity | category OA, complete-case: base passed in all four commercial domains (A1.1 (ii)) | – [–, –] | 64 | NO DATA |  |
| BER | H1a | sensitivity | Spearman(Gastronomy|Cafe POIs per 1,000 residents (31.12.2024, all children), K_2025), full frame, no base ... | -0.253 [-0.466, -0.033] | 143 | SUPPORTED |  |
| BER | H1b | sensitivity | Spearman(Gastronomy|Fast Food POIs per 1,000 residents (31.12.2024, all children), K_2025), full frame, no ... | 0.122 [-0.069, 0.320] | 143 | NOT SIGNIFICANT |  |
| BER | H1c | sensitivity | Spearman(Sports and Recreation POIs per 1,000 residents (31.12.2024, all children), K_2025), full frame, no... | 0.168 [-0.037, 0.375] | 143 | NOT SIGNIFICANT |  |
| BER | H1c | sensitivity | Spearman(Sport category without table tennis, K_2025); table tennis removed from numerator and parent (D3b) | – [–, –] | 64 | NO DATA |  |
| BER | H1b | sensitivity | Fast Food without döner/kebab-type outlets (robustness, R3) | 0.484 [0.306, 0.631] | 125 | SUPPORTED |  |
| BER | H2 | secondary | domain-level OA at window start (common domains) => dK_W > 0 | 0.514 [0.439, 0.590] | 429 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H2 | sensitivity | category OA + one base indicator per domain (A1.1 (i)) | 0.595 [0.538, 0.655] | 429 | SUPPORTED | ewr_2022_interpolated |
| BER | H2 | sensitivity | category OA, complete-case in the four commercial domains (A1.1 (ii)) | – [–, –] | 182 | NO DATA | ewr_2022_interpolated |
| BER | H2 | secondary | H2 incremental: delta AUC of (K at window start + category OA) over K at window start alone | -0.040 [-0.083, 0.009] | 429 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H2 | exploratory | directional continuity: Spearman(OA basket of the 4 commercial domains at window start, dK_W) | -0.105 [-0.249, 0.011] | 429 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H2 | sensitivity | H2 window 2019-2021 only | 0.423 [0.313, 0.519] | 143 | NOT SIGNIFICANT |  |
| BER | H2 | sensitivity | H2 window 2021-2023 only | 0.743 [0.666, 0.831] | 143 | SUPPORTED | ewr_2022_interpolated |
| BER | H2 | sensitivity | H2 window 2023-2025 only | 0.536 [0.443, 0.627] | 143 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3a | sensitivity | H3a with the alternative level control (window_start) | 0.040 [-0.083, 0.147] | 286 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3a | sensitivity | H3a at pivot 2021 only | 0.029 [-0.157, 0.210] | 143 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3a | sensitivity | H3a at pivot 2023 only | 0.019 [-0.190, 0.206] | 143 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3a | sensitivity | pivot difference: rho(pivot 2023) - rho(pivot 2021) (P354 §3.4) | -0.010 [-0.321, 0.271] | 286 | – | ewr_2022_interpolated |
| BER | H3a | secondary | H3a with total-share growth of all POIs (continuity with E1/E5) | -0.142 [-0.268, -0.015] | 286 | SUPPORTED | ewr_2022_interpolated |
| BER | H3a | secondary | H3a with OA-basket change (mean OA of the 4 commercial domains) | 0.087 [-0.039, 0.192] | 286 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3a | exploratory | H3a with café-growth cross-lag, g(café C5 share) (P354 R4) | -0.051 [-0.169, 0.067] | 271 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3b | sensitivity | H3b with the alternative level control (pivot) | -0.043 [-0.176, 0.082] | 286 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3b | sensitivity | H3b at pivot 2021 only | -0.058 [-0.302, 0.213] | 143 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3b | sensitivity | H3b at pivot 2023 only | -0.036 [-0.259, 0.176] | 143 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3b | sensitivity | pivot difference: rho(pivot 2023) - rho(pivot 2021) (P354 §3.4) | 0.022 [-0.379, 0.365] | 286 | – | ewr_2022_interpolated |
| BER | H3b | secondary | H3b with total-share growth of all POIs (continuity with E1/E5) | -0.109 [-0.211, 0.014] | 286 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3b | secondary | H3b with OA-basket change (mean OA of the 4 commercial domains) | 0.051 [-0.111, 0.173] | 286 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3b | exploratory | H3b with café-growth cross-lag, g(café C5 share) (P354 R4) | 0.007 [-0.093, 0.124] | 271 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3c | secondary | H3c with total-share growth | 0.043 [-0.072, 0.154] | 429 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3c | secondary | H3c with OA-basket change | -0.028 [-0.146, 0.094] | 429 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3c | sensitivity | H3c window 2019-2021 only | 0.060 [-0.078, 0.181] | 143 | NOT SIGNIFICANT |  |
| BER | H3c | sensitivity | H3c window 2021-2023 only | 0.002 [-0.163, 0.194] | 143 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3c | sensitivity | H3c window 2023-2025 only | 0.030 [-0.178, 0.231] | 143 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | N1 | exploratory | stratum difference rho(K_pivot above median) - rho(below), H3a form | 0.264 [0.003, 0.503] | 286 | – | ewr_2022_interpolated |
| BER | N1 | exploratory | N1 within the inner half of the city (population-weighted median distance to Alexanderplatz, R2) | – [–, –] | 70 | NO DATA | ewr_2022_interpolated |
| BER | N1 | exploratory | N1 within the outer half of the city (population-weighted median distance to Alexanderplatz, R2) | – [–, –] | 72 | NO DATA | ewr_2022_interpolated |
| BER | N2 | secondary | N2 component: partial Spearman(g(café share within Gastronomy)_P, dK_F | dK_P, K_pivot) (D5b) | 0.050 [-0.102, 0.203] | 237 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | N2 | secondary | N2 component: partial Spearman(g(fast-food share within Gastronomy)_P, dK_F | dK_P, K_pivot) (D5b) | 0.025 [-0.127, 0.173] | 243 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | N2 | sensitivity | N2 at pivot 2021 only (P = W1; the pandemic closed sit-down cafés while takeaway stayed permitted, D5c) | -0.011 [-0.205, 0.178] | 120 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | N2 | sensitivity | N2 without döner/kebab types (354 R4, conditional on the taxonomy) | – [–, –] | 0 | NO DATA | ewr_2022_interpolated |
| BER | H3a | sensitivity | H3a primary without the 15 units in the top decile of OSM total-POI growth 2019-2025 | 0.027 [-0.128, 0.150] | 256 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3b | sensitivity | H3b primary without the 15 units in the top decile of OSM total-POI growth 2019-2025 | -0.034 [-0.163, 0.085] | 256 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3c | sensitivity | H3c primary without the 15 units in the top decile of OSM total-POI growth 2019-2025 | 0.026 [-0.081, 0.147] | 384 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3a | sensitivity | H3a primary without the 15 units in the top decile of population growth 31.12.2018-31.12.2024 | 0.055 [-0.081, 0.177] | 256 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3b | sensitivity | H3b primary without the 15 units in the top decile of population growth 31.12.2018-31.12.2024 | -0.043 [-0.175, 0.092] | 256 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3c | sensitivity | H3c primary without the 15 units in the top decile of population growth 31.12.2018-31.12.2024 | 0.047 [-0.054, 0.160] | 384 | NOT SIGNIFICANT | ewr_2022_interpolated |
| HH | H1 | secondary | domain-level OA 2025 (common domains) => K_2025 > 0 | 0.531 [0.447, 0.613] | 99 | NOT SIGNIFICANT |  |
| HH | H1 | secondary | commercial-only category OA (4 commercial domains, common list) => K_2025 > 0 | 0.709 [0.613, 0.782] | 99 | SUPPORTED |  |
| HH | H1 | sensitivity | category OA + one base indicator per domain (A1.1 (i)) | 0.750 [0.639, 0.847] | 99 | SUPPORTED |  |
| HH | H1 | sensitivity | category OA, complete-case: base passed in all four commercial domains (A1.1 (ii)) | – [–, –] | 27 | NO DATA |  |
| HH | H1a | sensitivity | Spearman(Gastronomy|Cafe POIs per 1,000 residents (31.12.2024, all children), K_2025), full frame, no base ... | -0.146 [-0.342, 0.063] | 99 | NOT SIGNIFICANT |  |
| HH | H1b | sensitivity | Spearman(Gastronomy|Fast Food POIs per 1,000 residents (31.12.2024, all children), K_2025), full frame, no ... | 0.208 [0.014, 0.377] | 99 | SUPPORTED |  |
| HH | H1c | sensitivity | Spearman(Sports and Recreation POIs per 1,000 residents (31.12.2024, all children), K_2025), full frame, no... | 0.117 [-0.113, 0.326] | 99 | NOT SIGNIFICANT |  |
| HH | H1c | sensitivity | Spearman(Sport category without table tennis, K_2025); table tennis removed from numerator and parent (D3b) | – [–, –] | 34 | NO DATA |  |
| HH | H1b | sensitivity | Fast Food without döner/kebab-type outlets (robustness, R3) | 0.593 [0.405, 0.725] | 66 | SUPPORTED |  |
| HH | H2 | secondary | domain-level OA at window start (common domains) => dK_W > 0 | 0.480 [0.427, 0.542] | 297 | NOT SIGNIFICANT |  |
| HH | H2 | sensitivity | category OA + one base indicator per domain (A1.1 (i)) | 0.529 [0.455, 0.588] | 297 | NOT SIGNIFICANT |  |
| HH | H2 | sensitivity | category OA, complete-case in the four commercial domains (A1.1 (ii)) | – [–, –] | 65 | NO DATA |  |
| HH | H2 | secondary | H2 incremental: delta AUC of (K at window start + category OA) over K at window start alone | -0.049 [-0.154, 0.030] | 297 | NOT SIGNIFICANT |  |
| HH | H2 | exploratory | directional continuity: Spearman(OA basket of the 4 commercial domains at window start, dK_W) | -0.079 [-0.176, 0.017] | 297 | NOT SIGNIFICANT |  |
| HH | H2 | sensitivity | H2 window 2019-2021 only | 0.552 [0.461, 0.636] | 99 | NOT SIGNIFICANT |  |
| HH | H2 | sensitivity | H2 window 2021-2023 only | 0.471 [0.326, 0.615] | 99 | NOT SIGNIFICANT |  |
| HH | H2 | sensitivity | H2 window 2023-2025 only | 0.520 [0.411, 0.626] | 99 | NOT SIGNIFICANT |  |
| HH | H3a | sensitivity | H3a with the alternative level control (window_start) | 0.046 [-0.116, 0.220] | 198 | NOT SIGNIFICANT |  |
| HH | H3a | sensitivity | H3a at pivot 2021 only | 0.015 [-0.204, 0.271] | 99 | NOT SIGNIFICANT |  |
| HH | H3a | sensitivity | H3a at pivot 2023 only | 0.049 [-0.123, 0.220] | 99 | NOT SIGNIFICANT |  |
| HH | H3a | sensitivity | pivot difference: rho(pivot 2023) - rho(pivot 2021) (P354 §3.4) | 0.034 [-0.236, 0.277] | 198 | – |  |
| HH | H3a | secondary | H3a with total-share growth of all POIs (continuity with E1/E5) | -0.082 [-0.215, 0.070] | 198 | NOT SIGNIFICANT |  |
| HH | H3a | secondary | H3a with OA-basket change (mean OA of the 4 commercial domains) | 0.058 [-0.039, 0.150] | 198 | NOT SIGNIFICANT |  |
| HH | H3a | exploratory | H3a with café-growth cross-lag, g(café C5 share) (P354 R4) | 0.020 [-0.136, 0.177] | 165 | NOT SIGNIFICANT |  |
| HH | H3b | sensitivity | H3b with the alternative level control (pivot) | -0.050 [-0.221, 0.124] | 198 | NOT SIGNIFICANT |  |
| HH | H3b | sensitivity | H3b at pivot 2021 only | 0.012 [-0.183, 0.215] | 99 | NOT SIGNIFICANT |  |
| HH | H3b | sensitivity | H3b at pivot 2023 only | -0.238 [-0.469, -0.001] | 99 | SUPPORTED † |  |
| HH | H3b | sensitivity | pivot difference: rho(pivot 2023) - rho(pivot 2021) (P354 §3.4) | -0.250 [-0.546, 0.016] | 198 | – |  |
| HH | H3b | secondary | H3b with total-share growth of all POIs (continuity with E1/E5) | -0.070 [-0.223, 0.091] | 198 | NOT SIGNIFICANT |  |
| HH | H3b | secondary | H3b with OA-basket change (mean OA of the 4 commercial domains) | -0.018 [-0.189, 0.167] | 198 | NOT SIGNIFICANT |  |
| HH | H3b | exploratory | H3b with café-growth cross-lag, g(café C5 share) (P354 R4) | -0.060 [-0.195, 0.077] | 164 | NOT SIGNIFICANT |  |
| HH | H3c | secondary | H3c with total-share growth | -0.094 [-0.198, 0.015] | 297 | NOT SIGNIFICANT |  |
| HH | H3c | secondary | H3c with OA-basket change | 0.082 [-0.000, 0.162] | 297 | NOT SIGNIFICANT † |  |
| HH | H3c | sensitivity | H3c window 2019-2021 only | 0.155 [-0.097, 0.416] | 99 | NOT SIGNIFICANT |  |
| HH | H3c | sensitivity | H3c window 2021-2023 only | -0.089 [-0.238, 0.057] | 99 | NOT SIGNIFICANT |  |
| HH | H3c | sensitivity | H3c window 2023-2025 only | 0.054 [-0.190, 0.294] | 99 | NOT SIGNIFICANT |  |
| HH | N1 | exploratory | stratum difference rho(K_pivot above median) - rho(below), H3a form | -0.079 [-0.356, 0.147] | 198 | – |  |
| HH | N1 | exploratory | N1 within the inner half of the city (population-weighted median distance to Rathausmarkt, R2) | – [–, –] | 42 | NO DATA |  |
| HH | N1 | exploratory | N1 within the outer half of the city (population-weighted median distance to Rathausmarkt, R2) | – [–, –] | 56 | NO DATA |  |
| HH | N2 | secondary | N2 component: partial Spearman(g(café share within Gastronomy)_P, dK_F | dK_P, K_pivot) (D5b) | 0.109 [-0.042, 0.283] | 126 | NOT SIGNIFICANT |  |
| HH | N2 | secondary | N2 component: partial Spearman(g(fast-food share within Gastronomy)_P, dK_F | dK_P, K_pivot) (D5b) | -0.085 [-0.230, 0.086] | 121 | NOT SIGNIFICANT |  |
| HH | N2 | sensitivity | N2 at pivot 2021 only (P = W1; the pandemic closed sit-down cafés while takeaway stayed permitted, D5c) | 0.186 [-0.085, 0.489] | 61 | NOT SIGNIFICANT |  |
| HH | N2 | sensitivity | N2 without döner/kebab types (354 R4, conditional on the taxonomy) | – [–, –] | 0 | NO DATA |  |
| HH | H3a | sensitivity | H3a primary without the 10 units in the top decile of OSM total-POI growth 2019-2025 | 0.065 [-0.107, 0.252] | 178 | NOT SIGNIFICANT |  |
| HH | H3b | sensitivity | H3b primary without the 10 units in the top decile of OSM total-POI growth 2019-2025 | -0.031 [-0.191, 0.129] | 178 | NOT SIGNIFICANT |  |
| HH | H3c | sensitivity | H3c primary without the 10 units in the top decile of OSM total-POI growth 2019-2025 | 0.002 [-0.125, 0.130] | 267 | NOT SIGNIFICANT |  |
| HH | H3a | sensitivity | H3a primary without the 10 units in the top decile of population growth 31.12.2018-31.12.2024 | 0.049 [-0.133, 0.238] | 178 | NOT SIGNIFICANT |  |
| HH | H3b | sensitivity | H3b primary without the 10 units in the top decile of population growth 31.12.2018-31.12.2024 | -0.061 [-0.245, 0.123] | 178 | NOT SIGNIFICANT |  |
| HH | H3c | sensitivity | H3c primary without the 10 units in the top decile of population growth 31.12.2018-31.12.2024 | 0.006 [-0.111, 0.138] | 267 | NOT SIGNIFICANT |  |
| BER-HH | N1 | exploratory | Delta = theta_BER - theta_HH (partial_spearman; H3a restricted to units with K_pivot above the city's media... | – [–, –] | 240 | NO DATA | ewr_2022_interpolated |
| BER-HH | N2 | exploratory | Delta = theta_BER - theta_HH (partial_spearman; partial Spearman(Delta r_P, dK_F | dK_P, K_pivot), r = ln((... | -0.139 [-0.370, 0.088] | 369 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |
| BER-HH | N3 | exploratory | Delta = theta_BER - theta_HH (partial_spearman; partial Spearman(Wg(c)_P, dK_F | g(c)_P, dK_P, K_pivot); W ... | 0.033 [-0.163, 0.238] | 484 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |
| BER-HH | H2 | exploratory | Delta = theta_BER - theta_HH (oof_auc_logit; H2 window 2019-2021 only); independent block bootstraps, BER s... | -0.129 [-0.270, 0.002] | 242 | NO DIFFERENCE DETECTED | amendment3_below_chance |
| BER-HH | H2 | exploratory | Delta = theta_BER - theta_HH (oof_auc_logit; H2 window 2021-2023 only); independent block bootstraps, BER s... | 0.272 [0.109, 0.441] | 242 | DIFFERS | ewr_2022_interpolated; amendment3_below_chance |
| BER-HH | H2 | exploratory | Delta = theta_BER - theta_HH (oof_auc_logit; H2 window 2023-2025 only); independent block bootstraps, BER s... | 0.016 [-0.121, 0.159] | 242 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |
| BER-HH | H3c | exploratory | Delta = theta_BER - theta_HH (spearman; H3c window 2019-2021 only); independent block bootstraps, BER seed ... | -0.095 [-0.373, 0.179] | 242 | NO DIFFERENCE DETECTED |  |
| BER-HH | H3c | exploratory | Delta = theta_BER - theta_HH (spearman; H3c window 2021-2023 only); independent block bootstraps, BER seed ... | 0.091 [-0.130, 0.346] | 242 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |
| BER-HH | H3c | exploratory | Delta = theta_BER - theta_HH (spearman; H3c window 2023-2025 only); independent block bootstraps, BER seed ... | -0.025 [-0.351, 0.288] | 242 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |

† Verdict changed under the #374 data correction at a CI bound within about 0.001 of zero; an uncorrected non-primary row, not a finding (§7.8).

### core-3M: Berlin T = S3 (non-unemployed recipients); construct gap 5 applies (§3.2)

| City | Hyp | Role | Operationalisation | Estimate [95% CI] | n | Verdict | Flags |
|---|---|---|---|---|---|---|---|
| BER | H1 | sensitivity | category OA 2025 (44 common fixed features, flagged cells imputed in-fold) => K_2025 > 0; GroupKFold by spa... | 0.784 [0.692, 0.861] | 143 | SUPPORTED |  |
| BER | H1a | sensitivity | Spearman(OA category Cafe 2025, K_2025), min-base flag dropped | -0.253 [-0.451, -0.059] | 130 | SUPPORTED |  |
| BER | H1b | sensitivity | Spearman(OA category Fast Food 2025, K_2025), min-base flag dropped | 0.546 [0.385, 0.686] | 130 | SUPPORTED |  |
| BER | H1c | sensitivity | Spearman(OA domain Sports and Recreation 2025, K_2025), min-base flag dropped | 0.334 [0.118, 0.533] | 143 | CONTRADICTED |  |
| BER | H2 | sensitivity | category OA at window start (42 common fixed features) => dK_W > 0, W1-W3 pooled; GroupKFold by spatial block | 0.641 [0.574, 0.709] | 429 | SUPPORTED | ewr_2022_interpolated |
| BER | H3a | sensitivity | partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), pivots 2021 and 2023 pooled | 0.033 [-0.096, 0.145] | 286 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3b | sensitivity | partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(P)), pivots 2021 and 2023 pooled | -0.038 [-0.159, 0.080] | 286 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3c | sensitivity | Spearman(g(c)_W, dK_W), same window, W1-W3 pooled | 0.016 [-0.086, 0.131] | 429 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | N1 | sensitivity | H3a restricted to units with K_pivot above the city's median at the pivot (partial Spearman(g(c)_P, dK_F | ... | – [–, –] | 142 | NO DATA | ewr_2022_interpolated |
| BER | N2 | sensitivity | partial Spearman(Delta r_P, dK_F | dK_P, K_pivot), r = ln((Cafe + 0.5) / (Fast Food + 0.5)); units passing ... | -0.002 [-0.151, 0.137] | 243 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | N3 | sensitivity | partial Spearman(Wg(c)_P, dK_F | g(c)_P, dK_P, K_pivot); W = row-standardised queen contiguity of the match... | -0.024 [-0.135, 0.093] | 286 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER-HH | H1 | sensitivity | Delta = theta_BER - theta_HH (oof_auc_logit; category OA 2025 (44 common fixed features, flagged cells impu... | 0.054 [-0.076, 0.190] | 242 | NO DIFFERENCE DETECTED |  |
| BER-HH | H1a | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(OA category Cafe 2025, K_2025), min-base flag dropped); in... | 0.234 [-0.113, 0.524] | 197 | NO DIFFERENCE DETECTED |  |
| BER-HH | H1b | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(OA category Fast Food 2025, K_2025), min-base flag dropped... | -0.136 [-0.359, 0.103] | 197 | NO DIFFERENCE DETECTED |  |
| BER-HH | H1c | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(OA domain Sports and Recreation 2025, K_2025), min-base fl... | 0.166 [-0.135, 0.514] | 242 | NO DIFFERENCE DETECTED |  |
| BER-HH | H2 | sensitivity | Delta = theta_BER - theta_HH (oof_auc_logit; category OA at window start (42 common fixed features) => dK_W... | 0.132 [0.034, 0.237] | 726 | DIFFERS | ewr_2022_interpolated |
| BER-HH | H3a | sensitivity | Delta = theta_BER - theta_HH (partial_spearman; partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), pivots 2021... | -0.011 [-0.233, 0.189] | 484 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |
| BER-HH | H3b | sensitivity | Delta = theta_BER - theta_HH (partial_spearman; partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(P)), pivots... | 0.030 [-0.178, 0.239] | 484 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |
| BER-HH | H3c | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(g(c)_W, dK_W), same window, W1-W3 pooled); independent blo... | -0.003 [-0.160, 0.154] | 726 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |

### core-2: U + C, without the transfer indicator (§3.2; the T-free construct, D8)

| City | Hyp | Role | Operationalisation | Estimate [95% CI] | n | Verdict | Flags |
|---|---|---|---|---|---|---|---|
| BER | H1 | sensitivity | category OA 2025 (44 common fixed features, flagged cells imputed in-fold) => K_2025 > 0; GroupKFold by spa... | 0.731 [0.616, 0.827] | 143 | SUPPORTED |  |
| BER | H1a | sensitivity | Spearman(OA category Cafe 2025, K_2025), min-base flag dropped | -0.273 [-0.466, -0.083] | 130 | SUPPORTED |  |
| BER | H1b | sensitivity | Spearman(OA category Fast Food 2025, K_2025), min-base flag dropped | 0.568 [0.412, 0.700] | 130 | SUPPORTED |  |
| BER | H1c | sensitivity | Spearman(OA domain Sports and Recreation 2025, K_2025), min-base flag dropped | 0.340 [0.127, 0.536] | 143 | CONTRADICTED |  |
| BER | H2 | sensitivity | category OA at window start (42 common fixed features) => dK_W > 0, W1-W3 pooled; GroupKFold by spatial block | 0.504 [0.450, 0.565] | 429 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3a | sensitivity | partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), pivots 2021 and 2023 pooled | 0.039 [-0.101, 0.158] | 286 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3b | sensitivity | partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(P)), pivots 2021 and 2023 pooled | -0.032 [-0.161, 0.086] | 286 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3c | sensitivity | Spearman(g(c)_W, dK_W), same window, W1-W3 pooled | 0.039 [-0.047, 0.143] | 429 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | N1 | sensitivity | H3a restricted to units with K_pivot above the city's median at the pivot (partial Spearman(g(c)_P, dK_F | ... | – [–, –] | 142 | NO DATA | ewr_2022_interpolated |
| BER | N2 | sensitivity | partial Spearman(Delta r_P, dK_F | dK_P, K_pivot), r = ln((Cafe + 0.5) / (Fast Food + 0.5)); units passing ... | -0.011 [-0.144, 0.120] | 243 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | N3 | sensitivity | partial Spearman(Wg(c)_P, dK_F | g(c)_P, dK_P, K_pivot); W = row-standardised queen contiguity of the match... | -0.008 [-0.150, 0.132] | 286 | NOT SIGNIFICANT | ewr_2022_interpolated |
| HH | H1 | sensitivity | category OA 2025 (44 common fixed features, flagged cells imputed in-fold) => K_2025 > 0; GroupKFold by spa... | 0.732 [0.615, 0.827] | 99 | SUPPORTED |  |
| HH | H1a | sensitivity | Spearman(OA category Cafe 2025, K_2025), min-base flag dropped | -0.476 [-0.694, -0.180] | 67 | SUPPORTED |  |
| HH | H1b | sensitivity | Spearman(OA category Fast Food 2025, K_2025), min-base flag dropped | 0.672 [0.483, 0.801] | 67 | SUPPORTED |  |
| HH | H1c | sensitivity | Spearman(OA domain Sports and Recreation 2025, K_2025), min-base flag dropped | 0.168 [-0.084, 0.406] | 99 | NOT SIGNIFICANT |  |
| HH | H2 | sensitivity | category OA at window start (42 common fixed features) => dK_W > 0, W1-W3 pooled; GroupKFold by spatial block | 0.510 [0.449, 0.564] | 297 | NOT SIGNIFICANT |  |
| HH | H3a | sensitivity | partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), pivots 2021 and 2023 pooled | 0.022 [-0.146, 0.199] | 198 | NOT SIGNIFICANT |  |
| HH | H3b | sensitivity | partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(P)), pivots 2021 and 2023 pooled | -0.047 [-0.217, 0.136] | 198 | NOT SIGNIFICANT |  |
| HH | H3c | sensitivity | Spearman(g(c)_W, dK_W), same window, W1-W3 pooled | 0.019 [-0.076, 0.126] | 297 | NOT SIGNIFICANT |  |
| HH | N1 | sensitivity | H3a restricted to units with K_pivot above the city's median at the pivot (partial Spearman(g(c)_P, dK_F | ... | -0.055 [-0.292, 0.159] | 98 | NOT SIGNIFICANT |  |
| HH | N2 | sensitivity | partial Spearman(Delta r_P, dK_F | dK_P, K_pivot), r = ln((Cafe + 0.5) / (Fast Food + 0.5)); units passing ... | 0.148 [-0.029, 0.344] | 126 | NOT SIGNIFICANT |  |
| HH | N3 | sensitivity | partial Spearman(Wg(c)_P, dK_F | g(c)_P, dK_P, K_pivot); W = row-standardised queen contiguity of the match... | -0.067 [-0.244, 0.110] | 198 | NOT SIGNIFICANT |  |
| BER-HH | H1 | sensitivity | Delta = theta_BER - theta_HH (oof_auc_logit; category OA 2025 (44 common fixed features, flagged cells impu... | -0.001 [-0.150, 0.150] | 242 | NO DIFFERENCE DETECTED |  |
| BER-HH | H1a | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(OA category Cafe 2025, K_2025), min-base flag dropped); in... | 0.203 [-0.142, 0.493] | 197 | NO DIFFERENCE DETECTED |  |
| BER-HH | H1b | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(OA category Fast Food 2025, K_2025), min-base flag dropped... | -0.104 [-0.322, 0.134] | 197 | NO DIFFERENCE DETECTED |  |
| BER-HH | H1c | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(OA domain Sports and Recreation 2025, K_2025), min-base fl... | 0.172 [-0.133, 0.512] | 242 | NO DIFFERENCE DETECTED |  |
| BER-HH | H2 | sensitivity | Delta = theta_BER - theta_HH (oof_auc_logit; category OA at window start (42 common fixed features) => dK_W... | -0.006 [-0.083, 0.079] | 726 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |
| BER-HH | H3a | sensitivity | Delta = theta_BER - theta_HH (partial_spearman; partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), pivots 2021... | 0.017 [-0.206, 0.221] | 484 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |
| BER-HH | H3b | sensitivity | Delta = theta_BER - theta_HH (partial_spearman; partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(P)), pivots... | 0.015 [-0.205, 0.224] | 484 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |
| BER-HH | H3c | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(g(c)_W, dK_W), same window, W1-W3 pooled); independent blo... | 0.019 [-0.117, 0.157] | 726 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |

### size overlap: units with at least 5,000 residents in both cities (§2.2; A4.1)

| City | Hyp | Role | Operationalisation | Estimate [95% CI] | n | Verdict | Flags |
|---|---|---|---|---|---|---|---|
| BER | H1 | sensitivity | category OA 2025 (44 common fixed features, flagged cells imputed in-fold) => K_2025 > 0; GroupKFold by spa... | 0.721 [0.631, 0.802] | 141 | SUPPORTED |  |
| BER | H1a | sensitivity | Spearman(OA category Cafe 2025, K_2025), min-base flag dropped | -0.254 [-0.456, -0.055] | 129 | SUPPORTED |  |
| BER | H1b | sensitivity | Spearman(OA category Fast Food 2025, K_2025), min-base flag dropped | 0.536 [0.373, 0.677] | 129 | SUPPORTED |  |
| BER | H1c | sensitivity | Spearman(OA domain Sports and Recreation 2025, K_2025), min-base flag dropped | 0.334 [0.125, 0.532] | 141 | CONTRADICTED |  |
| BER | H2 | sensitivity | category OA at window start (42 common fixed features) => dK_W > 0, W1-W3 pooled; GroupKFold by spatial block | 0.553 [0.488, 0.616] | 423 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3a | sensitivity | partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), pivots 2021 and 2023 pooled | 0.045 [-0.079, 0.157] | 282 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3b | sensitivity | partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(P)), pivots 2021 and 2023 pooled | -0.052 [-0.172, 0.057] | 282 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3c | sensitivity | Spearman(g(c)_W, dK_W), same window, W1-W3 pooled | 0.032 [-0.054, 0.134] | 423 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | N1 | sensitivity | H3a restricted to units with K_pivot above the city's median at the pivot (partial Spearman(g(c)_P, dK_F | ... | – [–, –] | 140 | NO DATA | ewr_2022_interpolated |
| BER | N2 | sensitivity | partial Spearman(Delta r_P, dK_F | dK_P, K_pivot), r = ln((Cafe + 0.5) / (Fast Food + 0.5)); units passing ... | -0.006 [-0.141, 0.129] | 243 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | N3 | sensitivity | partial Spearman(Wg(c)_P, dK_F | g(c)_P, dK_P, K_pivot); W = row-standardised queen contiguity of the match... | -0.016 [-0.128, 0.103] | 282 | NOT SIGNIFICANT | ewr_2022_interpolated |
| HH | H1 | sensitivity | category OA 2025 (44 common fixed features, flagged cells imputed in-fold) => K_2025 > 0; GroupKFold by spa... | 0.765 [0.626, 0.870] | 77 | SUPPORTED |  |
| HH | H1a | sensitivity | Spearman(OA category Cafe 2025, K_2025), min-base flag dropped | -0.557 [-0.709, -0.322] | 65 | SUPPORTED |  |
| HH | H1b | sensitivity | Spearman(OA category Fast Food 2025, K_2025), min-base flag dropped | 0.729 [0.558, 0.827] | 65 | SUPPORTED |  |
| HH | H1c | sensitivity | Spearman(OA domain Sports and Recreation 2025, K_2025), min-base flag dropped | 0.196 [-0.018, 0.402] | 77 | NOT SIGNIFICANT |  |
| HH | H2 | sensitivity | category OA at window start (42 common fixed features) => dK_W > 0, W1-W3 pooled; GroupKFold by spatial block | 0.499 [0.426, 0.569] | 231 | NOT SIGNIFICANT |  |
| HH | H3a | sensitivity | partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), pivots 2021 and 2023 pooled | -0.028 [-0.159, 0.137] | 154 | NOT SIGNIFICANT |  |
| HH | H3b | sensitivity | partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(P)), pivots 2021 and 2023 pooled | -0.003 [-0.165, 0.146] | 154 | NOT SIGNIFICANT |  |
| HH | H3c | sensitivity | Spearman(g(c)_W, dK_W), same window, W1-W3 pooled | -0.039 [-0.161, 0.082] | 231 | NOT SIGNIFICANT |  |
| HH | N1 | sensitivity | H3a restricted to units with K_pivot above the city's median at the pivot (partial Spearman(g(c)_P, dK_F | ... | – [–, –] | 76 | NO DATA |  |
| HH | N2 | sensitivity | partial Spearman(Delta r_P, dK_F | dK_P, K_pivot), r = ln((Cafe + 0.5) / (Fast Food + 0.5)); units passing ... | 0.148 [-0.021, 0.322] | 123 | NOT SIGNIFICANT |  |
| HH | N3 | sensitivity | partial Spearman(Wg(c)_P, dK_F | g(c)_P, dK_P, K_pivot); W = row-standardised queen contiguity of the match... | 0.023 [-0.149, 0.193] | 154 | NOT SIGNIFICANT |  |
| BER-HH | H1 | sensitivity | Delta = theta_BER - theta_HH (oof_auc_logit; category OA 2025 (44 common fixed features, flagged cells impu... | -0.044 [-0.186, 0.124] | 218 | NO DIFFERENCE DETECTED |  |
| BER-HH | H1a | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(OA category Cafe 2025, K_2025), min-base flag dropped); in... | 0.304 [-0.014, 0.558] | 194 | NO DIFFERENCE DETECTED |  |
| BER-HH | H1b | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(OA category Fast Food 2025, K_2025), min-base flag dropped... | -0.193 [-0.387, 0.022] | 194 | NO DIFFERENCE DETECTED |  |
| BER-HH | H1c | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(OA domain Sports and Recreation 2025, K_2025), min-base fl... | 0.138 [-0.154, 0.442] | 218 | NO DIFFERENCE DETECTED |  |
| BER-HH | H2 | sensitivity | Delta = theta_BER - theta_HH (oof_auc_logit; category OA at window start (42 common fixed features) => dK_W... | 0.054 [-0.036, 0.155] | 654 | NO DIFFERENCE DETECTED | ewr_2022_interpolated; amendment3_below_chance |
| BER-HH | H3a | sensitivity | Delta = theta_BER - theta_HH (partial_spearman; partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), pivots 2021... | 0.072 [-0.133, 0.254] | 436 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |
| BER-HH | H3b | sensitivity | Delta = theta_BER - theta_HH (partial_spearman; partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(P)), pivots... | -0.049 [-0.251, 0.142] | 436 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |
| BER-HH | H3c | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(g(c)_W, dK_W), same window, W1-W3 pooled); independent blo... | 0.071 [-0.081, 0.240] | 654 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |

### W24: Berlin 31.12.2024 population weights and age bands for every edition, f per edition (A4.1, E5, E6)

| City | Hyp | Role | Operationalisation | Estimate [95% CI] | n | Verdict | Flags |
|---|---|---|---|---|---|---|---|
| BER | H1 | sensitivity | category OA 2025 (44 common fixed features, flagged cells imputed in-fold) => K_2025 > 0; GroupKFold by spa... | 0.784 [0.692, 0.861] | 143 | SUPPORTED |  |
| BER | H1a | sensitivity | Spearman(OA category Cafe 2025, K_2025), min-base flag dropped | -0.249 [-0.452, -0.054] | 130 | SUPPORTED |  |
| BER | H1b | sensitivity | Spearman(OA category Fast Food 2025, K_2025), min-base flag dropped | 0.546 [0.385, 0.686] | 130 | SUPPORTED |  |
| BER | H1c | sensitivity | Spearman(OA domain Sports and Recreation 2025, K_2025), min-base flag dropped | 0.334 [0.119, 0.534] | 143 | CONTRADICTED |  |
| BER | H2 | sensitivity | category OA at window start (42 common fixed features) => dK_W > 0, W1-W3 pooled; GroupKFold by spatial block | 0.613 [0.548, 0.681] | 429 | SUPPORTED |  |
| BER | H3a | sensitivity | partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), pivots 2021 and 2023 pooled | -0.001 [-0.114, 0.097] | 286 | NOT SIGNIFICANT |  |
| BER | H3b | sensitivity | partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(P)), pivots 2021 and 2023 pooled | -0.024 [-0.143, 0.085] | 286 | NOT SIGNIFICANT |  |
| BER | H3c | sensitivity | Spearman(g(c)_W, dK_W), same window, W1-W3 pooled | 0.017 [-0.073, 0.128] | 429 | NOT SIGNIFICANT |  |
| BER | N1 | sensitivity | H3a restricted to units with K_pivot above the city's median at the pivot (partial Spearman(g(c)_P, dK_F | ... | – [–, –] | 142 | NO DATA |  |
| BER | N2 | sensitivity | partial Spearman(Delta r_P, dK_F | dK_P, K_pivot), r = ln((Cafe + 0.5) / (Fast Food + 0.5)); units passing ... | 0.024 [-0.134, 0.181] | 243 | NOT SIGNIFICANT |  |
| BER | N3 | sensitivity | partial Spearman(Wg(c)_P, dK_F | g(c)_P, dK_P, K_pivot); W = row-standardised queen contiguity of the match... | -0.009 [-0.123, 0.111] | 286 | NOT SIGNIFICANT |  |
| BER-HH | H1 | sensitivity | Delta = theta_BER - theta_HH (oof_auc_logit; category OA 2025 (44 common fixed features, flagged cells impu... | 0.054 [-0.076, 0.190] | 242 | NO DIFFERENCE DETECTED |  |
| BER-HH | H1a | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(OA category Cafe 2025, K_2025), min-base flag dropped); in... | 0.237 [-0.112, 0.529] | 197 | NO DIFFERENCE DETECTED |  |
| BER-HH | H1b | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(OA category Fast Food 2025, K_2025), min-base flag dropped... | -0.136 [-0.357, 0.102] | 197 | NO DIFFERENCE DETECTED |  |
| BER-HH | H1c | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(OA domain Sports and Recreation 2025, K_2025), min-base fl... | 0.165 [-0.135, 0.515] | 242 | NO DIFFERENCE DETECTED |  |
| BER-HH | H2 | sensitivity | Delta = theta_BER - theta_HH (oof_auc_logit; category OA at window start (42 common fixed features) => dK_W... | 0.104 [0.014, 0.213] | 726 | DIFFERS |  |
| BER-HH | H3a | sensitivity | Delta = theta_BER - theta_HH (partial_spearman; partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), pivots 2021... | -0.044 [-0.259, 0.149] | 484 | NO DIFFERENCE DETECTED |  |
| BER-HH | H3b | sensitivity | Delta = theta_BER - theta_HH (partial_spearman; partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(P)), pivots... | 0.043 [-0.158, 0.237] | 484 | NO DIFFERENCE DETECTED |  |
| BER-HH | H3c | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(g(c)_W, dK_W), same window, W1-W3 pooled); independent blo... | -0.001 [-0.157, 0.147] | 726 | NO DIFFERENCE DETECTED |  |

### M3: Berlin 2022 aggregation weights from 31.12.2020 only (PM decision M3)

| City | Hyp | Role | Operationalisation | Estimate [95% CI] | n | Verdict | Flags |
|---|---|---|---|---|---|---|---|
| BER | H1 | sensitivity | category OA 2025 (44 common fixed features, flagged cells imputed in-fold) => K_2025 > 0; GroupKFold by spa... | 0.784 [0.692, 0.861] | 143 | SUPPORTED |  |
| BER | H1a | sensitivity | Spearman(OA category Cafe 2025, K_2025), min-base flag dropped | -0.249 [-0.452, -0.054] | 130 | SUPPORTED |  |
| BER | H1b | sensitivity | Spearman(OA category Fast Food 2025, K_2025), min-base flag dropped | 0.546 [0.385, 0.686] | 130 | SUPPORTED |  |
| BER | H1c | sensitivity | Spearman(OA domain Sports and Recreation 2025, K_2025), min-base flag dropped | 0.334 [0.119, 0.534] | 143 | CONTRADICTED |  |
| BER | H2 | sensitivity | category OA at window start (42 common fixed features) => dK_W > 0, W1-W3 pooled; GroupKFold by spatial block | 0.555 [0.492, 0.620] | 429 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3a | sensitivity | partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), pivots 2021 and 2023 pooled | 0.007 [-0.120, 0.126] | 286 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3b | sensitivity | partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(P)), pivots 2021 and 2023 pooled | -0.021 [-0.152, 0.103] | 286 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3c | sensitivity | Spearman(g(c)_W, dK_W), same window, W1-W3 pooled | 0.016 [-0.073, 0.121] | 429 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | N1 | sensitivity | H3a restricted to units with K_pivot above the city's median at the pivot (partial Spearman(g(c)_P, dK_F | ... | – [–, –] | 142 | NO DATA | ewr_2022_interpolated |
| BER | N2 | sensitivity | partial Spearman(Delta r_P, dK_F | dK_P, K_pivot), r = ln((Cafe + 0.5) / (Fast Food + 0.5)); units passing ... | -0.026 [-0.170, 0.119] | 243 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | N3 | sensitivity | partial Spearman(Wg(c)_P, dK_F | g(c)_P, dK_P, K_pivot); W = row-standardised queen contiguity of the match... | -0.001 [-0.133, 0.129] | 286 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER-HH | H1 | sensitivity | Delta = theta_BER - theta_HH (oof_auc_logit; category OA 2025 (44 common fixed features, flagged cells impu... | 0.054 [-0.076, 0.190] | 242 | NO DIFFERENCE DETECTED |  |
| BER-HH | H1a | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(OA category Cafe 2025, K_2025), min-base flag dropped); in... | 0.237 [-0.112, 0.529] | 197 | NO DIFFERENCE DETECTED |  |
| BER-HH | H1b | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(OA category Fast Food 2025, K_2025), min-base flag dropped... | -0.136 [-0.357, 0.102] | 197 | NO DIFFERENCE DETECTED |  |
| BER-HH | H1c | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(OA domain Sports and Recreation 2025, K_2025), min-base fl... | 0.165 [-0.135, 0.515] | 242 | NO DIFFERENCE DETECTED |  |
| BER-HH | H2 | sensitivity | Delta = theta_BER - theta_HH (oof_auc_logit; category OA at window start (42 common fixed features) => dK_W... | 0.046 [-0.048, 0.152] | 726 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |
| BER-HH | H3a | sensitivity | Delta = theta_BER - theta_HH (partial_spearman; partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), pivots 2021... | -0.036 [-0.251, 0.167] | 484 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |
| BER-HH | H3b | sensitivity | Delta = theta_BER - theta_HH (partial_spearman; partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(P)), pivots... | 0.046 [-0.169, 0.255] | 484 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |
| BER-HH | H3c | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(g(c)_W, dK_W), same window, W1-W3 pooled); independent blo... | -0.002 [-0.155, 0.146] | 726 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |

### Berlin age-specific denominators as weights: U by P(15 to RAG), C by P(<15) (§3.4)

| City | Hyp | Role | Operationalisation | Estimate [95% CI] | n | Verdict | Flags |
|---|---|---|---|---|---|---|---|
| BER | H1 | sensitivity | category OA 2025 (44 common fixed features, flagged cells imputed in-fold) => K_2025 > 0; GroupKFold by spa... | 0.784 [0.692, 0.861] | 143 | SUPPORTED |  |
| BER | H1a | sensitivity | Spearman(OA category Cafe 2025, K_2025), min-base flag dropped | -0.249 [-0.453, -0.055] | 130 | SUPPORTED |  |
| BER | H1b | sensitivity | Spearman(OA category Fast Food 2025, K_2025), min-base flag dropped | 0.546 [0.386, 0.685] | 130 | SUPPORTED |  |
| BER | H1c | sensitivity | Spearman(OA domain Sports and Recreation 2025, K_2025), min-base flag dropped | 0.332 [0.115, 0.531] | 143 | CONTRADICTED |  |
| BER | H2 | sensitivity | category OA at window start (42 common fixed features) => dK_W > 0, W1-W3 pooled; GroupKFold by spatial block | 0.568 [0.505, 0.631] | 429 | SUPPORTED | ewr_2022_interpolated |
| BER | H3a | sensitivity | partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), pivots 2021 and 2023 pooled | 0.036 [-0.091, 0.151] | 286 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3b | sensitivity | partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(P)), pivots 2021 and 2023 pooled | -0.041 [-0.172, 0.080] | 286 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3c | sensitivity | Spearman(g(c)_W, dK_W), same window, W1-W3 pooled | 0.021 [-0.066, 0.128] | 429 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | N1 | sensitivity | H3a restricted to units with K_pivot above the city's median at the pivot (partial Spearman(g(c)_P, dK_F | ... | – [–, –] | 142 | NO DATA | ewr_2022_interpolated |
| BER | N2 | sensitivity | partial Spearman(Delta r_P, dK_F | dK_P, K_pivot), r = ln((Cafe + 0.5) / (Fast Food + 0.5)); units passing ... | -0.007 [-0.146, 0.129] | 243 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | N3 | sensitivity | partial Spearman(Wg(c)_P, dK_F | g(c)_P, dK_P, K_pivot); W = row-standardised queen contiguity of the match... | -0.023 [-0.136, 0.101] | 286 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER-HH | H1 | sensitivity | Delta = theta_BER - theta_HH (oof_auc_logit; category OA 2025 (44 common fixed features, flagged cells impu... | 0.054 [-0.076, 0.190] | 242 | NO DIFFERENCE DETECTED |  |
| BER-HH | H1a | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(OA category Cafe 2025, K_2025), min-base flag dropped); in... | 0.237 [-0.110, 0.528] | 197 | NO DIFFERENCE DETECTED |  |
| BER-HH | H1b | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(OA category Fast Food 2025, K_2025), min-base flag dropped... | -0.136 [-0.359, 0.103] | 197 | NO DIFFERENCE DETECTED |  |
| BER-HH | H1c | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(OA domain Sports and Recreation 2025, K_2025), min-base fl... | 0.164 [-0.138, 0.510] | 242 | NO DIFFERENCE DETECTED |  |
| BER-HH | H2 | sensitivity | Delta = theta_BER - theta_HH (oof_auc_logit; category OA at window start (42 common fixed features) => dK_W... | 0.059 [-0.038, 0.162] | 726 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |
| BER-HH | H3a | sensitivity | Delta = theta_BER - theta_HH (partial_spearman; partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), pivots 2021... | -0.007 [-0.228, 0.191] | 484 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |
| BER-HH | H3b | sensitivity | Delta = theta_BER - theta_HH (partial_spearman; partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(P)), pivots... | 0.027 [-0.193, 0.238] | 484 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |
| BER-HH | H3c | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(g(c)_W, dK_W), same window, W1-W3 pooled); independent blo... | 0.003 [-0.152, 0.152] | 726 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |

### R19-pub: Hamburg S3 2019 as published (A4 rev. 1 E1)

| City | Hyp | Role | Operationalisation | Estimate [95% CI] | n | Verdict | Flags |
|---|---|---|---|---|---|---|---|
| HH | H2 | sensitivity | category OA at window start (42 common fixed features) => dK_W > 0, W1-W3 pooled; GroupKFold by spatial block | 0.516 [0.433, 0.585] | 297 | NOT SIGNIFICANT |  |
| HH | H3a | sensitivity | partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), pivots 2021 and 2023 pooled | 0.045 [-0.117, 0.221] | 198 | NOT SIGNIFICANT |  |
| HH | H3b | sensitivity | partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(P)), pivots 2021 and 2023 pooled | -0.071 [-0.237, 0.102] | 198 | NOT SIGNIFICANT |  |
| HH | H3c | sensitivity | Spearman(g(c)_W, dK_W), same window, W1-W3 pooled | 0.023 [-0.092, 0.151] | 297 | NOT SIGNIFICANT |  |
| HH | N1 | sensitivity | H3a restricted to units with K_pivot above the city's median at the pivot (partial Spearman(g(c)_P, dK_F | ... | 0.016 [-0.196, 0.239] | 98 | NOT SIGNIFICANT |  |
| HH | N2 | sensitivity | partial Spearman(Delta r_P, dK_F | dK_P, K_pivot), r = ln((Cafe + 0.5) / (Fast Food + 0.5)); units passing ... | 0.129 [-0.052, 0.307] | 126 | NOT SIGNIFICANT |  |
| HH | N3 | sensitivity | partial Spearman(Wg(c)_P, dK_F | g(c)_P, dK_P, K_pivot); W = row-standardised queen contiguity of the match... | -0.051 [-0.209, 0.113] | 198 | NOT SIGNIFICANT |  |
| BER-HH | H2 | sensitivity | Delta = theta_BER - theta_HH (oof_auc_logit; category OA at window start (42 common fixed features) => dK_W... | 0.066 [-0.029, 0.168] | 726 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |
| BER-HH | H3a | sensitivity | Delta = theta_BER - theta_HH (partial_spearman; partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), pivots 2021... | -0.009 [-0.232, 0.191] | 484 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |
| BER-HH | H3b | sensitivity | Delta = theta_BER - theta_HH (partial_spearman; partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(P)), pivots... | 0.034 [-0.181, 0.247] | 484 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |
| BER-HH | H3c | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(g(c)_W, dK_W), same window, W1-W3 pooled); independent blo... | 0.003 [-0.153, 0.152] | 726 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |

### core-3M under R19-pub (A4 rev. 1 E2)

| City | Hyp | Role | Operationalisation | Estimate [95% CI] | n | Verdict | Flags |
|---|---|---|---|---|---|---|---|
| BER-HH | H2 | sensitivity | Delta = theta_BER - theta_HH (oof_auc_logit; category OA at window start (42 common fixed features) => dK_W... | 0.125 [0.025, 0.230] | 726 | DIFFERS | ewr_2022_interpolated |
| BER-HH | H3a | sensitivity | Delta = theta_BER - theta_HH (partial_spearman; partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), pivots 2021... | -0.012 [-0.235, 0.187] | 484 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |
| BER-HH | H3b | sensitivity | Delta = theta_BER - theta_HH (partial_spearman; partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(P)), pivots... | 0.033 [-0.175, 0.247] | 484 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |
| BER-HH | H3c | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(g(c)_W, dK_W), same window, W1-W3 pooled); independent blo... | -0.008 [-0.167, 0.150] | 726 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |

### dK from within-edition z changes for all indicators (§4.3 sensitivity)

| City | Hyp | Role | Operationalisation | Estimate [95% CI] | n | Verdict | Flags |
|---|---|---|---|---|---|---|---|
| BER | H2 | sensitivity | category OA at window start (42 common fixed features) => dK_W > 0, W1-W3 pooled; GroupKFold by spatial block | 0.542 [0.485, 0.599] | 429 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3a | sensitivity | partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), pivots 2021 and 2023 pooled | -0.006 [-0.137, 0.108] | 286 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3b | sensitivity | partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(P)), pivots 2021 and 2023 pooled | -0.040 [-0.192, 0.096] | 286 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3c | sensitivity | Spearman(g(c)_W, dK_W), same window, W1-W3 pooled | 0.046 [-0.035, 0.140] | 429 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | N1 | sensitivity | H3a restricted to units with K_pivot above the city's median at the pivot (partial Spearman(g(c)_P, dK_F | ... | – [–, –] | 142 | NO DATA | ewr_2022_interpolated |
| BER | N2 | sensitivity | partial Spearman(Delta r_P, dK_F | dK_P, K_pivot), r = ln((Cafe + 0.5) / (Fast Food + 0.5)); units passing ... | -0.033 [-0.182, 0.106] | 243 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | N3 | sensitivity | partial Spearman(Wg(c)_P, dK_F | g(c)_P, dK_P, K_pivot); W = row-standardised queen contiguity of the match... | -0.020 [-0.151, 0.116] | 286 | NOT SIGNIFICANT | ewr_2022_interpolated |
| HH | H2 | sensitivity | category OA at window start (42 common fixed features) => dK_W > 0, W1-W3 pooled; GroupKFold by spatial block | 0.541 [0.472, 0.595] | 297 | NOT SIGNIFICANT |  |
| HH | H3a | sensitivity | partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), pivots 2021 and 2023 pooled | 0.042 [-0.126, 0.216] | 198 | NOT SIGNIFICANT |  |
| HH | H3b | sensitivity | partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(P)), pivots 2021 and 2023 pooled | -0.065 [-0.231, 0.111] | 198 | NOT SIGNIFICANT |  |
| HH | H3c | sensitivity | Spearman(g(c)_W, dK_W), same window, W1-W3 pooled | -0.003 [-0.107, 0.116] | 297 | NOT SIGNIFICANT |  |
| HH | N1 | sensitivity | H3a restricted to units with K_pivot above the city's median at the pivot (partial Spearman(g(c)_P, dK_F | ... | 0.033 [-0.201, 0.265] | 98 | NOT SIGNIFICANT |  |
| HH | N2 | sensitivity | partial Spearman(Delta r_P, dK_F | dK_P, K_pivot), r = ln((Cafe + 0.5) / (Fast Food + 0.5)); units passing ... | 0.113 [-0.064, 0.292] | 126 | NOT SIGNIFICANT |  |
| HH | N3 | sensitivity | partial Spearman(Wg(c)_P, dK_F | g(c)_P, dK_P, K_pivot); W = row-standardised queen contiguity of the match... | -0.037 [-0.199, 0.133] | 198 | NOT SIGNIFICANT |  |
| BER-HH | H2 | sensitivity | Delta = theta_BER - theta_HH (oof_auc_logit; category OA at window start (42 common fixed features) => dK_W... | 0.001 [-0.076, 0.086] | 726 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |
| BER-HH | H3a | sensitivity | Delta = theta_BER - theta_HH (partial_spearman; partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), pivots 2021... | -0.048 [-0.268, 0.159] | 484 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |
| BER-HH | H3b | sensitivity | Delta = theta_BER - theta_HH (partial_spearman; partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(P)), pivots... | 0.025 [-0.202, 0.243] | 484 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |
| BER-HH | H3c | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(g(c)_W, dK_W), same window, W1-W3 pooled); independent blo... | 0.049 [-0.090, 0.189] | 726 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |

### MAUP: Berlin PLR / Hamburg Gebiet grain (§6.5)

| City | Hyp | Role | Operationalisation | Estimate [95% CI] | n | Verdict | Flags |
|---|---|---|---|---|---|---|---|
| BER | H1 | sensitivity | category OA 2025 (12 common fixed features, flagged cells imputed in-fold) => K_2025 > 0; GroupKFold by spa... | 0.545 [0.454, 0.640] | 535 | NOT SIGNIFICANT |  |
| BER | H1a | sensitivity | Spearman(OA category Cafe 2025, K_2025), min-base flag dropped | -0.077 [-0.234, 0.039] | 260 | NOT SIGNIFICANT |  |
| BER | H1b | sensitivity | Spearman(OA category Fast Food 2025, K_2025), min-base flag dropped | 0.444 [0.300, 0.578] | 260 | SUPPORTED |  |
| BER | H1c | sensitivity | Spearman(OA domain Sports and Recreation 2025, K_2025), min-base flag dropped | 0.223 [0.096, 0.338] | 535 | CONTRADICTED |  |
| BER | H2 | sensitivity | category OA at window start (9 common fixed features) => dK_W > 0, W1-W3 pooled; GroupKFold by spatial block | 0.582 [0.547, 0.620] | 1605 | SUPPORTED | ewr_2022_interpolated |
| BER | H3a | sensitivity | partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), pivots 2021 and 2023 pooled | 0.001 [-0.060, 0.056] | 1061 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3b | sensitivity | partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(P)), pivots 2021 and 2023 pooled | -0.020 [-0.076, 0.035] | 1060 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3c | sensitivity | Spearman(g(c)_W, dK_W), same window, W1-W3 pooled | -0.007 [-0.066, 0.053] | 1594 | NOT SIGNIFICANT | ewr_2022_interpolated |
| HH | H1 | sensitivity | category OA 2025 (12 common fixed features, flagged cells imputed in-fold) => K_2025 > 0; GroupKFold by spa... | 0.551 [0.484, 0.603] | 849 | NOT SIGNIFICANT |  |
| HH | H1a | sensitivity | Spearman(OA category Cafe 2025, K_2025), min-base flag dropped | – [–, –] | 99 | NO DATA |  |
| HH | H1b | sensitivity | Spearman(OA category Fast Food 2025, K_2025), min-base flag dropped | – [–, –] | 99 | NO DATA |  |
| HH | H1c | sensitivity | Spearman(OA domain Sports and Recreation 2025, K_2025), min-base flag dropped | 0.148 [0.059, 0.241] | 800 | CONTRADICTED |  |
| HH | H2 | sensitivity | category OA at window start (9 common fixed features) => dK_W > 0, W1-W3 pooled; GroupKFold by spatial block | 0.506 [0.484, 0.532] | 2547 | NOT SIGNIFICANT |  |
| HH | H3a | sensitivity | partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), pivots 2021 and 2023 pooled | -0.015 [-0.063, 0.042] | 1438 | NOT SIGNIFICANT |  |
| HH | H3b | sensitivity | partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(P)), pivots 2021 and 2023 pooled | 0.018 [-0.040, 0.078] | 1419 | NOT SIGNIFICANT |  |
| HH | H3c | sensitivity | Spearman(g(c)_W, dK_W), same window, W1-W3 pooled | -0.003 [-0.054, 0.046] | 2159 | NOT SIGNIFICANT |  |
| BER-HH | H1 | sensitivity | Delta = theta_BER - theta_HH (oof_auc_logit; category OA 2025 (12 common fixed features, flagged cells impu... | -0.007 [-0.106, 0.111] | 1384 | NO DIFFERENCE DETECTED |  |
| BER-HH | H1a | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(OA category Cafe 2025, K_2025), min-base flag dropped); in... | – [–, –] | 359 | NO DATA |  |
| BER-HH | H1b | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(OA category Fast Food 2025, K_2025), min-base flag dropped... | – [–, –] | 359 | NO DATA |  |
| BER-HH | H1c | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(OA domain Sports and Recreation 2025, K_2025), min-base fl... | 0.075 [-0.071, 0.218] | 1335 | NO DIFFERENCE DETECTED |  |
| BER-HH | H2 | sensitivity | Delta = theta_BER - theta_HH (oof_auc_logit; category OA at window start (9 common fixed features) => dK_W ... | 0.077 [0.033, 0.123] | 4152 | DIFFERS | ewr_2022_interpolated |
| BER-HH | H3a | sensitivity | Delta = theta_BER - theta_HH (partial_spearman; partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), pivots 2021... | 0.016 [-0.068, 0.089] | 2499 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |
| BER-HH | H3b | sensitivity | Delta = theta_BER - theta_HH (partial_spearman; partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(P)), pivots... | -0.037 [-0.122, 0.037] | 2479 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |
| BER-HH | H3c | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(g(c)_W, dK_W), same window, W1-W3 pooled); independent blo... | -0.003 [-0.080, 0.076] | 3753 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |

### MAUP + W24 at PLR grain (A4.1: W24 at both grains; E6)

| City | Hyp | Role | Operationalisation | Estimate [95% CI] | n | Verdict | Flags |
|---|---|---|---|---|---|---|---|
| BER | H1 | sensitivity | category OA 2025 (12 common fixed features, flagged cells imputed in-fold) => K_2025 > 0; GroupKFold by spa... | 0.545 [0.454, 0.640] | 535 | NOT SIGNIFICANT |  |
| BER | H1a | sensitivity | Spearman(OA category Cafe 2025, K_2025), min-base flag dropped | -0.077 [-0.234, 0.039] | 260 | NOT SIGNIFICANT |  |
| BER | H1b | sensitivity | Spearman(OA category Fast Food 2025, K_2025), min-base flag dropped | 0.444 [0.300, 0.578] | 260 | SUPPORTED |  |
| BER | H1c | sensitivity | Spearman(OA domain Sports and Recreation 2025, K_2025), min-base flag dropped | 0.223 [0.096, 0.338] | 535 | CONTRADICTED |  |
| BER | H2 | sensitivity | category OA at window start (9 common fixed features) => dK_W > 0, W1-W3 pooled; GroupKFold by spatial block | 0.584 [0.549, 0.622] | 1605 | SUPPORTED |  |
| BER | H3a | sensitivity | partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), pivots 2021 and 2023 pooled | 0.001 [-0.060, 0.057] | 1061 | NOT SIGNIFICANT |  |
| BER | H3b | sensitivity | partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(P)), pivots 2021 and 2023 pooled | -0.020 [-0.077, 0.035] | 1060 | NOT SIGNIFICANT |  |
| BER | H3c | sensitivity | Spearman(g(c)_W, dK_W), same window, W1-W3 pooled | -0.007 [-0.066, 0.052] | 1594 | NOT SIGNIFICANT |  |
| BER-HH | H1 | sensitivity | Delta = theta_BER - theta_HH (oof_auc_logit; category OA 2025 (12 common fixed features, flagged cells impu... | -0.007 [-0.106, 0.111] | 1384 | NO DIFFERENCE DETECTED |  |
| BER-HH | H1a | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(OA category Cafe 2025, K_2025), min-base flag dropped); in... | – [–, –] | 359 | NO DATA |  |
| BER-HH | H1b | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(OA category Fast Food 2025, K_2025), min-base flag dropped... | – [–, –] | 359 | NO DATA |  |
| BER-HH | H1c | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(OA domain Sports and Recreation 2025, K_2025), min-base fl... | 0.075 [-0.071, 0.218] | 1335 | NO DIFFERENCE DETECTED |  |
| BER-HH | H2 | sensitivity | Delta = theta_BER - theta_HH (oof_auc_logit; category OA at window start (9 common fixed features) => dK_W ... | 0.078 [0.034, 0.125] | 4152 | DIFFERS |  |
| BER-HH | H3a | sensitivity | Delta = theta_BER - theta_HH (partial_spearman; partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), pivots 2021... | 0.016 [-0.068, 0.089] | 2499 | NO DIFFERENCE DETECTED |  |
| BER-HH | H3b | sensitivity | Delta = theta_BER - theta_HH (partial_spearman; partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(P)), pivots... | -0.038 [-0.123, 0.037] | 2479 | NO DIFFERENCE DETECTED |  |
| BER-HH | H3c | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(g(c)_W, dK_W), same window, W1-W3 pooled); independent blo... | -0.004 [-0.081, 0.076] | 3753 | NO DIFFERENCE DETECTED |  |

### G = 16 blocks (§6.2)

| City | Hyp | Role | Operationalisation | Estimate [95% CI] | n | Verdict | Flags |
|---|---|---|---|---|---|---|---|
| BER | H1 | sensitivity | category OA 2025 (44 common fixed features, flagged cells imputed in-fold) => K_2025 > 0; GroupKFold by spa... | 0.784 [0.688, 0.874] | 143 | SUPPORTED |  |
| BER | H1a | sensitivity | Spearman(OA category Cafe 2025, K_2025), min-base flag dropped | -0.249 [-0.473, -0.067] | 130 | SUPPORTED |  |
| BER | H1b | sensitivity | Spearman(OA category Fast Food 2025, K_2025), min-base flag dropped | 0.546 [0.365, 0.684] | 130 | SUPPORTED |  |
| BER | H1c | sensitivity | Spearman(OA domain Sports and Recreation 2025, K_2025), min-base flag dropped | 0.334 [0.117, 0.553] | 143 | CONTRADICTED |  |
| BER | H2 | sensitivity | category OA at window start (42 common fixed features) => dK_W > 0, W1-W3 pooled; GroupKFold by spatial block | 0.582 [0.533, 0.629] | 429 | SUPPORTED | ewr_2022_interpolated |
| BER | H3a | sensitivity | partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), pivots 2021 and 2023 pooled | 0.036 [-0.100, 0.174] | 286 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3b | sensitivity | partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(P)), pivots 2021 and 2023 pooled | -0.036 [-0.176, 0.078] | 286 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3c | sensitivity | Spearman(g(c)_W, dK_W), same window, W1-W3 pooled | 0.026 [-0.055, 0.123] | 429 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | N1 | sensitivity | H3a restricted to units with K_pivot above the city's median at the pivot (partial Spearman(g(c)_P, dK_F | ... | 0.152 [-0.003, 0.306] | 142 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | N2 | sensitivity | partial Spearman(Delta r_P, dK_F | dK_P, K_pivot), r = ln((Cafe + 0.5) / (Fast Food + 0.5)); units passing ... | -0.010 [-0.138, 0.117] | 243 | NOT SIGNIFICANT | ewr_2022_interpolated |
| HH | H1 | sensitivity | category OA 2025 (44 common fixed features, flagged cells imputed in-fold) => K_2025 > 0; GroupKFold by spa... | 0.730 [0.592, 0.826] | 99 | SUPPORTED |  |
| HH | H1a | sensitivity | Spearman(OA category Cafe 2025, K_2025), min-base flag dropped | -0.487 [-0.698, -0.167] | 67 | SUPPORTED |  |
| HH | H1b | sensitivity | Spearman(OA category Fast Food 2025, K_2025), min-base flag dropped | 0.682 [0.493, 0.772] | 67 | SUPPORTED |  |
| HH | H1c | sensitivity | Spearman(OA domain Sports and Recreation 2025, K_2025), min-base flag dropped | 0.168 [-0.109, 0.402] | 99 | NOT SIGNIFICANT |  |
| HH | H2 | sensitivity | category OA at window start (42 common fixed features) => dK_W > 0, W1-W3 pooled; GroupKFold by spatial block | 0.509 [0.424, 0.588] | 297 | NOT SIGNIFICANT |  |
| HH | H3a | sensitivity | partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), pivots 2021 and 2023 pooled | 0.044 [-0.119, 0.224] | 198 | NOT SIGNIFICANT |  |
| HH | H3b | sensitivity | partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(P)), pivots 2021 and 2023 pooled | -0.067 [-0.245, 0.111] | 198 | NOT SIGNIFICANT |  |
| HH | H3c | sensitivity | Spearman(g(c)_W, dK_W), same window, W1-W3 pooled | 0.018 [-0.093, 0.142] | 297 | NOT SIGNIFICANT |  |
| HH | N1 | sensitivity | H3a restricted to units with K_pivot above the city's median at the pivot (partial Spearman(g(c)_P, dK_F | ... | 0.016 [-0.259, 0.271] | 98 | NOT SIGNIFICANT |  |
| HH | N2 | sensitivity | partial Spearman(Delta r_P, dK_F | dK_P, K_pivot), r = ln((Cafe + 0.5) / (Fast Food + 0.5)); units passing ... | 0.129 [0.017, 0.241] | 126 | CONTRADICTED |  |
| BER-HH | H1 | sensitivity | Delta = theta_BER - theta_HH (oof_auc_logit; category OA 2025 (44 common fixed features, flagged cells impu... | 0.054 [-0.079, 0.220] | 242 | NO DIFFERENCE DETECTED |  |
| BER-HH | H1a | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(OA category Cafe 2025, K_2025), min-base flag dropped); in... | 0.237 [-0.135, 0.514] | 197 | NO DIFFERENCE DETECTED |  |
| BER-HH | H1b | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(OA category Fast Food 2025, K_2025), min-base flag dropped... | -0.136 [-0.330, 0.090] | 197 | NO DIFFERENCE DETECTED |  |
| BER-HH | H1c | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(OA domain Sports and Recreation 2025, K_2025), min-base fl... | 0.165 [-0.160, 0.524] | 242 | NO DIFFERENCE DETECTED |  |
| BER-HH | H2 | sensitivity | Delta = theta_BER - theta_HH (oof_auc_logit; category OA at window start (42 common fixed features) => dK_W... | 0.073 [-0.023, 0.176] | 726 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |
| BER-HH | H3a | sensitivity | Delta = theta_BER - theta_HH (partial_spearman; partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), pivots 2021... | -0.007 [-0.245, 0.200] | 484 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |
| BER-HH | H3b | sensitivity | Delta = theta_BER - theta_HH (partial_spearman; partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(P)), pivots... | 0.031 [-0.198, 0.245] | 484 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |
| BER-HH | H3c | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(g(c)_W, dK_W), same window, W1-W3 pooled); independent blo... | 0.008 [-0.131, 0.160] | 726 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |

### G = 36 blocks (§6.2)

| City | Hyp | Role | Operationalisation | Estimate [95% CI] | n | Verdict | Flags |
|---|---|---|---|---|---|---|---|
| BER | H1 | sensitivity | category OA 2025 (44 common fixed features, flagged cells imputed in-fold) => K_2025 > 0; GroupKFold by spa... | 0.784 [0.701, 0.860] | 143 | SUPPORTED |  |
| BER | H1a | sensitivity | Spearman(OA category Cafe 2025, K_2025), min-base flag dropped | -0.249 [-0.531, 0.034] | 130 | NOT SIGNIFICANT |  |
| BER | H1b | sensitivity | Spearman(OA category Fast Food 2025, K_2025), min-base flag dropped | 0.546 [0.364, 0.693] | 130 | SUPPORTED |  |
| BER | H1c | sensitivity | Spearman(OA domain Sports and Recreation 2025, K_2025), min-base flag dropped | 0.334 [0.151, 0.509] | 143 | CONTRADICTED |  |
| BER | H2 | sensitivity | category OA at window start (42 common fixed features) => dK_W > 0, W1-W3 pooled; GroupKFold by spatial block | 0.582 [0.529, 0.636] | 429 | SUPPORTED | ewr_2022_interpolated |
| BER | H3a | sensitivity | partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), pivots 2021 and 2023 pooled | 0.036 [-0.074, 0.145] | 286 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3b | sensitivity | partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(P)), pivots 2021 and 2023 pooled | -0.036 [-0.179, 0.093] | 286 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3c | sensitivity | Spearman(g(c)_W, dK_W), same window, W1-W3 pooled | 0.026 [-0.049, 0.110] | 429 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | N1 | sensitivity | H3a restricted to units with K_pivot above the city's median at the pivot (partial Spearman(g(c)_P, dK_F | ... | 0.152 [0.001, 0.298] | 142 | CONTRADICTED | ewr_2022_interpolated |
| BER | N2 | sensitivity | partial Spearman(Delta r_P, dK_F | dK_P, K_pivot), r = ln((Cafe + 0.5) / (Fast Food + 0.5)); units passing ... | -0.010 [-0.143, 0.136] | 243 | NOT SIGNIFICANT | ewr_2022_interpolated |
| HH | H1 | sensitivity | category OA 2025 (44 common fixed features, flagged cells imputed in-fold) => K_2025 > 0; GroupKFold by spa... | 0.730 [0.636, 0.818] | 99 | SUPPORTED |  |
| HH | H1a | sensitivity | Spearman(OA category Cafe 2025, K_2025), min-base flag dropped | -0.487 [-0.675, -0.202] | 67 | SUPPORTED |  |
| HH | H1b | sensitivity | Spearman(OA category Fast Food 2025, K_2025), min-base flag dropped | 0.682 [0.463, 0.810] | 67 | SUPPORTED |  |
| HH | H1c | sensitivity | Spearman(OA domain Sports and Recreation 2025, K_2025), min-base flag dropped | 0.168 [-0.080, 0.391] | 99 | NOT SIGNIFICANT |  |
| HH | H2 | sensitivity | category OA at window start (42 common fixed features) => dK_W > 0, W1-W3 pooled; GroupKFold by spatial block | 0.509 [0.430, 0.578] | 297 | NOT SIGNIFICANT |  |
| HH | H3a | sensitivity | partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), pivots 2021 and 2023 pooled | 0.044 [-0.114, 0.207] | 198 | NOT SIGNIFICANT |  |
| HH | H3b | sensitivity | partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(P)), pivots 2021 and 2023 pooled | -0.067 [-0.211, 0.076] | 198 | NOT SIGNIFICANT |  |
| HH | H3c | sensitivity | Spearman(g(c)_W, dK_W), same window, W1-W3 pooled | 0.018 [-0.086, 0.127] | 297 | NOT SIGNIFICANT |  |
| HH | N1 | sensitivity | H3a restricted to units with K_pivot above the city's median at the pivot (partial Spearman(g(c)_P, dK_F | ... | 0.016 [-0.236, 0.254] | 98 | NOT SIGNIFICANT |  |
| HH | N2 | sensitivity | partial Spearman(Delta r_P, dK_F | dK_P, K_pivot), r = ln((Cafe + 0.5) / (Fast Food + 0.5)); units passing ... | 0.129 [-0.021, 0.294] | 126 | NOT SIGNIFICANT |  |
| BER-HH | H1 | sensitivity | Delta = theta_BER - theta_HH (oof_auc_logit; category OA 2025 (44 common fixed features, flagged cells impu... | 0.054 [-0.066, 0.179] | 242 | NO DIFFERENCE DETECTED |  |
| BER-HH | H1a | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(OA category Cafe 2025, K_2025), min-base flag dropped); in... | 0.237 [-0.162, 0.580] | 197 | NO DIFFERENCE DETECTED |  |
| BER-HH | H1b | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(OA category Fast Food 2025, K_2025), min-base flag dropped... | -0.136 [-0.361, 0.119] | 197 | NO DIFFERENCE DETECTED |  |
| BER-HH | H1c | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(OA domain Sports and Recreation 2025, K_2025), min-base fl... | 0.165 [-0.132, 0.495] | 242 | NO DIFFERENCE DETECTED |  |
| BER-HH | H2 | sensitivity | Delta = theta_BER - theta_HH (oof_auc_logit; category OA at window start (42 common fixed features) => dK_W... | 0.073 [-0.015, 0.170] | 726 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |
| BER-HH | H3a | sensitivity | Delta = theta_BER - theta_HH (partial_spearman; partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), pivots 2021... | -0.007 [-0.204, 0.178] | 484 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |
| BER-HH | H3b | sensitivity | Delta = theta_BER - theta_HH (partial_spearman; partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(P)), pivots... | 0.031 [-0.174, 0.225] | 484 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |
| BER-HH | H3c | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(g(c)_W, dK_W), same window, W1-W3 pooled); independent blo... | 0.008 [-0.127, 0.144] | 726 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |

### iid unit bootstrap (§6.2)

| City | Hyp | Role | Operationalisation | Estimate [95% CI] | n | Verdict | Flags |
|---|---|---|---|---|---|---|---|
| BER | H1 | sensitivity | category OA 2025 (44 common fixed features, flagged cells imputed in-fold) => K_2025 > 0; GroupKFold by spa... | 0.784 [0.697, 0.859] | 143 | SUPPORTED |  |
| BER | H1a | sensitivity | Spearman(OA category Cafe 2025, K_2025), min-base flag dropped | -0.249 [-0.430, -0.061] | 130 | SUPPORTED |  |
| BER | H1b | sensitivity | Spearman(OA category Fast Food 2025, K_2025), min-base flag dropped | 0.546 [0.417, 0.664] | 130 | SUPPORTED |  |
| BER | H1c | sensitivity | Spearman(OA domain Sports and Recreation 2025, K_2025), min-base flag dropped | 0.334 [0.170, 0.479] | 143 | CONTRADICTED |  |
| BER | H2 | sensitivity | category OA at window start (42 common fixed features) => dK_W > 0, W1-W3 pooled; GroupKFold by spatial block | 0.582 [0.531, 0.636] | 429 | SUPPORTED | ewr_2022_interpolated |
| BER | H3a | sensitivity | partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), pivots 2021 and 2023 pooled | 0.036 [-0.081, 0.156] | 286 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3b | sensitivity | partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(P)), pivots 2021 and 2023 pooled | -0.036 [-0.148, 0.078] | 286 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3c | sensitivity | Spearman(g(c)_W, dK_W), same window, W1-W3 pooled | 0.026 [-0.068, 0.116] | 429 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | N1 | sensitivity | H3a restricted to units with K_pivot above the city's median at the pivot (partial Spearman(g(c)_P, dK_F | ... | 0.152 [-0.011, 0.299] | 142 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | N2 | sensitivity | partial Spearman(Delta r_P, dK_F | dK_P, K_pivot), r = ln((Cafe + 0.5) / (Fast Food + 0.5)); units passing ... | -0.010 [-0.139, 0.127] | 243 | NOT SIGNIFICANT | ewr_2022_interpolated |
| HH | H1 | sensitivity | category OA 2025 (44 common fixed features, flagged cells imputed in-fold) => K_2025 > 0; GroupKFold by spa... | 0.730 [0.629, 0.824] | 99 | SUPPORTED |  |
| HH | H1a | sensitivity | Spearman(OA category Cafe 2025, K_2025), min-base flag dropped | -0.487 [-0.674, -0.252] | 67 | SUPPORTED |  |
| HH | H1b | sensitivity | Spearman(OA category Fast Food 2025, K_2025), min-base flag dropped | 0.682 [0.489, 0.811] | 67 | SUPPORTED |  |
| HH | H1c | sensitivity | Spearman(OA domain Sports and Recreation 2025, K_2025), min-base flag dropped | 0.168 [-0.030, 0.360] | 99 | NOT SIGNIFICANT |  |
| HH | H2 | sensitivity | category OA at window start (42 common fixed features) => dK_W > 0, W1-W3 pooled; GroupKFold by spatial block | 0.509 [0.433, 0.578] | 297 | NOT SIGNIFICANT |  |
| HH | H3a | sensitivity | partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), pivots 2021 and 2023 pooled | 0.044 [-0.091, 0.173] | 198 | NOT SIGNIFICANT |  |
| HH | H3b | sensitivity | partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(P)), pivots 2021 and 2023 pooled | -0.067 [-0.207, 0.098] | 198 | NOT SIGNIFICANT |  |
| HH | H3c | sensitivity | Spearman(g(c)_W, dK_W), same window, W1-W3 pooled | 0.018 [-0.100, 0.139] | 297 | NOT SIGNIFICANT |  |
| HH | N1 | sensitivity | H3a restricted to units with K_pivot above the city's median at the pivot (partial Spearman(g(c)_P, dK_F | ... | 0.016 [-0.200, 0.223] | 98 | NOT SIGNIFICANT |  |
| HH | N2 | sensitivity | partial Spearman(Delta r_P, dK_F | dK_P, K_pivot), r = ln((Cafe + 0.5) / (Fast Food + 0.5)); units passing ... | 0.129 [-0.033, 0.289] | 126 | NOT SIGNIFICANT |  |
| BER-HH | H1 | sensitivity | Delta = theta_BER - theta_HH (oof_auc_logit; category OA 2025 (44 common fixed features, flagged cells impu... | 0.054 [-0.075, 0.180] | 242 | NO DIFFERENCE DETECTED |  |
| BER-HH | H1a | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(OA category Cafe 2025, K_2025), min-base flag dropped); in... | 0.237 [-0.055, 0.516] | 197 | NO DIFFERENCE DETECTED |  |
| BER-HH | H1b | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(OA category Fast Food 2025, K_2025), min-base flag dropped... | -0.136 [-0.318, 0.094] | 197 | NO DIFFERENCE DETECTED |  |
| BER-HH | H1c | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(OA domain Sports and Recreation 2025, K_2025), min-base fl... | 0.165 [-0.080, 0.406] | 242 | NO DIFFERENCE DETECTED |  |
| BER-HH | H2 | sensitivity | Delta = theta_BER - theta_HH (oof_auc_logit; category OA at window start (42 common fixed features) => dK_W... | 0.073 [-0.012, 0.166] | 726 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |
| BER-HH | H3a | sensitivity | Delta = theta_BER - theta_HH (partial_spearman; partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), pivots 2021... | -0.007 [-0.193, 0.171] | 484 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |
| BER-HH | H3b | sensitivity | Delta = theta_BER - theta_HH (partial_spearman; partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(P)), pivots... | 0.031 [-0.154, 0.227] | 484 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |
| BER-HH | H3c | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(g(c)_W, dK_W), same window, W1-W3 pooled); independent blo... | 0.008 [-0.136, 0.164] | 726 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |

### Bezirk cluster bootstrap (§6.2; too few clusters for reliable coverage)

| City | Hyp | Role | Operationalisation | Estimate [95% CI] | n | Verdict | Flags |
|---|---|---|---|---|---|---|---|
| BER | H1 | sensitivity | category OA 2025 (44 common fixed features, flagged cells imputed in-fold) => K_2025 > 0; GroupKFold by spa... | 0.784 [0.688, 0.876] | 143 | SUPPORTED |  |
| BER | H1a | sensitivity | Spearman(OA category Cafe 2025, K_2025), min-base flag dropped | -0.249 [-0.478, -0.008] | 130 | SUPPORTED |  |
| BER | H1b | sensitivity | Spearman(OA category Fast Food 2025, K_2025), min-base flag dropped | 0.546 [0.424, 0.651] | 130 | SUPPORTED |  |
| BER | H1c | sensitivity | Spearman(OA domain Sports and Recreation 2025, K_2025), min-base flag dropped | 0.334 [0.153, 0.495] | 143 | CONTRADICTED |  |
| BER | H2 | sensitivity | category OA at window start (42 common fixed features) => dK_W > 0, W1-W3 pooled; GroupKFold by spatial block | 0.582 [0.521, 0.641] | 429 | SUPPORTED | ewr_2022_interpolated |
| BER | H3a | sensitivity | partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), pivots 2021 and 2023 pooled | 0.036 [-0.085, 0.191] | 286 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3b | sensitivity | partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(P)), pivots 2021 and 2023 pooled | -0.036 [-0.164, 0.057] | 286 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | H3c | sensitivity | Spearman(g(c)_W, dK_W), same window, W1-W3 pooled | 0.026 [-0.077, 0.129] | 429 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | N1 | sensitivity | H3a restricted to units with K_pivot above the city's median at the pivot (partial Spearman(g(c)_P, dK_F | ... | 0.152 [-0.017, 0.302] | 142 | NOT SIGNIFICANT | ewr_2022_interpolated |
| BER | N2 | sensitivity | partial Spearman(Delta r_P, dK_F | dK_P, K_pivot), r = ln((Cafe + 0.5) / (Fast Food + 0.5)); units passing ... | -0.010 [-0.156, 0.138] | 243 | NOT SIGNIFICANT | ewr_2022_interpolated |
| HH | H1 | sensitivity | category OA 2025 (44 common fixed features, flagged cells imputed in-fold) => K_2025 > 0; GroupKFold by spa... | 0.730 [0.562, 0.811] | 99 | SUPPORTED |  |
| HH | H1a | sensitivity | Spearman(OA category Cafe 2025, K_2025), min-base flag dropped | -0.487 [-0.691, -0.267] | 67 | SUPPORTED |  |
| HH | H1b | sensitivity | Spearman(OA category Fast Food 2025, K_2025), min-base flag dropped | 0.682 [0.566, 0.777] | 67 | SUPPORTED |  |
| HH | H1c | sensitivity | Spearman(OA domain Sports and Recreation 2025, K_2025), min-base flag dropped | 0.168 [-0.188, 0.535] | 99 | NOT SIGNIFICANT |  |
| HH | H2 | sensitivity | category OA at window start (42 common fixed features) => dK_W > 0, W1-W3 pooled; GroupKFold by spatial block | 0.509 [0.439, 0.569] | 297 | NOT SIGNIFICANT |  |
| HH | H3a | sensitivity | partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), pivots 2021 and 2023 pooled | 0.044 [-0.169, 0.306] | 198 | NOT SIGNIFICANT |  |
| HH | H3b | sensitivity | partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(P)), pivots 2021 and 2023 pooled | -0.067 [-0.201, 0.134] | 198 | NOT SIGNIFICANT |  |
| HH | H3c | sensitivity | Spearman(g(c)_W, dK_W), same window, W1-W3 pooled | 0.018 [-0.028, 0.075] | 297 | NOT SIGNIFICANT |  |
| HH | N1 | sensitivity | H3a restricted to units with K_pivot above the city's median at the pivot (partial Spearman(g(c)_P, dK_F | ... | 0.016 [-0.312, 0.367] | 98 | NOT SIGNIFICANT |  |
| HH | N2 | sensitivity | partial Spearman(Delta r_P, dK_F | dK_P, K_pivot), r = ln((Cafe + 0.5) / (Fast Food + 0.5)); units passing ... | 0.129 [0.002, 0.254] | 126 | CONTRADICTED |  |
| BER-HH | H1 | sensitivity | Delta = theta_BER - theta_HH (oof_auc_logit; category OA 2025 (44 common fixed features, flagged cells impu... | 0.054 [-0.084, 0.220] | 242 | NO DIFFERENCE DETECTED |  |
| BER-HH | H1a | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(OA category Cafe 2025, K_2025), min-base flag dropped); in... | 0.237 [-0.073, 0.574] | 197 | NO DIFFERENCE DETECTED |  |
| BER-HH | H1b | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(OA category Fast Food 2025, K_2025), min-base flag dropped... | -0.136 [-0.300, 0.012] | 197 | NO DIFFERENCE DETECTED |  |
| BER-HH | H1c | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(OA domain Sports and Recreation 2025, K_2025), min-base fl... | 0.165 [-0.244, 0.566] | 242 | NO DIFFERENCE DETECTED |  |
| BER-HH | H2 | sensitivity | Delta = theta_BER - theta_HH (oof_auc_logit; category OA at window start (42 common fixed features) => dK_W... | 0.073 [-0.014, 0.168] | 726 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |
| BER-HH | H3a | sensitivity | Delta = theta_BER - theta_HH (partial_spearman; partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), pivots 2021... | -0.007 [-0.287, 0.273] | 484 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |
| BER-HH | H3b | sensitivity | Delta = theta_BER - theta_HH (partial_spearman; partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(P)), pivots... | 0.031 [-0.205, 0.208] | 484 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |
| BER-HH | H3c | sensitivity | Delta = theta_BER - theta_HH (spearman; Spearman(g(c)_W, dK_W), same window, W1-W3 pooled); independent blo... | 0.008 [-0.113, 0.120] | 726 | NO DIFFERENCE DETECTED | ewr_2022_interpolated |

### Berlin BZR vs PGR (§6.5; point estimates only)

| City | Hyp | Role | Operationalisation | Estimate [95% CI] | n | Verdict | Flags |
|---|---|---|---|---|---|---|---|
| BER | H1a | sensitivity | Spearman(OA category Cafe 2025, K_2025), min-base flag dropped | -0.247 [–, –] | 57 | – |  |
| BER | H1b | sensitivity | Spearman(OA category Fast Food 2025, K_2025), min-base flag dropped | 0.562 [–, –] | 57 | – |  |
| BER | H1c | sensitivity | Spearman(OA domain Sports and Recreation 2025, K_2025), min-base flag dropped | 0.370 [–, –] | 58 | – |  |
| BER | H3c | sensitivity | Spearman(g(c)_W, dK_W), same window, W1-W3 pooled | 0.055 [–, –] | 174 | – | ewr_2022_interpolated |

### Moran's I of the H3 residuals (§6.2, #365 on the matched panel)

| City | Hyp | Where | n | Moran's I | p_sim | block-mean Moran's I | p_sim |
|---|---|---|---|---|---|---|---|
| BER | H3a | pivot 2021 | 143 | +0.180 | 0.002 | +0.151 | 0.062 |
| BER | H3b | pivot 2021 | 143 | +0.032 | 0.229 | +0.146 | 0.074 |
| BER | H3a | pivot 2023 | 143 | +0.077 | 0.066 | +0.087 | 0.148 |
| BER | H3b | pivot 2023 | 143 | +0.138 | 0.006 | +0.032 | 0.259 |
| BER | H3c | window 2019-2021 | 143 | +0.131 | 0.006 | +0.059 | 0.201 |
| BER | H3c | window 2021-2023 | 143 | +0.319 | 0.001 | +0.234 | 0.027 |
| BER | H3c | window 2023-2025 | 143 | +0.128 | 0.005 | +0.123 | 0.088 |
| HH | H3a | pivot 2021 | 99 | -0.007 | 0.467 | -0.127 | 0.266 |
| HH | H3b | pivot 2021 | 99 | +0.014 | 0.362 | -0.091 | 0.417 |
| HH | H3a | pivot 2023 | 99 | +0.046 | 0.185 | +0.012 | 0.338 |
| HH | H3b | pivot 2023 | 99 | +0.284 | 0.001 | +0.137 | 0.108 |
| HH | H3c | window 2019-2021 | 99 | +0.055 | 0.170 | -0.104 | 0.357 |
| HH | H3c | window 2021-2023 | 99 | +0.029 | 0.276 | -0.062 | 0.437 |
| HH | H3c | window 2023-2025 | 99 | +0.053 | 0.153 | -0.073 | 0.436 |

- **Berlin:** a block-mean Moran's I is significant at 5%, so the blocks are judged too small and the **G = 16 sensitivity is promoted** (§6.2); verdicts still come from G = 24.
- Hamburg: no block-mean Moran's I is significant at 5%.

G = 16 against G = 24 for the confirmatory rows (§6.2: G = 16 is promoted into the text; verdicts come from G = 24). The point estimate is identical; only the resampling unit changes. Compared on the same unadjusted scale (A5.1): rows where the unadjusted significance (p < 0.05) differs.

| City | Hyp | G = 24 verdict (BH) | G = 16 verdict (unadjusted) |
|---|---|---|---|
| BER | N1 | NO DATA (p_unadj –) | NOT SIGNIFICANT (p 0.0580) |
| HH | N2 | NOT SIGNIFICANT (p_unadj 0.1671) | CONTRADICTED (p 0.0270) |

### H1b robustness on the matched grain: fast food without döner/kebab-type outlets (R3, #400)

Same pre-registered rule as the per-city suite rows (`docs/epic-c/366-design-consult.md`, mapping `seed_fast_food_cuisine_map`), applied to each city's matched units with the matched panel's own estimator, block bootstrap and outcome K_2025. The 60% coverage gate is evaluated per city at its own city-wide coverage. No Berlin-Hamburg difference row is defined for this check, so each city is read on its own: a PASS in one city and a FAIL in the other is not a tested city difference, and it says nothing about how outlets of this format differ between the cities.

#### Berlin: H1b robustness check: fast food without döner/kebab-type outlets (R3)

H1b robustness check: fast food without döner/kebab-type outlets. We remove one food format, spit-roast meat (döner, dürüm, kebab, shawarma, gyros), identified from the OpenStreetMap `cuisine` tag, and re-estimate H1b. Cuisine is a food-type label on the outlet; it says nothing about who runs or visits it. Cuisine tagging grew from about 37% of fast-food outlets in 2010 to about 79% in 2026 and is not random, so the primary reading uses only snapshots with at least 60% coverage, and two bounds treat untagged outlets as all or none of this format. The H1b result does not change beyond the pre-registered tolerance when this format is removed. For matched Berlin (2025), this PASS is close to the tolerance: on the matched set d is −0.044 against a tolerance of 0.05; on each row's own areas (130 and 125) it is −0.062, and the bound that treats every untagged outlet as this format gives −0.073 (bounds are not gated). 5 of the 6 matched Berlin snapshots from 2021 to 2026 pass on the matched set; 2024 does not. The result is also sensitive to how broadly the format is defined: under a broader definition that also removes some outlets on the basis of a cuisine label rather than a food format, the change exceeds the pre-registered tolerance. The pre-registration rejected that broader definition before the run, because a cuisine label is not a food format, so the pre-registered result stands. This note describes a limit of the check, not a finding about any kind of outlet. This is a descriptive robustness check, not evidence of displacement or of any cause.

**Berlin matched**, evaluated at the H1 snapshot 2025.

Gated on the matched area set: the 125 areas valid in both rows (full n 130, without-format n 125; the without-format row loses areas whose reduced Gastronomy base falls below 10 outlets).

| rho_full (matched) | rho without (matched) | d (gated) | d (unmatched, not gated) | rho, all untagged = format | d (bound, not gated) | verdict |
|---|---|---|---|---|---|---|
| 0.528 | 0.484 | -0.044 | -0.062 | 0.456 | -0.073 | PASS |

Rule (fixed before the run, mapping commit 2932d7a8c; matched-set clarification fixed before the re-run): PASS needs the sign unchanged in the primary row and both bounds, abs(d) <= 0.05, and the primary CI still excluding 0 if rho_full's does, all on the matched set; abs(rho_full) < 0.05 is uninformative; a matched set below 80% of the full n is not comparable. The bound with no untagged outlet in this format equals the primary row by construction. A FAIL reads: H1b is sensitive to removing one food format.

Stability over the primary snapshots (cuisine-tag coverage at least 60%):

| Snapshot | Coverage | n tagged | n of this format | n matched | rho_full | rho without | d (gated) | d (unmatched) | rho, all untagged | verdict |
|---|---|---|---|---|---|---|---|---|---|---|
| 2021 | 74.8% | 1631 | 450 | 121 | 0.525 | 0.481 | -0.043 | -0.061 | 0.420 | PASS |
| 2022 | 76.1% | 1726 | 476 | 124 | 0.539 | 0.511 | -0.027 | -0.053 | 0.428 | PASS |
| 2023 | 77.7% | 1822 | 499 | 123 | 0.545 | 0.511 | -0.034 | -0.059 | 0.416 | PASS |
| 2024 | 78.1% | 1887 | 523 | 123 | 0.546 | 0.492 | -0.054 | -0.069 | 0.397 | FAIL |
| 2025 | 78.9% | 1992 | 561 | 125 | 0.528 | 0.484 | -0.044 | -0.062 | 0.456 | PASS |
| 2026 | 78.7% | 2076 | 606 | 129 | 0.536 | 0.525 | -0.010 | -0.027 | 0.466 | PASS |

Snapshots are read against the same K_2025 outcome. Earlier snapshots precede it by several years and the 2026 snapshot follows it, so the table shows how stable the gated change is, not predictive ordering; the verdict is taken at 2025 only. Tagging coverage and the matched areas also change between rows, so a change in d across snapshots is not a trend in this food format.

The 60% rule is applied literally: the lowest primary snapshot is 2021 (74.8%), so it counts as primary although it is close to the threshold; snapshots below 60% are descriptive only and are not interpreted.

The table lists only snapshots for which the panel's own area boundaries are available for each outlet. Outlet positions are assigned to the matched units through each city's own area boundaries; earlier positions were assigned to older boundaries, and re-allocating them would need area weights rather than outlet counts.

Spatial missingness (report only, no gate): Spearman rho between area-level cuisine-tag coverage and status, areas with at least 5 fast-food outlets, same area subset as H1b.

| Snapshot | rho | CI low | CI high | n areas |
|---|---|---|---|---|
| 2021 | 0.004 | -0.158 | 0.193 | 105 |
| 2022 | -0.025 | -0.164 | 0.128 | 109 |
| 2023 | -0.050 | -0.221 | 0.147 | 111 |
| 2024 | -0.048 | -0.224 | 0.148 | 112 |
| 2025 | 0.077 | -0.134 | 0.291 | 113 |
| 2026 | -0.002 | -0.205 | 0.200 | 115 |

#### Hamburg: H1b robustness check: fast food without döner/kebab-type outlets (R3)

H1b robustness check: fast food without döner/kebab-type outlets. We remove one food format, spit-roast meat (döner, dürüm, kebab, shawarma, gyros), identified from the OpenStreetMap `cuisine` tag, and re-estimate H1b. Cuisine is a food-type label on the outlet; it says nothing about who runs or visits it. Cuisine tagging grew from about 33% of fast-food outlets in 2010 to about 74% in 2026 and is not random, so the primary reading uses only snapshots with at least 60% coverage, and two bounds treat untagged outlets as all or none of this format. The H1b result changes by more than the pre-registered tolerance when this format is removed (H1b is sensitive to removing one food format). This is a descriptive robustness check, not evidence of displacement or of any cause.

Without this format the Hamburg association stays positive (rho 0.593 [0.405, 0.725], against 0.673 on the same 66 areas), but it is smaller by 0.080, more than the pre-registered tolerance of 0.05; 8 of the 12 primary snapshots give the same reading. The FAIL concerns the size of the association, not its direction, and it does not re-score H1b: the H1b verdict in §2 is read from the primary row, and the SUPPORTED entry for this row in the sensitivity table means only that the association without this format is still positive. The status measure here is the matched index K, built from unemployment, transfer receipt and child poverty (§1). Like any area index, K moves together with other characteristics of the same areas, so this check cannot say which of them the change relates to. The result says nothing about who runs, works at or visits these outlets, or about the people who live in these areas, and it is not a reading of any single area.

**Hamburg matched**, evaluated at the H1 snapshot 2025.

Gated on the matched area set: the 66 areas valid in both rows (full n 67, without-format n 66; the without-format row loses areas whose reduced Gastronomy base falls below 10 outlets).

| rho_full (matched) | rho without (matched) | d (gated) | d (unmatched, not gated) | rho, all untagged = format | d (bound, not gated) | verdict |
|---|---|---|---|---|---|---|
| 0.673 | 0.593 | -0.080 | -0.090 | 0.524 | -0.149 | FAIL |

Rule (fixed before the run, mapping commit 2932d7a8c; matched-set clarification fixed before the re-run): PASS needs the sign unchanged in the primary row and both bounds, abs(d) <= 0.05, and the primary CI still excluding 0 if rho_full's does, all on the matched set; abs(rho_full) < 0.05 is uninformative; a matched set below 80% of the full n is not comparable. The bound with no untagged outlet in this format equals the primary row by construction. Reasons: abs(d) > 0.05. A FAIL reads: H1b is sensitive to removing one food format.

Stability over the primary snapshots (cuisine-tag coverage at least 60%):

| Snapshot | Coverage | n tagged | n of this format | n matched | rho_full | rho without | d (gated) | d (unmatched) | rho, all untagged | verdict |
|---|---|---|---|---|---|---|---|---|---|---|
| 2015 | 60.9% | 354 | 63 | 58 | 0.488 | 0.467 | -0.021 | -0.038 | 0.436 | PASS |
| 2016 | 63.7% | 437 | 84 | 60 | 0.599 | 0.565 | -0.034 | -0.046 | 0.544 | PASS |
| 2017 | 62.5% | 493 | 90 | 61 | 0.661 | 0.636 | -0.025 | -0.025 | 0.592 | PASS |
| 2018 | 63.2% | 523 | 97 | 60 | 0.644 | 0.615 | -0.029 | -0.029 | 0.580 | PASS |
| 2019 | 63.7% | 559 | 109 | 61 | 0.689 | 0.638 | -0.051 | -0.051 | 0.601 | FAIL |
| 2020 | 69.5% | 621 | 148 | 63 | 0.697 | 0.641 | -0.056 | -0.070 | 0.614 | FAIL |
| 2021 | 70.9% | 664 | 160 | 65 | 0.699 | 0.620 | -0.080 | -0.093 | 0.573 | FAIL |
| 2022 | 73.9% | 673 | 170 | 65 | 0.700 | 0.633 | -0.067 | -0.080 | 0.564 | FAIL |
| 2023 | 75.1% | 695 | 175 | 65 | 0.661 | 0.608 | -0.052 | -0.068 | 0.600 | FAIL |
| 2024 | 74.3% | 723 | 178 | 65 | 0.669 | 0.595 | -0.075 | -0.089 | 0.554 | FAIL |
| 2025 | 73.7% | 752 | 190 | 66 | 0.673 | 0.593 | -0.080 | -0.090 | 0.524 | FAIL |
| 2026 | 73.9% | 807 | 206 | 67 | 0.681 | 0.605 | -0.076 | -0.083 | 0.550 | FAIL |

Snapshots are read against the same K_2025 outcome. Earlier snapshots precede it by several years and the 2026 snapshot follows it, so the table shows how stable the gated change is, not predictive ordering; the verdict is taken at 2025 only. Tagging coverage and the matched areas also change between rows, so a change in d across snapshots is not a trend in this food format.

The 60% rule is applied literally: the lowest primary snapshot is 2015 (60.9%), so it counts as primary although it is close to the threshold; snapshots below 60% are descriptive only and are not interpreted.

The table lists only snapshots for which the panel's own area boundaries are available for each outlet. Outlet positions are assigned to the matched units through each city's own area boundaries; earlier positions were assigned to older boundaries, and re-allocating them would need area weights rather than outlet counts.

Spatial missingness (report only, no gate): Spearman rho between area-level cuisine-tag coverage and status, areas with at least 5 fast-food outlets, same area subset as H1b.

| Snapshot | rho | CI low | CI high | n areas |
|---|---|---|---|---|
| 2015 | -0.227 | – | – | 42 |
| 2016 | -0.156 | – | – | 45 |
| 2017 | -0.025 | – | – | 46 |
| 2018 | -0.069 | – | – | 47 |
| 2019 | -0.063 | – | – | 46 |
| 2020 | 0.040 | – | – | 46 |
| 2021 | 0.076 | – | – | 46 |
| 2022 | 0.054 | – | – | 46 |
| 2023 | 0.112 | – | – | 45 |
| 2024 | 0.218 | – | – | 46 |
| 2025 | 0.245 | – | – | 46 |
| 2026 | 0.008 | – | – | 49 |

From 2021 to 2026, cuisine-tag coverage is higher in Stadtteile with a higher K, that is, more disadvantage (rho +0.01 to +0.25, 45 to 49 areas). No confidence interval is shown for these rows: these areas occupy too few blocks for the block bootstrap (fewer than 20, the pre-registered cluster floor). Differences in tagging between areas may therefore contribute to the FAIL; the check cannot separate them from differences in where outlets of this format actually are. The Hamburg rows rest on few areas (58 to 67 matched), so they are imprecise. None of this says anything about who runs, works at or visits these outlets.


## 6. Context (no verdict)

Hamburg S1 (children with a migration background) and S7 (school leaving), correlated **with K only** (D4):

| Indicator | Edition | ρ with K | n Stadtteile |
|---|---|---|---|
| S1 | 2019 | 0.905 | 99 |
| S7 | 2019 | 0.895 | 99 |
| S1 | 2021 | 0.906 | 99 |
| S7 | 2021 | 0.833 | 99 |
| S1 | 2023 | 0.888 | 99 |
| S7 | 2023 | 0.832 | 98 |
| S1 | 2025 | 0.862 | 99 |
| S7 | 2025 | 0.840 | 99 |

Share of each matched unit's population under protection in 2024 (§7.4, descriptive; no association with K, dK, OA or any N row is computed, R4):

| City | Units | Units with any protection | median | mean | 90th pct. |
|---|---|---|---|---|---|
| BER | 143 | 67 | 0.000 | 0.172 | 0.643 |
| HH | 99 | 21 | 0.000 | 0.083 | 0.367 |

City levels, population-weighted over the matched units (A4.3 with E8). Both use the same aggregation (weighted by total residents). The indicator definitions still differ (§3.2, R7), so the levels are shown per city with their definitions and are not ranked against each other. Both differ from the official headline figures (Hamburg: unweighted Gebiet mean; Berlin: PLR aggregate about 0.5 pp below the published S3).

| City / edition | U (%) | T\* / T (%) | Berlin S3 / core-3M T (%) | C (%) |
|---|---|---|---|---|
| BER/2019 | 4.01 | 15.07 | 12.33 | 26.43 |
| BER/2021 | 5.14 | 14.80 | 11.28 | 25.29 |
| BER/2023 | 4.49 | 13.91 | 10.83 | 23.15 |
| BER/2025 | 4.86 | 13.60 | 10.25 | 21.61 |
| HH/2019 | 3.02 | 10.36 | 10.36 | 18.55 |
| HH/2021 | 3.72 | 10.51 | 10.51 | 18.41 |
| HH/2023 | 3.69 | 10.57 | 10.57 | 18.68 |
| HH/2025 | 4.12 | 10.39 | 10.39 | 17.06 |

Hamburg T 2019 as published (R19-pub): 10.25 %.

Definitions: Berlin U = SGB II unemployed per resident 15 to the Regelaltersgrenze; T\* = SGB II and SGB XII recipients incl. the unemployed per resident; C = under-15s in SGB II households. Hamburg U = SGB II unemployed per resident 15–64; T = SGB II and AsylbLG recipients per resident; C = non-employable SGB II beneficiaries per under-15 (data checks §3, §4.1).

## 7. Disclosures

### 7.1 Shocks (§4.4, binding)

- **W1 (2018 → 2020):** pandemic onset. Unemployment rises from spring 2020, concentrated in
  gastronomy, retail and tourism jobs. That links the outcome to the POI basket through the labour
  market, not through neighbourhood change (P354 §3.4, W1 mechanism). Refugees who arrived in
  2015–16 continue to move from AsylbLG into SGB II after recognition. In Berlin this raises S3/S4;
  in Hamburg it moves people from AsylbLG to SGB II, both of which are inside S3.
- **W2 (2020 → 2022):** the bounce-back of pandemic unemployment. Ukrainian refugees arriving from
  March 2022 enter Hamburg T at arrival (AsylbLG is in S3 from 2019). At the 1 June 2022 switch
  (**Rechtskreiswechsel**) Hamburg T is unchanged, while U (and C, if S5 excludes AsylbLG) rise.
  Berlin U, T (non-unemployed recipients only) and C rise from June. Both cities' W2 absorb the
  arrivals; the asymmetry is in which indicator carries them and when within the window. This is a
  reason for the core-2 (and, conditionally, core-1U) sensitivity.
- **Accommodation sites (all windows, mainly W2/W3).** On 31.12.2022, 259 refugee-accommodation
  sites were in use in 170 of 856 Hamburg Gebiete, and 30 of the 37 Gebiete with negative Dynamik in
  2023 contain one (Bericht 2023, PDF pp. 12, 16). Their residents are in the Hamburg population
  counts. Because AsylbLG is in Hamburg T, an opening raises Hamburg K. In Berlin, AsylbLG is in no
  indicator, so registered residents of a new site lower Berlin K through the denominators until
  recognition. Under core-2 both cities show only the denominator effect. Whether residents of the
  Berlin arrival centre at Tegel are registered is unknown. Disclosed, not corrected.
- **W3 (2022 → 2024):** **Bürgergeld** (1 January 2023) widens SGB II access and raises the
  protected assets. **Wohngeld-Plus** (2023) moves some low-income households out of SGB II/XII
  into housing benefit, which lowers T and (depending on S5's scope) C. Both are city-wide, but their
  spatial incidence follows the existing low-income geography. Ukrainian refugee arrivals continue.
- Under rank statistics a uniform city-wide shift is harmless; a shift that follows the existing
  geography is not. Every H2/H3 row that pools windows says so. Per-window rows are reported as
  sensitivities. A city difference that appears only in W2 is flagged "coincides with the
  Rechtskreiswechsel asymmetry".

(Pre-registration §4.4, with the "Local sites" bullet replaced by A4 rev. 1 E9. The data checks
§3 found that Hamburg S5 excludes AsylbLG, so "U (and C) rise" in W2 is the operative case.)

### 7.2 Construct gaps (§3.2, binding)

1. **T differs in scope.** Berlin S3 excludes the unemployed and AsylbLG recipients. Hamburg S3
   includes all SGB II recipients and, from 2019, AsylbLG recipients. Hamburg T therefore loads more
   on refugee accommodation and overlaps more with U (gap 5).
2. **C differs in scope.** Berlin S4 counts SGB II only. Hamburg S5 counts "Mindestsicherung"; the
   data checks (§3) found its numerator is non-employable SGB II beneficiaries (Sozialgeld) under 15
   in every edition, so it excludes SGB XII and AsylbLG. Core-1U is therefore not triggered and the
   T-free construct is core-2.
3. **U denominators differ** (15 to the Regelaltersgrenze in Berlin vs 15–64 in Hamburg). Hamburg S4
   is SGB II only in every matched edition (data checks §3).
4. Because K is z-scored within each city, **it ranks units within a city**. A Berlin and a Hamburg
   unit with the same K are not equally disadvantaged.
5. **Hamburg K double-weights unemployment (gap 5)** under the core-3M sensitivity. The primary
   core-3H corrects it by re-basing Berlin T to all recipients, T\* = (count S3 + count S1) / all
   residents (§3.7).

**Residual differences after the T\* correction (binding disclosure, §3.7).** Berlin T\* counts SGB
II **and SGB XII** recipients, and no AsylbLG. Hamburg T counts SGB II **and AsylbLG** (from 2019),
and no SGB XII. So the U double weighting is gone, but the refugee channel (Hamburg) and the older
and disabled-persons channel (Berlin) remain. U and T\* now overlap in **both** cities in the same
way (the unemployed are in both), so the two cities' K weight unemployment alike.

### 7.3 Berlin population series (A4.1 with E5, binding)

Berlin populations for 31.12.2018 and 31.12.2020 are mapped from LOR 2019 to LOR 2021 by area share, not by population. About 10,100 residents (0.27 %) are assigned to two development sites that had no housing at either date, and are missing from the neighbouring areas where they lived. This shifts the weights inside 2 of 143 Bezirksregionen. Their totals including the two sites are unaffected. Sensitivity W24 uses 2024 populations throughout. Because 2024 populations also reflect real change since 2018 (new housing, refugee arrivals, ageing), a result that changes under W24 is not by itself evidence of the mapping error.

W24 measures fixed-composition change. It does not include population shifts between areas within a unit, which can be part of neighbourhood change (new-build gentrification).

### 7.4 Panels

- Berlin: 535 balanced PLRs (inhabited at 31.12.2018/2020/2022/2024, MSS S1/S3/S4 in 2021/2023/2025) in 143 Bezirksregionen.
- Hamburg: 849 Gebiete scored in all four editions in 99 Stadtteile. The 8 scored-2025 Gebiete outside the balanced panel: 1009, 13002, 14005, 4001, 43005, 53012, 6003, 74004 (10 ever scored: 10003, 1005, 1009, 13002, 14005, 4001, 43005, 53012, 6003, 74004). Gebiete enter or leave scoring by crossing the 300-resident threshold, typically through new-build or the opening or closing of accommodation (O3).
- Gebiete 39005 Lokstedt and 67012 Poppenbüttel are kept in the primary; their values are consistent with small-number effects in the published data (A4.3, O1).
- R19 fallback (s3_2022 or D3_2022 missing, published level kept): 0 Gebiete.

### 7.5 S3 base revised by the publisher (AsylbLG counting change, Bericht 2021)

Every Gebiet with |D3_E − (s_E − s_(E−3))| > 0.5 pp in 2022 or 2023 (A4 rev. 1 E3). The publisher documents a widened AsylbLG count from edition 2021 (Bericht 2021, PDF p. 8); the re-basing of the 2019/2020 values in D3_2022/D3_2023 is inferred from the annex. W2 is not claimed to be revision-free; it is untestable, with a clean start level. Values in % / pp.

| Gebiet | Δ 2022 | Δ 2023 | s3_2019 published | s3_2019_rev | W1 published | W1 revised | W2 | balanced |
|---|---|---|---|---|---|---|---|---|
| 2002 | -3.14 | -3.42 | 29.45 | 32.59 | -3.09 | -6.23 | -18.67 | yes |
| 6004 | -13.96 | -15.68 | 54.08 | 68.04 | +21.62 | +7.66 | -8.29 | yes |
| 7003 | — | -0.66 | 17.14 | 17.42 | +13.86 | +13.58 | -0.11 | yes |
| 9001 | -0.54 | — | 16.95 | 17.49 | -3.46 | -4.00 | +9.63 | yes |
| 11008 | -0.69 | — | 20.43 | 21.12 | -4.98 | -5.67 | +1.24 | yes |
| 12004 | -0.69 | -0.78 | 13.85 | 14.53 | +24.16 | +23.47 | -1.12 | yes |
| 13001 | -11.31 | -9.81 | 65.64 | 76.95 | +17.79 | +6.48 | +0.97 | yes |
| 16005 | -3.65 | -3.70 | 33.31 | 36.96 | +1.50 | -2.15 | -0.70 | yes |
| 23001 | -1.73 | — | 25.88 | 27.61 | -3.84 | -5.57 | -3.36 | yes |
| 25001 | -2.77 | -2.66 | 31.43 | 34.20 | +3.90 | +1.13 | +25.65 | yes |
| 25004 | -0.62 | — | 16.20 | 16.81 | -8.68 | -9.30 | -0.27 | yes |
| 25005 | -21.17 | -15.36 | 65.74 | 86.91 | +16.97 | -4.20 | +2.02 | yes |
| 25008 | -1.80 | -1.58 | 28.98 | 30.78 | +3.25 | +1.46 | -4.12 | yes |
| 25011 | -0.51 | — | 19.68 | 20.19 | -0.93 | -1.44 | -1.50 | yes |
| 27008 | -0.94 | -0.89 | 17.51 | 18.45 | +2.57 | +1.63 | -0.07 | yes |
| 28013 | -1.43 | -1.19 | 40.07 | 41.51 | +0.81 | -0.62 | +0.21 | yes |
| 29007 | -0.83 | -1.03 | 26.73 | 27.56 | -1.91 | -2.74 | -11.91 | yes |
| 33001 | -8.06 | -5.97 | 48.91 | 56.97 | +13.20 | +5.14 | -4.24 | yes |
| 39001 | -0.81 | -2.51 | 9.62 | 10.43 | +18.81 | +18.00 | -0.20 | yes |
| 41006 | -2.43 | -1.70 | 23.44 | 25.86 | +6.64 | +4.21 | +1.93 | yes |
| 42004 | — | -0.81 | 4.26 | 4.29 | +44.25 | +44.22 | -8.96 | yes |
| 43015 | -2.28 | -1.97 | 17.89 | 20.17 | +5.49 | +3.21 | -0.37 | yes |
| 46002 | -13.04 | -1.17 | 30.58 | 43.62 | -10.29 | -23.33 | +18.59 | yes |
| 46003 | -3.97 | -12.07 | 23.91 | 27.88 | +41.91 | +37.93 | -3.40 | yes |
| 47001 | -0.80 | -0.80 | 21.65 | 22.45 | +2.04 | +1.23 | -7.78 | yes |
| 48005 | -13.18 | -8.72 | 48.82 | 62.00 | -25.13 | -38.31 | -1.79 | yes |
| 49008 | -0.74 | -0.54 | 10.84 | 11.58 | +1.41 | +0.68 | -0.68 | yes |
| 50005 | -0.52 | — | 15.07 | 15.59 | -1.68 | -2.20 | +4.29 | yes |
| 54002 | -3.66 | -3.86 | 27.01 | 30.67 | +6.77 | +3.11 | -6.55 | yes |
| 56004 | +1.51 | — | 9.52 | 8.01 | -0.57 | +0.95 | -1.93 | yes |
| 56018 | -5.96 | -4.76 | 60.00 | 65.96 | +3.65 | -2.31 | +6.09 | yes |
| 58008 | -1.32 | -1.51 | 32.18 | 33.50 | +1.81 | +0.49 | -0.32 | yes |
| 58011 | -1.34 | -1.30 | 19.39 | 20.74 | +1.72 | +0.38 | +3.56 | yes |
| 60002 | -0.71 | -0.52 | 14.22 | 14.93 | +1.12 | +0.41 | +3.12 | yes |
| 60009 | -1.09 | -1.29 | 40.83 | 41.91 | -0.76 | -1.85 | +2.04 | yes |
| 62008 | -0.61 | -0.58 | 17.61 | 18.22 | +0.72 | +0.11 | -1.87 | yes |
| 63013 | -0.73 | -0.64 | 26.26 | 26.99 | -0.51 | -1.24 | -1.41 | yes |
| 68004 | -1.05 | — | 16.29 | 17.35 | -4.24 | -5.30 | -1.69 | yes |
| 72001 | -0.52 | -0.59 | 12.91 | 13.42 | +1.41 | +0.89 | -0.18 | yes |
| 73009 | -20.10 | -15.10 | 37.91 | 58.01 | +25.53 | +5.43 | -0.25 | yes |
| 74012 | -1.71 | — | 15.73 | 17.44 | -7.90 | -9.61 | -2.35 | yes |
| 74028 | -0.63 | — | 19.02 | 19.65 | +0.14 | -0.50 | +0.30 | yes |
| 74035 | -1.10 | -0.81 | 28.51 | 29.61 | +0.53 | -0.57 | +0.85 | yes |
| 75011 | -0.94 | — | 12.25 | 13.19 | +5.88 | +4.93 | +0.22 | yes |
| 76002 | — | -0.83 | 27.29 | 27.72 | +1.65 | +1.22 | +0.06 | yes |
| 76012 | -0.66 | — | 16.76 | 17.42 | -1.52 | -2.18 | -4.44 | yes |
| 76013 | — | -0.50 | 19.86 | 20.31 | +0.63 | +0.19 | -1.15 | yes |
| 77001 | — | -0.51 | 15.26 | 15.73 | -2.28 | -2.75 | +1.38 | yes |
| 84002 | -5.91 | -4.24 | 75.51 | 81.43 | -11.35 | -17.26 | -10.52 | yes |
| 88003 | -10.56 | -3.50 | 33.12 | 43.68 | +2.52 | -8.04 | +35.55 | yes |
| 89003 | -6.54 | -6.82 | 42.05 | 48.58 | +11.71 | +5.18 | -4.11 | yes |
| 92001 | -0.54 | — | 12.06 | 12.61 | +2.77 | +2.22 | -0.26 | yes |
| 94001 | — | -0.62 | 20.43 | 20.87 | +0.79 | +0.35 | +2.57 | yes |
| 94002 | -0.58 | -0.57 | 14.41 | 14.99 | +1.65 | +1.08 | +1.84 | yes |
| 97001 | -0.55 | — | 18.92 | 19.48 | +3.12 | +2.56 | +2.30 | yes |
| 101003 | -15.08 | -15.85 | 60.28 | 75.36 | +24.89 | +9.82 | -7.33 | yes |
| 103001 | -3.46 | -3.09 | 28.70 | 32.16 | -3.26 | -6.72 | +6.79 | yes |
| 107010 | -1.52 | -1.09 | 32.84 | 34.35 | -1.94 | -3.46 | +4.54 | yes |

### 7.6 Multiplicity and exploratory rows

397 non-confirmatory rows carry a verdict (secondary, sensitivity, exploratory); at α = 0.05 about 20 would be significant by chance alone; 93 are significant (uncorrected).

Significant under BH but not under Holm ("significant at FDR 5%; not at family-wise 5%"): BER H1a, BER H2.

### 7.7 What E1c must not claim (§10 with A4 rev. 1 E8, binding)

- "The cities differ in how gentrification works." (DIFFERS is about an association on a
  harmonised construct; §6.3.)
- "The cities are the same." (Never; at most "no difference detected", with the MDD.)
- Anything about displacement, "pressure" or protection-zone effects (#358, §7.4).
- Cross-city comparisons of OA levels or K levels (§2.4, §3.2.4).
- That Hamburg migration background or school leaving explain any result (context only, no test;
  no S1/S7 × OA correlation exists, D4).
- **N2 is not an early-warning or investment signal** (D5a). N2 is never worded as "fewer fast-food
  outlets".
- N1 results are never about "gentrifying areas" (D7).
- A city difference that fails the robust-DIFFERS rule (§6.3, D1), or an AUC difference involving
  a below-chance city (D6), stated as a city difference.
- Which city has more unemployment, transfer receipt or child poverty, from the matched U/T/C levels
  (definitions differ, §3.2) (A4 rev. 1 E8).
- Every P354 §9 item.

### 7.8 Deviations and implementation readings

**Amendment 5 (post-results-generation, pre-interpretation; binding).** It was written after the first binding run (reference result CSV at commit 13d9f3ff) existed. A5.1 redefines the six verdict-defined flip flags: a sign change (AUC rows: AUC − 0.5; X8: Δ) or a difference in unadjusted significance, both sides unadjusted; a sign change between two non-significant estimates is labelled "sign unstable around zero"; `maup_flip`, `mapping_driven` and `popgrowth_driven` stay sign-only. A5.2 reads the ≥ 5,000 condition of the statement rule as BH over that panel's 8 X8 rows (NO DATA not in m). Rows whose flags, statement-rule outcome, family or verdict changed against the reference, before → after, generated from the two CSVs, follow the reading-3 disclosure. Since the #374 data correction the list compares the last pre-correction run (commit 8215450ee) with the reference, so it shows A5 alone; the #374 changes are listed after it.

**Reading-3 disclosure (A5 F2), generated.** Amendment 5 states that A5.1 removes `small_units_flip` / `core2_flip` from Berlin H2, the row reading 3 described as "not significant after BH, sensitivities significant unadjusted". In this run `small_units_flip` and `core2_flip` remain: the primary is SUPPORTED (p_unadj 0.0130, p_BH 0.0256), while ge5000 p_unadj 0.1051 (NOT SIGNIFICANT); core2 p_unadj 0.9175 (NOT SIGNIFICANT). That is a difference in unadjusted significance, which A5.1 flags. The reading-3 description was taken from a low-B debug run (B = 29), in which this primary was NOT SIGNIFICANT after BH; it does not describe the binding B = 1999 run. Corrected in the Amendment 5 correction note (2026-11-05): A5.1 is unchanged and both flags stand. The B = 29 outputs were not retained; the description rests on the DE's record (metadata `run/disclosures/debug_runs`).

| City | Hyp | Row | Flags removed | Flags added | Other change | Cause |
|---|---|---|---|---|---|---|
| BER | H3a | partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), pivots 2021 and 202... | – | w24_weight_sensitive | – | A5.1 |
| BER | N2 | partial Spearman(Delta r_P, dK_F | dK_P, K_pivot), r = ln((Cafe + 0... | – | w24_weight_sensitive | – | A5.1 |
| HH | H2 | category OA at window start (42 common fixed features) => dK_W > 0,... | – | small_units_flip | – | A5.1 |
| HH | H3a | partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), pivots 2021 and 202... | – | small_units_flip | – | A5.1 |
| HH | H3c | Spearman(g(c)_W, dK_W), same window, W1-W3 pooled | – | small_units_flip | – | A5.1 |
| HH | N1 | H3a restricted to units with K_pivot above the city's median at the... | small_units_flip | core2_flip | – | A5.1 |
| HH | N3 | partial Spearman(Wg(c)_P, dK_F | g(c)_P, dK_P, K_pivot); W = row-st... | – | small_units_flip | – | A5.1 |
| BER-HH | H1 | Delta = theta_BER - theta_HH (oof_auc_logit; category OA 2025 (44 c... | maup_flip | small_units_flip | – | A5.1, review 1 (§6.5 not comparable) |
| BER-HH | H2 | Delta = theta_BER - theta_HH (oof_auc_logit; category OA at window ... | – | core2_flip | – | A5.1 |
| BER-HH | H3a | Delta = theta_BER - theta_HH (partial_spearman; partial Spearman(g(... | – | core2_flip, small_units_flip | – | A5.1 |
| BER-HH | H3b | Delta = theta_BER - theta_HH (partial_spearman; partial Spearman(dK... | – | small_units_flip | – | A5.1 |
| BER-HH | H3c | Delta = theta_BER - theta_HH (spearman; Spearman(g(c)_W, dK_W), sam... | – | core3m_flip, w24_weight_sensitive | – | A5.1 |
| BER | H2 | H2 window 2019-2021 only | ewr_2022_interpolated | – | – | review 4 (band-year bookkeeping) |
| BER | H3c | H3c window 2019-2021 only | ewr_2022_interpolated | – | – | review 4 (band-year bookkeeping) |
| BER | H3a | H3a primary without the 15 units in the top decile of OSM total-POI... | – | ewr_2022_interpolated | – | review 4 (band-year bookkeeping) |
| BER | H3b | H3b primary without the 15 units in the top decile of OSM total-POI... | – | ewr_2022_interpolated | – | review 4 (band-year bookkeeping) |
| BER | H3c | H3c primary without the 15 units in the top decile of OSM total-POI... | – | ewr_2022_interpolated | – | review 4 (band-year bookkeeping) |
| BER | H3a | H3a primary without the 15 units in the top decile of population gr... | – | ewr_2022_interpolated | – | review 4 (band-year bookkeeping) |
| BER | H3b | H3b primary without the 15 units in the top decile of population gr... | – | ewr_2022_interpolated | – | review 4 (band-year bookkeeping) |
| BER | H3c | H3c primary without the 15 units in the top decile of population gr... | – | ewr_2022_interpolated | – | review 4 (band-year bookkeeping) |
| BER-HH | N1 | Delta = theta_BER - theta_HH (partial_spearman; H3a restricted to u... | – | ewr_2022_interpolated | – | review 4 (band-year bookkeeping) |
| BER-HH | N2 | Delta = theta_BER - theta_HH (partial_spearman; partial Spearman(De... | – | ewr_2022_interpolated | – | review 4 (band-year bookkeeping) |
| BER-HH | N3 | Delta = theta_BER - theta_HH (partial_spearman; partial Spearman(Wg... | – | ewr_2022_interpolated | – | review 4 (band-year bookkeeping) |
| BER-HH | H2 | Delta = theta_BER - theta_HH (oof_auc_logit; H2 window 2021-2023 on... | – | ewr_2022_interpolated | – | review 4 (band-year bookkeeping) |
| BER-HH | H2 | Delta = theta_BER - theta_HH (oof_auc_logit; H2 window 2023-2025 on... | – | ewr_2022_interpolated | – | review 4 (band-year bookkeeping) |
| BER-HH | H3c | Delta = theta_BER - theta_HH (spearman; H3c window 2021-2023 only);... | – | ewr_2022_interpolated | – | review 4 (band-year bookkeeping) |
| BER-HH | H3c | Delta = theta_BER - theta_HH (spearman; H3c window 2023-2025 only);... | – | ewr_2022_interpolated | – | review 4 (band-year bookkeeping) |
| BER-HH | H2 | [k16] Delta = theta_BER - theta_HH (oof_auc_logit; category OA at w... | – | ewr_2022_interpolated | – | review 4 (band-year bookkeeping) |
| BER-HH | H3a | [k16] Delta = theta_BER - theta_HH (partial_spearman; partial Spear... | – | ewr_2022_interpolated | – | review 4 (band-year bookkeeping) |
| BER-HH | H3b | [k16] Delta = theta_BER - theta_HH (partial_spearman; partial Spear... | – | ewr_2022_interpolated | – | review 4 (band-year bookkeeping) |
| BER-HH | H3c | [k16] Delta = theta_BER - theta_HH (spearman; Spearman(g(c)_W, dK_W... | – | ewr_2022_interpolated | – | review 4 (band-year bookkeeping) |
| BER-HH | H2 | [k36] Delta = theta_BER - theta_HH (oof_auc_logit; category OA at w... | – | ewr_2022_interpolated | – | review 4 (band-year bookkeeping) |
| BER-HH | H3a | [k36] Delta = theta_BER - theta_HH (partial_spearman; partial Spear... | – | ewr_2022_interpolated | – | review 4 (band-year bookkeeping) |
| BER-HH | H3b | [k36] Delta = theta_BER - theta_HH (partial_spearman; partial Spear... | – | ewr_2022_interpolated | – | review 4 (band-year bookkeeping) |
| BER-HH | H3c | [k36] Delta = theta_BER - theta_HH (spearman; Spearman(g(c)_W, dK_W... | – | ewr_2022_interpolated | – | review 4 (band-year bookkeeping) |
| BER-HH | H2 | [iid] Delta = theta_BER - theta_HH (oof_auc_logit; category OA at w... | – | ewr_2022_interpolated | – | review 4 (band-year bookkeeping) |
| BER-HH | H3a | [iid] Delta = theta_BER - theta_HH (partial_spearman; partial Spear... | – | ewr_2022_interpolated | – | review 4 (band-year bookkeeping) |
| BER-HH | H3b | [iid] Delta = theta_BER - theta_HH (partial_spearman; partial Spear... | – | ewr_2022_interpolated | – | review 4 (band-year bookkeeping) |
| BER-HH | H3c | [iid] Delta = theta_BER - theta_HH (spearman; Spearman(g(c)_W, dK_W... | – | ewr_2022_interpolated | – | review 4 (band-year bookkeeping) |
| BER-HH | H2 | [bezirk] Delta = theta_BER - theta_HH (oof_auc_logit; category OA a... | – | ewr_2022_interpolated | – | review 4 (band-year bookkeeping) |
| BER-HH | H3a | [bezirk] Delta = theta_BER - theta_HH (partial_spearman; partial Sp... | – | ewr_2022_interpolated | – | review 4 (band-year bookkeeping) |
| BER-HH | H3b | [bezirk] Delta = theta_BER - theta_HH (partial_spearman; partial Sp... | – | ewr_2022_interpolated | – | review 4 (band-year bookkeeping) |
| BER-HH | H3c | [bezirk] Delta = theta_BER - theta_HH (spearman; Spearman(g(c)_W, d... | – | ewr_2022_interpolated | – | review 4 (band-year bookkeeping) |
| BER-HH | H1 | [ge5000] Delta = theta_BER - theta_HH (oof_auc_logit; category OA 2... | – | – | none/NO DIFFERENCE DETECTED → X8_ge5000/NO DIFFERENCE DETECTED | A5.2 |
| BER-HH | H1a | [ge5000] Delta = theta_BER - theta_HH (spearman; Spearman(OA catego... | – | – | none/NO DIFFERENCE DETECTED → X8_ge5000/NO DIFFERENCE DETECTED | A5.2 |
| BER-HH | H1b | [ge5000] Delta = theta_BER - theta_HH (spearman; Spearman(OA catego... | – | – | none/NO DIFFERENCE DETECTED → X8_ge5000/NO DIFFERENCE DETECTED | A5.2 |
| BER-HH | H1c | [ge5000] Delta = theta_BER - theta_HH (spearman; Spearman(OA domain... | – | – | none/NO DIFFERENCE DETECTED → X8_ge5000/NO DIFFERENCE DETECTED | A5.2 |
| BER-HH | H2 | [ge5000] Delta = theta_BER - theta_HH (oof_auc_logit; category OA a... | – | – | none/NO DIFFERENCE DETECTED → X8_ge5000/NO DIFFERENCE DETECTED | A5.2 |
| BER-HH | H3a | [ge5000] Delta = theta_BER - theta_HH (partial_spearman; partial Sp... | – | – | none/NO DIFFERENCE DETECTED → X8_ge5000/NO DIFFERENCE DETECTED | A5.2 |
| BER-HH | H3b | [ge5000] Delta = theta_BER - theta_HH (partial_spearman; partial Sp... | – | – | none/NO DIFFERENCE DETECTED → X8_ge5000/NO DIFFERENCE DETECTED | A5.2 |
| BER-HH | H3c | [ge5000] Delta = theta_BER - theta_HH (spearman; Spearman(g(c)_W, d... | – | – | none/NO DIFFERENCE DETECTED → X8_ge5000/NO DIFFERENCE DETECTED | A5.2 |
| BER | H3c | [PGR] Spearman(g(c)_W, dK_W), same window, W1-W3 pooled | – | ewr_2022_interpolated | – | review 4 (band-year bookkeeping) |

52 rows changed; reference rows without a counterpart: 0. Review-finding causes (1: MAUP not comparable; 4: `ewr_2022_interpolated` bookkeeping; 5: cluster floor 20 for G = 36 and iid) are code-review corrections, listed for completeness.

**Data correction #374 (post-results, 2026-12; no rule changed).** Hamburg Gebiet 106001 lies outside every Stadtteil and outside the city (a placeholder rectangle near Quickborn in the LGV Gebiet layer); a nearest-centroid fallback had assigned it to Schnelsen, so its OSM POIs (200 / 231 / 449 / 458 in 2019 / 2021 / 2023 / 2025) entered Schnelsen's stocks and the Hamburg city totals. Since #374 the Gebiet → Stadtteil edge follows the Gebiet-code prefix, and 106001 is unassigned and excluded from Hamburg POI stocks and city totals. This restores §5 (stocks summed from all children in the unit polygon); the pre-registration log records it as a data correction, not an amendment. 106001 is not scored in any Sozialmonitoring edition and was never a balanced child. Rows whose n, estimate, CI, p, verdict, Holds? or flags changed against the last pre-correction run (result CSV at commit 8215450ee), before → after, generated from the two CSVs:

| City | Hyp | Role | Row | Cluster | Estimate | CI low | CI high | Verdict | Flags |
|---|---|---|---|---|---|---|---|---|---|
| HH | H1 | primary | category OA 2025 (44 common fixed features, flagged cells... | spatial_block_k24 | 0.754286 → 0.730204 | 0.646094 → 0.615693 | 0.844152 → 0.821246 | – | – |
| HH | H1a | primary | Spearman(OA category Cafe 2025, K_2025), min-base flag dr... | spatial_block_k24 | -0.485552 → -0.486510 | – | -0.190106 → -0.191125 | – | – |
| HH | H2 | primary | category OA at window start (42 common fixed features) =>... | spatial_block_k24 | 0.508481 → 0.509025 | 0.429739 → 0.426877 | 0.574903 → 0.573512 | – | – |
| HH | H3a | primary | partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), pivots 20... | spatial_block_k24 | 0.047596 → 0.043589 | -0.115959 → -0.117772 | 0.221804 → 0.218629 | – | +maup_flip |
| HH | H3b | primary | partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(P)), pivo... | spatial_block_k24 | -0.070705 → -0.067426 | -0.236121 → -0.233754 | 0.100059 → 0.104575 | – | – |
| HH | H3c | primary | Spearman(g(c)_W, dK_W), same window, W1-W3 pooled | spatial_block_k24 | 0.020383 → 0.018019 | -0.089519 → -0.095091 | 0.144491 → 0.143715 | – | – |
| HH | N1 | primary | H3a restricted to units with K_pivot above the city's med... | spatial_block_k24 | 0.013637 → 0.015531 | -0.200816 → -0.198279 | 0.235249 → 0.238570 | – | – |
| HH | N2 | primary | partial Spearman(Delta r_P, dK_F | dK_P, K_pivot), r = ln... | spatial_block_k24 | 0.130482 → 0.129051 | -0.051115 → -0.055095 | 0.309808 → 0.307230 | – | – |
| HH | N3 | exploratory | partial Spearman(Wg(c)_P, dK_F | g(c)_P, dK_P, K_pivot); ... | spatial_block_k24 | -0.054602 → -0.051575 | -0.213538 → -0.211734 | 0.114081 → 0.114486 | – | – |
| BER-HH | H1 | interaction | Delta = theta_BER - theta_HH (oof_auc_logit; category OA ... | spatial_block_k24 | 0.030051 → 0.054133 | -0.098578 → -0.075792 | 0.160324 → 0.190341 | – | +core2_flip |
| BER-HH | H1a | interaction | Delta = theta_BER - theta_HH (spearman; Spearman(OA categ... | spatial_block_k24 | 0.236375 → 0.237333 | – | 0.528500 → 0.528519 | – | – |
| BER-HH | H2 | interaction | Delta = theta_BER - theta_HH (oof_auc_logit; category OA ... | spatial_block_k24 | 0.073896 → 0.073352 | -0.018152 → -0.020173 | 0.175167 → 0.174152 | – | – |
| BER-HH | H3a | interaction | Delta = theta_BER - theta_HH (partial_spearman; partial S... | spatial_block_k24 | -0.011460 → -0.007453 | -0.229676 → -0.229550 | 0.189455 → 0.192385 | – | +maup_flip |
| BER-HH | H3b | interaction | Delta = theta_BER - theta_HH (partial_spearman; partial S... | spatial_block_k24 | 0.034274 → 0.030994 | -0.181274 → -0.184310 | 0.241427 → 0.241802 | – | – |
| BER-HH | H3c | interaction | Delta = theta_BER - theta_HH (spearman; Spearman(g(c)_W, ... | spatial_block_k24 | 0.005623 → 0.007987 | -0.147322 → -0.147685 | 0.153103 → 0.155983 | – | – |
| BER | H1b | sensitivity | Fast Food without döner/kebab-type outlets (robustness, R3) | spatial_block_k24 | – | – | – | – | row not in the reference |
| HH | H1 | secondary | domain-level OA 2025 (common domains) => K_2025 > 0 | spatial_block_k24 | 0.521224 → 0.531020 | 0.436636 → 0.447349 | 0.603674 → 0.613238 | – | – |
| HH | H1 | secondary | commercial-only category OA (4 commercial domains, common... | spatial_block_k24 | 0.722653 → 0.709184 | 0.636352 → 0.613302 | 0.791072 → 0.782131 | – | – |
| HH | H1 | sensitivity | category OA + one base indicator per domain (A1.1 (i)) | spatial_block_k24 | 0.760408 → 0.749796 | 0.650735 → 0.639238 | 0.857998 → 0.846893 | – | – |
| HH | H1a | sensitivity | Spearman(Gastronomy|Cafe POIs per 1,000 residents (31.12.... | spatial_block_k24 | -0.145551 → -0.145539 | – | 0.064356 → 0.063052 | – | – |
| HH | H1b | sensitivity | Spearman(Gastronomy|Fast Food POIs per 1,000 residents (3... | spatial_block_k24 | 0.207118 → 0.207739 | 0.012444 → 0.013969 | 0.374312 → 0.376554 | – | – |
| HH | H1c | sensitivity | Spearman(Sports and Recreation POIs per 1,000 residents (... | spatial_block_k24 | 0.116423 → 0.117068 | -0.116599 → -0.113268 | 0.327105 → 0.326188 | – | – |
| HH | H1b | sensitivity | Fast Food without döner/kebab-type outlets (robustness, R3) | spatial_block_k24 | – | – | – | – | row not in the reference |
| HH | H2 | secondary | domain-level OA at window start (common domains) => dK_W > 0 | spatial_block_k24 | 0.477506 → 0.479773 | 0.425964 → 0.427310 | 0.536930 → 0.541989 | – | – |
| HH | H2 | sensitivity | category OA + one base indicator per domain (A1.1 (i)) | spatial_block_k24 | 0.527891 → 0.529252 | 0.456529 → 0.454860 | 0.586250 → 0.588434 | – | – |
| HH | H2 | secondary | H2 incremental: delta AUC of (K at window start + categor... | spatial_block_k24 | -0.050658 → -0.048980 | -0.149973 → -0.153907 | 0.025888 → 0.029867 | – | – |
| HH | H2 | exploratory | directional continuity: Spearman(OA basket of the 4 comme... | spatial_block_k24 | -0.078278 → -0.078567 | -0.175749 → -0.176492 | 0.015970 → 0.016943 | – | – |
| HH | H2 | sensitivity | H2 window 2019-2021 only | spatial_block_k24 | 0.547054 → 0.551964 | 0.460799 → 0.461439 | 0.627407 → 0.636201 | – | – |
| HH | H2 | sensitivity | H2 window 2021-2023 only | spatial_block_k24 | 0.471405 → 0.470997 | 0.329931 → 0.326001 | 0.616115 → 0.615045 | – | – |
| HH | H2 | sensitivity | H2 window 2023-2025 only | spatial_block_k24 | 0.518412 → 0.520458 | 0.406498 → 0.410946 | 0.626414 → 0.626445 | – | – |
| HH | H3a | sensitivity | H3a with the alternative level control (window_start) | spatial_block_k24 | 0.049751 → 0.045940 | -0.115455 → -0.116279 | 0.225775 → 0.219954 | – | – |
| HH | H3a | sensitivity | H3a at pivot 2021 only | spatial_block_k24 | 0.025158 → 0.015365 | -0.200219 → -0.204377 | 0.289815 → 0.270877 | – | – |
| HH | H3a | sensitivity | H3a at pivot 2023 only | spatial_block_k24 | 0.054272 → 0.049288 | -0.123925 → -0.122836 | 0.218459 → 0.220305 | – | – |
| HH | H3a | sensitivity | pivot difference: rho(pivot 2023) - rho(pivot 2021) (P354... | spatial_block_k24 | 0.029115 → 0.033922 | -0.257814 → -0.235555 | 0.278678 → 0.277226 | – | – |
| HH | H3a | secondary | H3a with total-share growth of all POIs (continuity with ... | spatial_block_k24 | -0.082271 → -0.082303 | -0.213583 → -0.214692 | 0.066170 → 0.069541 | – | – |
| HH | H3a | secondary | H3a with OA-basket change (mean OA of the 4 commercial do... | spatial_block_k24 | 0.062381 → 0.058248 | -0.035408 → -0.039241 | 0.153247 → 0.150217 | – | – |
| HH | H3a | exploratory | H3a with café-growth cross-lag, g(café C5 share) (P354 R4) | spatial_block_k24 | 0.020901 → 0.019862 | -0.138577 → -0.136445 | 0.181472 → 0.176777 | – | – |
| HH | H3b | sensitivity | H3b with the alternative level control (pivot) | spatial_block_k24 | -0.052483 → -0.049551 | -0.224004 → -0.221113 | 0.120867 → 0.124243 | – | – |
| HH | H3b | sensitivity | H3b at pivot 2021 only | spatial_block_k24 | 0.006693 → 0.012118 | -0.184851 → -0.182931 | 0.198957 → 0.215064 | – | – |
| HH | H3b | sensitivity | H3b at pivot 2023 only | spatial_block_k24 | -0.238704 → -0.237917 | -0.469844 → -0.468738 | 0.000136 → -0.001072 | NOT SIGNIFICANT → SUPPORTED | – |
| HH | H3b | sensitivity | pivot difference: rho(pivot 2023) - rho(pivot 2021) (P354... | spatial_block_k24 | -0.245398 → -0.250035 | -0.532032 → -0.545572 | 0.026639 → 0.016111 | – | – |
| HH | H3b | secondary | H3b with total-share growth of all POIs (continuity with ... | spatial_block_k24 | -0.059347 → -0.069971 | -0.220672 → -0.222913 | 0.110262 → 0.090561 | – | – |
| HH | H3b | secondary | H3b with OA-basket change (mean OA of the 4 commercial do... | spatial_block_k24 | -0.034163 → -0.018074 | -0.220291 → -0.188582 | 0.156618 → 0.167111 | – | – |
| HH | H3b | exploratory | H3b with café-growth cross-lag, g(café C5 share) (P354 R4) | spatial_block_k24 | -0.039581 → -0.060026 | -0.171660 → -0.194864 | 0.095824 → 0.077393 | – | – |
| HH | H3c | secondary | H3c with total-share growth | spatial_block_k24 | -0.093595 → -0.094251 | -0.196025 → -0.198401 | 0.015312 → 0.014785 | – | – |
| HH | H3c | secondary | H3c with OA-basket change | spatial_block_k24 | 0.087940 → 0.082233 | 0.002825 → -0.000283 | 0.171844 → 0.162004 | CONTRADICTED → NOT SIGNIFICANT | – |
| HH | H3c | sensitivity | H3c window 2019-2021 only | spatial_block_k24 | 0.165252 → 0.154584 | -0.086586 → -0.096801 | 0.421760 → 0.415782 | – | – |
| HH | H3c | sensitivity | H3c window 2021-2023 only | spatial_block_k24 | -0.104780 → -0.088750 | -0.256015 → -0.237575 | 0.038425 → 0.056743 | – | – |
| HH | H3c | sensitivity | H3c window 2023-2025 only | spatial_block_k24 | 0.053094 → 0.054065 | -0.192086 → -0.189688 | 0.295020 → 0.294340 | – | – |
| HH | N1 | exploratory | stratum difference rho(K_pivot above median) - rho(below)... | spatial_block_k24 | -0.083214 → -0.079023 | -0.355221 → -0.355578 | 0.143989 → 0.147260 | – | – |
| HH | N2 | secondary | N2 component: partial Spearman(g(café share within Gastro... | spatial_block_k24 | 0.109903 → 0.109061 | -0.041478 → -0.041761 | 0.283260 → 0.282632 | – | – |
| HH | N2 | secondary | N2 component: partial Spearman(g(fast-food share within G... | spatial_block_k24 | -0.086012 → -0.084635 | -0.233114 → -0.230162 | 0.087151 → 0.085686 | – | – |
| HH | H3a | sensitivity | H3a primary without the 10 units in the top decile of OSM... | spatial_block_k24 | 0.067890 → 0.064947 | -0.104650 → -0.107393 | 0.255244 → 0.251878 | – | – |
| HH | H3b | sensitivity | H3b primary without the 10 units in the top decile of OSM... | spatial_block_k24 | -0.030899 → -0.031295 | -0.187100 → -0.191476 | 0.126198 → 0.128767 | – | – |
| HH | H3c | sensitivity | H3c primary without the 10 units in the top decile of OSM... | spatial_block_k24 | 0.005708 → 0.002232 | -0.119332 → -0.125169 | 0.129383 → 0.130032 | – | – |
| HH | H3a | sensitivity | H3a primary without the 10 units in the top decile of pop... | spatial_block_k24 | 0.051307 → 0.048693 | -0.129261 → -0.132888 | 0.240640 → 0.237883 | – | – |
| HH | H3b | sensitivity | H3b primary without the 10 units in the top decile of pop... | spatial_block_k24 | -0.061286 → -0.061079 | -0.243495 → -0.244911 | 0.120556 → 0.123288 | – | – |
| HH | H3c | sensitivity | H3c primary without the 10 units in the top decile of pop... | spatial_block_k24 | 0.008710 → 0.005770 | -0.106520 → -0.110747 | 0.140198 → 0.138417 | – | – |
| BER-HH | N2 | exploratory | Delta = theta_BER - theta_HH (partial_spearman; partial S... | spatial_block_k24 | -0.140484 → -0.139053 | -0.373131 → -0.370474 | 0.086643 → 0.088470 | – | – |
| BER-HH | N3 | exploratory | Delta = theta_BER - theta_HH (partial_spearman; partial S... | spatial_block_k24 | 0.036000 → 0.032973 | -0.162225 → -0.163376 | 0.240180 → 0.237775 | – | – |
| BER-HH | H2 | exploratory | Delta = theta_BER - theta_HH (oof_auc_logit; H2 window 20... | spatial_block_k24 | -0.124414 → -0.129324 | -0.264068 → -0.269831 | 0.005511 → 0.002143 | – | – |
| BER-HH | H2 | exploratory | Delta = theta_BER - theta_HH (oof_auc_logit; H2 window 20... | spatial_block_k24 | 0.271256 → 0.271665 | 0.110852 → 0.109448 | 0.439503 → 0.440944 | – | – |
| BER-HH | H2 | exploratory | Delta = theta_BER - theta_HH (oof_auc_logit; H2 window 20... | spatial_block_k24 | 0.017819 → 0.015774 | -0.120856 → -0.120546 | 0.158484 → 0.158538 | – | – |
| BER-HH | H3c | exploratory | Delta = theta_BER - theta_HH (spearman; H3c window 2019-2... | spatial_block_k24 | -0.105443 → -0.094775 | -0.375947 → -0.372953 | 0.172745 → 0.179289 | – | – |
| BER-HH | H3c | exploratory | Delta = theta_BER - theta_HH (spearman; H3c window 2021-2... | spatial_block_k24 | 0.106988 → 0.090958 | -0.115751 → -0.130096 | 0.361648 → 0.345555 | – | – |
| BER-HH | H3c | exploratory | Delta = theta_BER - theta_HH (spearman; H3c window 2023-2... | spatial_block_k24 | -0.023568 → -0.024540 | -0.351307 → -0.350657 | 0.291539 → 0.288463 | – | – |
| HH | H1 | sensitivity | [k16] category OA 2025 (44 common fixed features, flagged... | spatial_block_k16 | 0.754286 → 0.730204 | 0.627539 → 0.592232 | 0.849678 → 0.825987 | – | – |
| HH | H1a | sensitivity | [k16] Spearman(OA category Cafe 2025, K_2025), min-base f... | spatial_block_k16 | -0.485552 → -0.486510 | -0.695364 → -0.697929 | -0.162947 → -0.167272 | – | – |
| HH | H2 | sensitivity | [k16] category OA at window start (42 common fixed featur... | spatial_block_k16 | 0.508481 → 0.509025 | 0.425633 → 0.424019 | 0.586117 → 0.588102 | – | – |
| HH | H3a | sensitivity | [k16] partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), piv... | spatial_block_k16 | 0.047596 → 0.043589 | -0.112590 → -0.118693 | 0.225688 → 0.223671 | – | – |
| HH | H3b | sensitivity | [k16] partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(P))... | spatial_block_k16 | -0.070705 → -0.067426 | -0.246916 → -0.245409 | 0.109376 → 0.111216 | – | – |
| HH | H3c | sensitivity | [k16] Spearman(g(c)_W, dK_W), same window, W1-W3 pooled | spatial_block_k16 | 0.020383 → 0.018019 | -0.088121 → -0.093035 | 0.139238 → 0.141789 | – | – |
| HH | N1 | sensitivity | [k16] H3a restricted to units with K_pivot above the city... | spatial_block_k16 | 0.013637 → 0.015531 | -0.263537 → -0.258786 | 0.266865 → 0.271348 | – | – |
| HH | N2 | sensitivity | [k16] partial Spearman(Delta r_P, dK_F | dK_P, K_pivot), ... | spatial_block_k16 | 0.130482 → 0.129051 | 0.017146 → 0.017474 | 0.245145 → 0.241040 | – | – |
| BER-HH | H1 | sensitivity | [k16] Delta = theta_BER - theta_HH (oof_auc_logit; catego... | spatial_block_k16 | 0.030051 → 0.054133 | -0.103598 → -0.079075 | 0.194018 → 0.219616 | – | – |
| BER-HH | H1a | sensitivity | [k16] Delta = theta_BER - theta_HH (spearman; Spearman(OA... | spatial_block_k16 | 0.236375 → 0.237333 | -0.135247 → -0.134593 | 0.510836 → 0.513915 | – | – |
| BER-HH | H2 | sensitivity | [k16] Delta = theta_BER - theta_HH (oof_auc_logit; catego... | spatial_block_k16 | 0.073896 → 0.073352 | -0.020694 → -0.022629 | 0.173285 → 0.175633 | – | – |
| BER-HH | H3a | sensitivity | [k16] Delta = theta_BER - theta_HH (partial_spearman; par... | spatial_block_k16 | -0.011460 → -0.007453 | -0.246855 → -0.245424 | 0.195393 → 0.199863 | – | – |
| BER-HH | H3b | sensitivity | [k16] Delta = theta_BER - theta_HH (partial_spearman; par... | spatial_block_k16 | 0.034274 → 0.030994 | -0.196150 → -0.197842 | 0.247252 → 0.244814 | – | – |
| BER-HH | H3c | sensitivity | [k16] Delta = theta_BER - theta_HH (spearman; Spearman(g(... | spatial_block_k16 | 0.005623 → 0.007987 | -0.131710 → -0.131074 | 0.156336 → 0.160023 | – | – |
| HH | H1 | sensitivity | [k36] category OA 2025 (44 common fixed features, flagged... | spatial_block_k36 | 0.754286 → 0.730204 | 0.663592 → 0.636255 | 0.839624 → 0.817683 | – | – |
| HH | H1a | sensitivity | [k36] Spearman(OA category Cafe 2025, K_2025), min-base f... | spatial_block_k36 | -0.485552 → -0.486510 | -0.673095 → -0.675331 | -0.199882 → -0.202112 | – | – |
| HH | H2 | sensitivity | [k36] category OA at window start (42 common fixed featur... | spatial_block_k36 | 0.508481 → 0.509025 | 0.429162 → 0.429780 | 0.577162 → 0.577972 | – | – |
| HH | H3a | sensitivity | [k36] partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), piv... | spatial_block_k36 | 0.047596 → 0.043589 | -0.112148 → -0.114269 | 0.210868 → 0.207276 | – | – |
| HH | H3b | sensitivity | [k36] partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(P))... | spatial_block_k36 | -0.070705 → -0.067426 | -0.214084 → -0.210562 | 0.074233 → 0.075995 | – | – |
| HH | H3c | sensitivity | [k36] Spearman(g(c)_W, dK_W), same window, W1-W3 pooled | spatial_block_k36 | 0.020383 → 0.018019 | -0.083791 → -0.085807 | 0.129523 → 0.127203 | – | – |
| HH | N1 | sensitivity | [k36] H3a restricted to units with K_pivot above the city... | spatial_block_k36 | 0.013637 → 0.015531 | -0.238549 → -0.235771 | 0.251416 → 0.254037 | – | – |
| HH | N2 | sensitivity | [k36] partial Spearman(Delta r_P, dK_F | dK_P, K_pivot), ... | spatial_block_k36 | 0.130482 → 0.129051 | -0.020065 → -0.020572 | 0.295333 → 0.294399 | – | – |
| BER-HH | H1 | sensitivity | [k36] Delta = theta_BER - theta_HH (oof_auc_logit; catego... | spatial_block_k36 | 0.030051 → 0.054133 | -0.089029 → -0.065882 | 0.150871 → 0.178546 | – | – |
| BER-HH | H1a | sensitivity | [k36] Delta = theta_BER - theta_HH (spearman; Spearman(OA... | spatial_block_k36 | 0.236375 → 0.237333 | -0.165457 → -0.162199 | 0.578956 → 0.579890 | – | – |
| BER-HH | H2 | sensitivity | [k36] Delta = theta_BER - theta_HH (oof_auc_logit; catego... | spatial_block_k36 | 0.073896 → 0.073352 | -0.012322 → -0.015175 | 0.170242 → 0.169580 | – | – |
| BER-HH | H3a | sensitivity | [k36] Delta = theta_BER - theta_HH (partial_spearman; par... | spatial_block_k36 | -0.011460 → -0.007453 | -0.207085 → -0.203728 | 0.172876 → 0.177531 | – | – |
| BER-HH | H3b | sensitivity | [k36] Delta = theta_BER - theta_HH (partial_spearman; par... | spatial_block_k36 | 0.034274 → 0.030994 | -0.170799 → -0.173589 | 0.231138 → 0.224562 | – | – |
| BER-HH | H3c | sensitivity | [k36] Delta = theta_BER - theta_HH (spearman; Spearman(g(... | spatial_block_k36 | 0.005623 → 0.007987 | -0.133144 → -0.126622 | 0.141204 → 0.144188 | – | – |
| HH | H1 | sensitivity | [iid] category OA 2025 (44 common fixed features, flagged... | iid | 0.754286 → 0.730204 | 0.651206 → 0.629050 | 0.844447 → 0.824174 | – | – |
| HH | H1a | sensitivity | [iid] Spearman(OA category Cafe 2025, K_2025), min-base f... | iid | -0.485552 → -0.486510 | -0.674192 → -0.674256 | -0.250619 → -0.252208 | – | – |
| HH | H2 | sensitivity | [iid] category OA at window start (42 common fixed featur... | iid | 0.508481 → 0.509025 | 0.433237 → 0.432842 | 0.579327 → 0.578141 | – | – |
| HH | H3a | sensitivity | [iid] partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), piv... | iid | 0.047596 → 0.043589 | -0.087578 → -0.090776 | 0.175265 → 0.173122 | – | – |
| HH | H3b | sensitivity | [iid] partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(P))... | iid | -0.070705 → -0.067426 | -0.209775 → -0.207453 | 0.094915 → 0.097618 | – | – |
| HH | H3c | sensitivity | [iid] Spearman(g(c)_W, dK_W), same window, W1-W3 pooled | iid | 0.020383 → 0.018019 | -0.095992 → -0.099722 | 0.141092 → 0.138909 | – | – |
| HH | N1 | sensitivity | [iid] H3a restricted to units with K_pivot above the city... | iid | 0.013637 → 0.015531 | -0.203191 → -0.200128 | 0.218851 → 0.223362 | – | – |
| HH | N2 | sensitivity | [iid] partial Spearman(Delta r_P, dK_F | dK_P, K_pivot), ... | iid | 0.130482 → 0.129051 | -0.033412 → -0.033251 | 0.290265 → 0.289301 | – | – |
| BER-HH | H1 | sensitivity | [iid] Delta = theta_BER - theta_HH (oof_auc_logit; catego... | iid | 0.030051 → 0.054133 | -0.094686 → -0.074818 | 0.151620 → 0.179830 | – | – |
| BER-HH | H1a | sensitivity | [iid] Delta = theta_BER - theta_HH (spearman; Spearman(OA... | iid | 0.236375 → 0.237333 | -0.056421 → -0.054891 | 0.515133 → 0.515897 | – | – |
| BER-HH | H2 | sensitivity | [iid] Delta = theta_BER - theta_HH (oof_auc_logit; catego... | iid | 0.073896 → 0.073352 | -0.011348 → -0.012392 | 0.166637 → 0.166346 | – | – |
| BER-HH | H3a | sensitivity | [iid] Delta = theta_BER - theta_HH (partial_spearman; par... | iid | -0.011460 → -0.007453 | -0.196845 → -0.193105 | 0.166693 → 0.170749 | – | – |
| BER-HH | H3b | sensitivity | [iid] Delta = theta_BER - theta_HH (partial_spearman; par... | iid | 0.034274 → 0.030994 | -0.148876 → -0.154158 | 0.227190 → 0.226713 | – | – |
| BER-HH | H3c | sensitivity | [iid] Delta = theta_BER - theta_HH (spearman; Spearman(g(... | iid | 0.005623 → 0.007987 | -0.136674 → -0.135996 | 0.156990 → 0.163642 | – | – |
| HH | H1 | sensitivity | [bezirk] category OA 2025 (44 common fixed features, flag... | bezirk | 0.754286 → 0.730204 | 0.616167 → 0.562180 | 0.835041 → 0.811321 | – | – |
| HH | H1a | sensitivity | [bezirk] Spearman(OA category Cafe 2025, K_2025), min-bas... | bezirk | -0.485552 → -0.486510 | -0.684439 → -0.690834 | – | – | – |
| HH | H2 | sensitivity | [bezirk] category OA at window start (42 common fixed fea... | bezirk | 0.508481 → 0.509025 | 0.440534 → 0.439118 | 0.567632 → 0.569367 | – | – |
| HH | H3a | sensitivity | [bezirk] partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), ... | bezirk | 0.047596 → 0.043589 | -0.166009 → -0.169322 | 0.296178 → 0.305909 | – | – |
| HH | H3b | sensitivity | [bezirk] partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(... | bezirk | -0.070705 → -0.067426 | -0.204093 → -0.201316 | 0.128583 → 0.133952 | – | – |
| HH | H3c | sensitivity | [bezirk] Spearman(g(c)_W, dK_W), same window, W1-W3 pooled | bezirk | 0.020383 → 0.018019 | -0.027817 → -0.028385 | 0.080103 → 0.074560 | – | – |
| HH | N1 | sensitivity | [bezirk] H3a restricted to units with K_pivot above the c... | bezirk | 0.013637 → 0.015531 | -0.309624 → -0.312428 | 0.348575 → 0.367019 | – | – |
| HH | N2 | sensitivity | [bezirk] partial Spearman(Delta r_P, dK_F | dK_P, K_pivot... | bezirk | 0.130482 → 0.129051 | 0.003710 → 0.002111 | 0.254999 → 0.253634 | – | – |
| BER-HH | H1 | sensitivity | [bezirk] Delta = theta_BER - theta_HH (oof_auc_logit; cat... | bezirk | 0.030051 → 0.054133 | -0.104859 → -0.083655 | 0.178837 → 0.219989 | – | – |
| BER-HH | H1a | sensitivity | [bezirk] Delta = theta_BER - theta_HH (spearman; Spearman... | bezirk | 0.236375 → 0.237333 | – | 0.572610 → 0.574316 | – | – |
| BER-HH | H2 | sensitivity | [bezirk] Delta = theta_BER - theta_HH (oof_auc_logit; cat... | bezirk | 0.073896 → 0.073352 | -0.012036 → -0.014157 | 0.164565 → 0.167954 | – | – |
| BER-HH | H3a | sensitivity | [bezirk] Delta = theta_BER - theta_HH (partial_spearman; ... | bezirk | -0.011460 → -0.007453 | -0.285435 → -0.287178 | 0.269737 → 0.273465 | – | – |
| BER-HH | H3b | sensitivity | [bezirk] Delta = theta_BER - theta_HH (partial_spearman; ... | bezirk | 0.034274 → 0.030994 | -0.198939 → -0.204687 | 0.207467 → 0.207902 | – | – |
| BER-HH | H3c | sensitivity | [bezirk] Delta = theta_BER - theta_HH (spearman; Spearman... | bezirk | 0.005623 → 0.007987 | -0.115454 → -0.113152 | 0.120344 → 0.119843 | – | – |
| BER-HH | H1 | sensitivity | [core3m] Delta = theta_BER - theta_HH (oof_auc_logit; cat... | spatial_block_k24 | 0.030051 → 0.054133 | -0.098578 → -0.075792 | 0.160324 → 0.190341 | – | – |
| BER-HH | H1a | sensitivity | [core3m] Delta = theta_BER - theta_HH (spearman; Spearman... | spatial_block_k24 | 0.232833 → 0.233791 | -0.113186 → -0.112564 | 0.523511 → 0.524239 | – | – |
| BER-HH | H2 | sensitivity | [core3m] Delta = theta_BER - theta_HH (oof_auc_logit; cat... | spatial_block_k24 | 0.132569 → 0.132025 | 0.035289 → 0.033813 | 0.238389 → 0.237294 | – | – |
| BER-HH | H3a | sensitivity | [core3m] Delta = theta_BER - theta_HH (partial_spearman; ... | spatial_block_k24 | -0.014881 → -0.010874 | -0.238512 → -0.233103 | 0.185885 → 0.188943 | – | – |
| BER-HH | H3b | sensitivity | [core3m] Delta = theta_BER - theta_HH (partial_spearman; ... | spatial_block_k24 | 0.033010 → 0.029731 | -0.173042 → -0.178437 | 0.243350 → 0.238670 | – | – |
| BER-HH | H3c | sensitivity | [core3m] Delta = theta_BER - theta_HH (spearman; Spearman... | spatial_block_k24 | -0.004866 → -0.002502 | -0.164784 → -0.160405 | 0.150101 → 0.154104 | – | – |
| HH | H1 | sensitivity | [core2] category OA 2025 (44 common fixed features, flagg... | spatial_block_k24 | 0.726531 → 0.732245 | 0.599974 → 0.615498 | 0.829529 → 0.827196 | – | – |
| HH | H1a | sensitivity | [core2] Spearman(OA category Cafe 2025, K_2025), min-base... | spatial_block_k24 | -0.474596 → -0.475713 | -0.692372 → -0.693915 | -0.178468 → -0.180495 | – | – |
| HH | H2 | sensitivity | [core2] category OA at window start (42 common fixed feat... | spatial_block_k24 | 0.511020 → 0.510249 | 0.451119 → 0.449391 | 0.565393 → 0.564225 | – | – |
| HH | H3a | sensitivity | [core2] partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), p... | spatial_block_k24 | 0.022274 → 0.021658 | -0.146213 → -0.145816 | 0.196689 → 0.199451 | – | – |
| HH | H3b | sensitivity | [core2] partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(P... | spatial_block_k24 | -0.049270 → -0.046939 | -0.218217 → -0.217066 | 0.133384 → 0.136418 | – | – |
| HH | H3c | sensitivity | [core2] Spearman(g(c)_W, dK_W), same window, W1-W3 pooled | spatial_block_k24 | 0.021261 → 0.019231 | -0.074580 → -0.076120 | 0.125791 → 0.125665 | – | – |
| HH | N1 | sensitivity | [core2] H3a restricted to units with K_pivot above the ci... | spatial_block_k24 | -0.057534 → -0.054529 | -0.296808 → -0.291702 | 0.156388 → 0.158619 | – | – |
| HH | N2 | sensitivity | [core2] partial Spearman(Delta r_P, dK_F | dK_P, K_pivot)... | spatial_block_k24 | 0.152033 → 0.148392 | -0.025451 → -0.028920 | 0.345766 → 0.344182 | – | – |
| HH | N3 | sensitivity | [core2] partial Spearman(Wg(c)_P, dK_F | g(c)_P, dK_P, K_... | spatial_block_k24 | -0.069261 → -0.067035 | -0.244654 → -0.243701 | 0.107798 → 0.110195 | – | – |
| BER-HH | H1 | sensitivity | [core2] Delta = theta_BER - theta_HH (oof_auc_logit; cate... | spatial_block_k24 | 0.004633 → -0.001081 | -0.147552 → -0.149750 | 0.162563 → 0.149850 | – | – |
| BER-HH | H1a | sensitivity | [core2] Delta = theta_BER - theta_HH (spearman; Spearman(... | spatial_block_k24 | 0.201402 → 0.202519 | -0.143068 → -0.141699 | – | – | – |
| BER-HH | H2 | sensitivity | [core2] Delta = theta_BER - theta_HH (oof_auc_logit; cate... | spatial_block_k24 | -0.007257 → -0.006486 | -0.082857 → -0.082847 | 0.078025 → 0.079099 | – | – |
| BER-HH | H3a | sensitivity | [core2] Delta = theta_BER - theta_HH (partial_spearman; p... | spatial_block_k24 | 0.016855 → 0.017470 | -0.201926 → -0.205632 | 0.220813 → 0.221040 | – | – |
| BER-HH | H3b | sensitivity | [core2] Delta = theta_BER - theta_HH (partial_spearman; p... | spatial_block_k24 | 0.017707 → 0.015377 | -0.200745 → -0.205450 | 0.227850 → 0.223689 | – | – |
| BER-HH | H3c | sensitivity | [core2] Delta = theta_BER - theta_HH (spearman; Spearman(... | spatial_block_k24 | 0.017283 → 0.019313 | -0.118098 → -0.117173 | 0.155253 → 0.157315 | – | – |
| HH | H1 | sensitivity | [ge5000] category OA 2025 (44 common fixed features, flag... | spatial_block_k24 | 0.772605 → 0.764507 | 0.640844 → 0.625661 | 0.872279 → 0.869543 | – | – |
| HH | H1a | sensitivity | [ge5000] Spearman(OA category Cafe 2025, K_2025), min-bas... | spatial_block_k24 | -0.556498 → -0.557328 | -0.708621 → -0.709157 | -0.321044 → -0.322214 | – | – |
| HH | H2 | sensitivity | [ge5000] category OA at window start (42 common fixed fea... | spatial_block_k24 | 0.495648 → 0.499100 | 0.419431 → 0.425587 | 0.567612 → 0.569177 | – | – |
| HH | H3a | sensitivity | [ge5000] partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), ... | spatial_block_k24 | -0.024843 → -0.027552 | -0.157839 → -0.159035 | 0.140382 → 0.136557 | – | – |
| HH | H3b | sensitivity | [ge5000] partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(... | spatial_block_k24 | -0.006952 → -0.003123 | -0.168138 → -0.164867 | 0.143722 → 0.145555 | – | – |
| HH | H3c | sensitivity | [ge5000] Spearman(g(c)_W, dK_W), same window, W1-W3 pooled | spatial_block_k24 | -0.033402 → -0.038994 | -0.157308 → -0.160967 | 0.087339 → 0.082258 | – | – |
| HH | N2 | sensitivity | [ge5000] partial Spearman(Delta r_P, dK_F | dK_P, K_pivot... | spatial_block_k24 | 0.149116 → 0.148165 | -0.022107 → -0.021304 | 0.322652 → 0.321732 | – | – |
| HH | N3 | sensitivity | [ge5000] partial Spearman(Wg(c)_P, dK_F | g(c)_P, dK_P, K... | spatial_block_k24 | 0.019671 → 0.022613 | -0.152579 → -0.148979 | 0.190715 → 0.192945 | – | – |
| BER-HH | H1 | sensitivity | [ge5000] Delta = theta_BER - theta_HH (oof_auc_logit; cat... | spatial_block_k24 | -0.052028 → -0.043931 | -0.191187 → -0.185610 | 0.111203 → 0.124237 | – | – |
| BER-HH | H1a | sensitivity | [ge5000] Delta = theta_BER - theta_HH (spearman; Spearman... | spatial_block_k24 | 0.302736 → 0.303566 | -0.014948 → -0.013969 | 0.557908 → 0.558412 | – | – |
| BER-HH | H1c | sensitivity | [ge5000] Delta = theta_BER - theta_HH (spearman; Spearman... | spatial_block_k24 | – | – | – | – | – |
| BER-HH | H2 | sensitivity | [ge5000] Delta = theta_BER - theta_HH (oof_auc_logit; cat... | spatial_block_k24 | 0.057235 → 0.053784 | -0.037969 → -0.036196 | 0.162661 → 0.154854 | – | – |
| BER-HH | H3a | sensitivity | [ge5000] Delta = theta_BER - theta_HH (partial_spearman; ... | spatial_block_k24 | 0.069782 → 0.072492 | -0.135843 → -0.132629 | 0.251569 → 0.253573 | – | – |
| BER-HH | H3b | sensitivity | [ge5000] Delta = theta_BER - theta_HH (partial_spearman; ... | spatial_block_k24 | -0.044907 → -0.048737 | -0.247668 → -0.250938 | 0.147738 → 0.142435 | – | – |
| BER-HH | H3c | sensitivity | [ge5000] Delta = theta_BER - theta_HH (spearman; Spearman... | spatial_block_k24 | 0.065669 → 0.071261 | -0.087429 → -0.081466 | 0.234532 → 0.240218 | – | – |
| BER-HH | H1 | sensitivity | [W24] Delta = theta_BER - theta_HH (oof_auc_logit; catego... | spatial_block_k24 | 0.030051 → 0.054133 | -0.098578 → -0.075792 | 0.160324 → 0.190341 | – | – |
| BER-HH | H1a | sensitivity | [W24] Delta = theta_BER - theta_HH (spearman; Spearman(OA... | spatial_block_k24 | 0.236375 → 0.237333 | – | 0.528500 → 0.528519 | – | – |
| BER-HH | H2 | sensitivity | [W24] Delta = theta_BER - theta_HH (oof_auc_logit; catego... | spatial_block_k24 | 0.104890 → 0.104346 | 0.014742 → 0.014047 | 0.213036 → 0.213334 | – | – |
| BER-HH | H3a | sensitivity | [W24] Delta = theta_BER - theta_HH (partial_spearman; par... | spatial_block_k24 | -0.048377 → -0.044370 | -0.260679 → -0.258841 | 0.144043 → 0.149145 | – | – |
| BER-HH | H3b | sensitivity | [W24] Delta = theta_BER - theta_HH (partial_spearman; par... | spatial_block_k24 | 0.046232 → 0.042952 | -0.157877 → -0.158473 | 0.243228 → 0.236575 | – | – |
| BER-HH | H3c | sensitivity | [W24] Delta = theta_BER - theta_HH (spearman; Spearman(g(... | spatial_block_k24 | -0.003012 → -0.000648 | -0.157150 → -0.156717 | 0.144595 → 0.147446 | – | – |
| BER-HH | H1 | sensitivity | [M3_2020] Delta = theta_BER - theta_HH (oof_auc_logit; ca... | spatial_block_k24 | 0.030051 → 0.054133 | -0.098578 → -0.075792 | 0.160324 → 0.190341 | – | – |
| BER-HH | H1a | sensitivity | [M3_2020] Delta = theta_BER - theta_HH (spearman; Spearma... | spatial_block_k24 | 0.236375 → 0.237333 | – | 0.528500 → 0.528519 | – | – |
| BER-HH | H2 | sensitivity | [M3_2020] Delta = theta_BER - theta_HH (oof_auc_logit; ca... | spatial_block_k24 | 0.046761 → 0.046216 | -0.047151 → -0.047555 | 0.151253 → 0.152293 | – | – |
| BER-HH | H3a | sensitivity | [M3_2020] Delta = theta_BER - theta_HH (partial_spearman;... | spatial_block_k24 | -0.040324 → -0.036317 | -0.253587 → -0.251063 | 0.163335 → 0.166954 | – | – |
| BER-HH | H3b | sensitivity | [M3_2020] Delta = theta_BER - theta_HH (partial_spearman;... | spatial_block_k24 | 0.049697 → 0.046417 | -0.163353 → -0.169271 | 0.260069 → 0.254691 | – | – |
| BER-HH | H3c | sensitivity | [M3_2020] Delta = theta_BER - theta_HH (spearman; Spearma... | spatial_block_k24 | -0.004392 → -0.002028 | -0.157413 → -0.155415 | 0.142935 → 0.146396 | – | – |
| BER-HH | H1 | sensitivity | [agespec] Delta = theta_BER - theta_HH (oof_auc_logit; ca... | spatial_block_k24 | 0.030051 → 0.054133 | -0.098578 → -0.075792 | 0.160324 → 0.190341 | – | – |
| BER-HH | H1a | sensitivity | [agespec] Delta = theta_BER - theta_HH (spearman; Spearma... | spatial_block_k24 | 0.236504 → 0.237462 | – | 0.527038 → 0.527827 | – | – |
| BER-HH | H2 | sensitivity | [agespec] Delta = theta_BER - theta_HH (oof_auc_logit; ca... | spatial_block_k24 | 0.059790 → 0.059246 | -0.036792 → -0.037536 | 0.160982 → 0.162456 | – | – |
| BER-HH | H3a | sensitivity | [agespec] Delta = theta_BER - theta_HH (partial_spearman;... | spatial_block_k24 | -0.011142 → -0.007135 | -0.228801 → -0.228491 | 0.188217 → 0.191290 | – | – |
| BER-HH | H3b | sensitivity | [agespec] Delta = theta_BER - theta_HH (partial_spearman;... | spatial_block_k24 | 0.030059 → 0.026779 | -0.187620 → -0.193147 | 0.239796 → 0.237879 | – | – |
| BER-HH | H3c | sensitivity | [agespec] Delta = theta_BER - theta_HH (spearman; Spearma... | spatial_block_k24 | 0.000382 → 0.002746 | -0.153241 → -0.151519 | 0.148529 → 0.151658 | – | – |
| HH | H2 | sensitivity | [R19pub] category OA at window start (42 common fixed fea... | spatial_block_k24 | 0.512477 → 0.516379 | 0.429549 → 0.432749 | 0.581769 → 0.585223 | – | – |
| HH | H3a | sensitivity | [R19pub] partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), ... | spatial_block_k24 | 0.049035 → 0.045061 | -0.113638 → -0.116941 | 0.223365 → 0.220872 | – | – |
| HH | H3b | sensitivity | [R19pub] partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(... | spatial_block_k24 | -0.073740 → -0.070632 | -0.240911 → -0.236862 | 0.096382 → 0.102207 | – | – |
| HH | H3c | sensitivity | [R19pub] Spearman(g(c)_W, dK_W), same window, W1-W3 pooled | spatial_block_k24 | 0.025689 → 0.023319 | -0.086325 → -0.092006 | 0.151655 → 0.151195 | – | – |
| HH | N1 | sensitivity | [R19pub] H3a restricted to units with K_pivot above the c... | spatial_block_k24 | 0.014552 → 0.016487 | -0.198524 → -0.196087 | 0.235091 → 0.238781 | – | – |
| HH | N2 | sensitivity | [R19pub] partial Spearman(Delta r_P, dK_F | dK_P, K_pivot... | spatial_block_k24 | 0.130442 → 0.129064 | -0.047503 → -0.051782 | 0.309530 → 0.307498 | – | – |
| HH | N3 | sensitivity | [R19pub] partial Spearman(Wg(c)_P, dK_F | g(c)_P, dK_P, K... | spatial_block_k24 | -0.053671 → -0.050608 | -0.211756 → -0.209485 | 0.112819 → 0.113374 | – | – |
| BER-HH | H2 | sensitivity | [R19pub] Delta = theta_BER - theta_HH (oof_auc_logit; cat... | spatial_block_k24 | 0.069900 → 0.065998 | -0.024245 → -0.029329 | 0.173393 → 0.168496 | – | – |
| BER-HH | H3a | sensitivity | [R19pub] Delta = theta_BER - theta_HH (partial_spearman; ... | spatial_block_k24 | -0.012898 → -0.008924 | -0.231843 → -0.232203 | 0.187893 → 0.191205 | – | – |
| BER-HH | H3b | sensitivity | [R19pub] Delta = theta_BER - theta_HH (partial_spearman; ... | spatial_block_k24 | 0.037308 → 0.034201 | -0.177317 → -0.181382 | 0.248006 → 0.246994 | – | – |
| BER-HH | H3c | sensitivity | [R19pub] Delta = theta_BER - theta_HH (spearman; Spearman... | spatial_block_k24 | 0.000316 → 0.002687 | -0.154479 → -0.153466 | 0.148694 → 0.152091 | – | – |
| BER-HH | H2 | sensitivity | [core3m_R19pub] Delta = theta_BER - theta_HH (oof_auc_log... | spatial_block_k24 | 0.128572 → 0.124670 | 0.029085 → 0.024580 | 0.233584 → 0.229643 | – | – |
| BER-HH | H3a | sensitivity | [core3m_R19pub] Delta = theta_BER - theta_HH (partial_spe... | spatial_block_k24 | -0.016320 → -0.012346 | -0.239745 → -0.235363 | 0.182042 → 0.187419 | – | – |
| BER-HH | H3b | sensitivity | [core3m_R19pub] Delta = theta_BER - theta_HH (partial_spe... | spatial_block_k24 | 0.036045 → 0.032938 | -0.169943 → -0.175252 | 0.248569 → 0.246553 | – | – |
| BER-HH | H3c | sensitivity | [core3m_R19pub] Delta = theta_BER - theta_HH (spearman; S... | spatial_block_k24 | -0.010173 → -0.007802 | -0.168776 → -0.167350 | 0.146442 → 0.150475 | – | – |
| HH | H2 | sensitivity | [zchange] category OA at window start (42 common fixed fe... | spatial_block_k24 | 0.543028 → 0.541031 | 0.477428 → 0.471882 | 0.594522 → 0.595139 | – | – |
| HH | H3a | sensitivity | [zchange] partial Spearman(g(c)_P, dK_F | dK_P, K_pivot),... | spatial_block_k24 | 0.044091 → 0.041990 | -0.123433 → -0.125785 | 0.218562 → 0.215907 | – | – |
| HH | H3b | sensitivity | [zchange] partial Spearman(dK_P, g(c)_F | g(c)_P, K_start... | spatial_block_k24 | -0.067659 → -0.064884 | -0.234099 → -0.231123 | 0.106318 → 0.111481 | – | – |
| HH | H3c | sensitivity | [zchange] Spearman(g(c)_W, dK_W), same window, W1-W3 pooled | spatial_block_k24 | -0.001048 → -0.003325 | -0.104538 → -0.106739 | 0.114730 → 0.115814 | – | – |
| HH | N1 | sensitivity | [zchange] H3a restricted to units with K_pivot above the ... | spatial_block_k24 | 0.029526 → 0.033045 | -0.204139 → -0.201122 | 0.259413 → 0.265114 | – | – |
| HH | N2 | sensitivity | [zchange] partial Spearman(Delta r_P, dK_F | dK_P, K_pivo... | spatial_block_k24 | 0.113291 → 0.112647 | -0.065299 → -0.064192 | 0.292017 → 0.291675 | – | – |
| HH | N3 | sensitivity | [zchange] partial Spearman(Wg(c)_P, dK_F | g(c)_P, dK_P, ... | spatial_block_k24 | -0.039861 → -0.037184 | -0.202419 → -0.199227 | 0.131291 → 0.133203 | – | – |
| BER-HH | H2 | sensitivity | [zchange] Delta = theta_BER - theta_HH (oof_auc_logit; ca... | spatial_block_k24 | -0.001320 → 0.000677 | -0.077859 → -0.075833 | 0.080196 → 0.085896 | – | – |
| BER-HH | H3a | sensitivity | [zchange] Delta = theta_BER - theta_HH (partial_spearman;... | spatial_block_k24 | -0.049710 → -0.047608 | -0.266388 → -0.267780 | 0.158278 → 0.158555 | – | – |
| BER-HH | H3b | sensitivity | [zchange] Delta = theta_BER - theta_HH (partial_spearman;... | spatial_block_k24 | 0.027581 → 0.024805 | -0.199404 → -0.202217 | 0.245841 → 0.242519 | – | – |
| BER-HH | H3c | sensitivity | [zchange] Delta = theta_BER - theta_HH (spearman; Spearma... | spatial_block_k24 | 0.046574 → 0.048852 | -0.091352 → -0.090023 | 0.187261 → 0.189090 | – | – |
| HH | H2 | sensitivity | [fine] category OA at window start (9 common fixed featur... | spatial_block_k24 | 0.505538 → 0.505566 | 0.483847 → 0.483651 | 0.531276 → 0.531686 | – | – |
| HH | H3a | sensitivity | [fine] partial Spearman(g(c)_P, dK_F | dK_P, K_pivot), pi... | spatial_block_k24 | 0.001065 → -0.014842 | -0.046279 → -0.063106 | 0.059239 → 0.042395 | – | – |
| HH | H3b | sensitivity | [fine] partial Spearman(dK_P, g(c)_F | g(c)_P, K_start(P)... | spatial_block_k24 | 0.015237 → 0.017724 | -0.042183 → -0.039655 | 0.074479 → 0.077691 | – | – |
| HH | H3c | sensitivity | [fine] Spearman(g(c)_W, dK_W), same window, W1-W3 pooled | spatial_block_k24 | -0.004887 → -0.003212 | -0.055849 → -0.054386 | 0.044922 → 0.046407 | – | – |
| BER-HH | H2 | sensitivity | [fine] Delta = theta_BER - theta_HH (oof_auc_logit; categ... | spatial_block_k24 | 0.076600 → 0.076572 | 0.032815 → 0.032745 | 0.122580 → 0.122524 | – | – |
| BER-HH | H3a | sensitivity | [fine] Delta = theta_BER - theta_HH (partial_spearman; pa... | spatial_block_k24 | -0.000158 → 0.015750 | -0.083171 → -0.068005 | 0.072210 → 0.089094 | – | – |
| BER-HH | H3b | sensitivity | [fine] Delta = theta_BER - theta_HH (partial_spearman; pa... | spatial_block_k24 | -0.034985 → -0.037472 | -0.118576 → -0.122350 | 0.040297 → 0.037468 | – | – |
| BER-HH | H3c | sensitivity | [fine] Delta = theta_BER - theta_HH (spearman; Spearman(g... | spatial_block_k24 | -0.001790 → -0.003465 | -0.079500 → -0.080333 | 0.079205 → 0.076490 | – | – |
| BER-HH | H2 | sensitivity | [fine_W24] Delta = theta_BER - theta_HH (oof_auc_logit; c... | spatial_block_k24 | 0.078196 → 0.078168 | 0.034314 → 0.033994 | 0.124860 → 0.124709 | – | – |
| BER-HH | H3a | sensitivity | [fine_W24] Delta = theta_BER - theta_HH (partial_spearman... | spatial_block_k24 | 0.000286 → 0.016193 | -0.082673 → -0.067777 | 0.072297 → 0.089156 | – | – |
| BER-HH | H3b | sensitivity | [fine_W24] Delta = theta_BER - theta_HH (partial_spearman... | spatial_block_k24 | -0.035292 → -0.037778 | -0.119577 → -0.122737 | 0.040046 → 0.036995 | – | – |
| BER-HH | H3c | sensitivity | [fine_W24] Delta = theta_BER - theta_HH (spearman; Spearm... | spatial_block_k24 | -0.002247 → -0.003922 | -0.079739 → -0.081354 | 0.078678 → 0.075840 | – | – |

214 rows changed: 211 estimates, 3 flag sets, 2 verdicts (0 in the primary families T8, N and X8); reference rows without a counterpart: 2.

Two non-primary verdicts change at the edge: HH H3b 'H3b at pivot 2023 only' (sensitivity), NOT SIGNIFICANT → SUPPORTED, upper 95% CI bound 0.000136 → -0.001072; HH H3c 'H3c with OA-basket change' (secondary), CONTRADICTED → NOT SIGNIFICANT, lower 95% CI bound 0.002825 → -0.000283. Each sits at a CI bound within about 0.001 of zero; they are uncorrected non-primary rows, outside every confirmatory family (P354 §5.4), and are not findings. They change no primary verdict, flag or statement-rule outcome; in the §5 tables they carry the marker †.

Implementation readings (ruled on in `docs/epic-e/371-implementation-readings-geo.md`, binding):

- **Code placement.** The matched panel lives in `analysis/thesis_matched_panel.py` and runs through the suite's CLI (`analysis/thesis_hypothesis_suite.py --panel matched`, §9.3). The existing `BER/*` and `HH/*` code paths and outputs are untouched.
- **Load order (§8.4).** Phase 1 loads geometry, POIs, populations and presence only; the balanced sets, units, blocks and common feature lists are fixed and written to the metadata before any outcome value (MSS indicators, annex shares) is loaded in phase 2, which asserts the same balanced sets.
- **Sensitivity verdicts are uncorrected** (§0, §7.5; P354 §5.4; ruling 2): per-city sensitivity rows use the unadjusted 95% CI, X8 sensitivity rows unadjusted p < 0.05. The one exception is the ≥ 5,000 X8 panel, scored by BH within its 8 rows (family `X8_ge5000`, A5.2), used only for the statement rule.
- **Flip flags follow A5.1** (ruling 3): sign or unadjusted significance, both sides unadjusted; never set when either side is NO DATA (the row then notes 'not evaluated'); the compared sensitivity rows carry `primary_p_unadj` in `notes`.
- **Cluster floors** (ruling 4): G = 16 and Bezirk (12 / 7) use the directional_inference default of 5 and say so on every row; G = 36 and iid keep the P354 floor of 20.
- **R19-pub** is the as-published 2019 level with pp changes; the general §4.3 z-change view is the separate z-change sensitivity (ruling 5).
- **M3 '2020 only'** swaps the Berlin edition-2023 aggregation weights only; the age bands and P^(U)/P stay at the interpolated 31.12.2022 values (noted on every M3 row). W24 swaps both (A4.1, E6). The interpolation itself is a pre-registered input (M3) listed in the §8.2 guard.
- **Mapping and population-growth diagnostics** (§5, R5/E7, ruling 6): the units in the top decile of OSM total-POI growth 2019–2025 (DHS growth) or of population growth 31.12.2018–31.12.2024 are dropped from the H3a/H3b/H3c primary rows; the outcome is not re-standardised. The dropped IDs are in the metadata. Berlin growth uses Bezirksregion totals over all child PLRs (E7); Hamburg uses the balanced Gebiete.
- **N1** uses the city's median of K at each pivot edition; the R2 centrality split uses 31.12.2024 populations (A4.1). **N3** computes the spatial lag over all matched units, also inside the ≥ 5,000 run (ruling 6).
- **≥ 5,000 threshold** on the population of the unit's balanced children: Berlin 31.12.2024 (A4.1), Hamburg edition 2025 (ruling 6; dates in the metadata).
- **Feature lists.** The common lists (A1.1 rule per city, then the intersection) are computed once on the matched units and reused by every matched-grain sensitivity; the fine grain has its own common lists. Where no commercial category survives (the fine grain), H1/H2 read 'not comparable' (§6.5) and `maup_flip` is not evaluated for them.
- **P354 §4.4 Hamburg low-power rule not applied** (ruling 6): it belonged to the class-based Hamburg H2 (4–10% positives); §3.5 replaces that operationalisation with dK > 0.
- **Carried-over secondaries.** D4 rows are dropped (§8.1 allow-list), published-class rows are not defined at the matched grain, and the POI-derived P354 §5.2 variants are kept. Per-1k rows use the population of all children (all PLRs at 31.12.2024; Hamburg Gebiete scored in 2025).
- **Berlin PLRs** (ruling 7): 535 balanced of the lor_2021 PLRs; every dropped PLR is listed with its reason in the metadata (`dropped_berlin_plr`).
- **X8 bookkeeping** (ruling 8): `n` / `n_clusters` are the sums of both cities; the per-city values are in `notes` (`n_BER`, `n_HH`, `clusters_BER`, `clusters_HH`); the outcome suffixes are documented in the metadata (`outcome_suffixes`).
- **Moran's I residuals** are the rank-regression residuals of the outcome on the predictor and the controls (the linear model behind the partial Spearman), per pivot (H3a/H3b) or window (H3c).
- **Protection-zone shares (context, unlinked).** Berlin: Milieuschutz panel, snapshot 2025, areas designated by 2024, overlap fraction × 31.12.2024 population. Hamburg: soziale Erhaltungsverordnungen in force by 31.12.2024, area cover of each Gebiet × edition-2025 population.
- **Regelaltersgrenze f** uses the exact fractions 7/24, 9/24, 11/24, 12/24 (ruling 6).
- **Debug runs and later fixes** (ruling 9): the low-B runs (B = 29, 49, 99) and the two later fixes (8e2e9b4d, 332a64f6) are disclosed in the metadata (`disclosures`), with the evidence that neither fix changed an estimate, n, CI, p, verdict or flag.

## 8. Reconciliation with the P354 panels

Where a matched verdict differs from the `BER/modern` or `HH/full` verdict, the table names what the matched design changed. It does not imply that the earlier results were wrong.

| City | Hyp | P354 verdict | Matched verdict | What changed |
|---|---|---|---|---|
| BER (BER/modern) | H1 | SUPPORTED | SUPPORTED |  |
| BER (BER/modern) | H1a | NOT SIGNIFICANT | SUPPORTED | grain (PLR → Bezirksregion) and construct (S1+S3+S4 composite → harmonised K with T\*); windows unchanged (W1–W3) |
| BER (BER/modern) | H1b | SUPPORTED | SUPPORTED |  |
| BER (BER/modern) | H1c | CONTRADICTED | CONTRADICTED |  |
| BER (BER/modern) | H2 | SUPPORTED | SUPPORTED |  |
| BER (BER/modern) | H3a | NOT SIGNIFICANT | NOT SIGNIFICANT |  |
| BER (BER/modern) | H3b | NOT SIGNIFICANT | NOT SIGNIFICANT |  |
| BER (BER/modern) | H3c | NOT SIGNIFICANT | NOT SIGNIFICANT |  |
| HH (HH/full) | H1 | NOT SIGNIFICANT | SUPPORTED | grain (Gebiet → Stadtteil), construct (Statusindex/Dynamik classes → harmonised K) and window (3-year Dynamik editions 2016–2025 → 2-year level changes 2019–2025) |
| HH (HH/full) | H1a | SUPPORTED | SUPPORTED |  |
| HH (HH/full) | H1b | SUPPORTED | SUPPORTED |  |
| HH (HH/full) | H1c | CONTRADICTED | NOT SIGNIFICANT | grain (Gebiet → Stadtteil), construct (Statusindex/Dynamik classes → harmonised K) and window (3-year Dynamik editions 2016–2025 → 2-year level changes 2019–2025) |
| HH (HH/full) | H2 | NOT SIGNIFICANT | NOT SIGNIFICANT |  |
| HH (HH/full) | H3a | NOT SIGNIFICANT | NOT SIGNIFICANT |  |
| HH (HH/full) | H3b | NOT SIGNIFICANT | NOT SIGNIFICANT |  |
| HH (HH/full) | H3c | NOT SIGNIFICANT | NOT SIGNIFICANT |  |

