# #404 Geo sign-off: public copy after #401

Separate spawn (not R4). Changes a limitations statement on the public methodology page (G1, D3).
Reviewed: git diff bc15d2076..e9dc98686 (4 files under web/pages/).

Verdict: concerns

## Rationale

The Hamburg figures (-86 counted, about +190 added back), the 52 of 52 main results, the 4 of 231
checks and the "overstates the correction" qualifier match `401-migration-robustness.md` (section 1
header line 15; section 2.1 row 2022; section 1 line 9). F6 wording is correct. D4 is confirmed
(below). One count is mis-stated (F1) and one clause is clumsy and over-general (F2). Both are
wording fixes; no value changes.

D4 result: CONFIRMED for one row. `docs/epic-e/matched-comparison-results.csv` carries
`w24_weight_sensitive` on the displayed BER-HH 2019-2025 H2 interaction row. `mc_checks` builds its
"With 2024 population weights (weight-sensitive)" line from the BER-HH 2019-2025 H2 [W24] sensitivity
row, which is a flipped row (DIFFERS to NO DIFFERENCE DETECTED, p 0.024 vs corrected CI crossing 0).
The other rows (BER N1 [iid]/[k16], HH N2 [bezirk]/[k16], HH 2025 H1c [ge5000], BER-HH 2025 H1b
[bezirk]) feed no displayed check line: the displayed N1/N2 rows carry no such flag, and H1b/H1c are
not in `mc_shown`. The flipped BER-HH H2 exploratory row is window 2019-2021, not the
"2021-2023 window only" row behind the `w2_only` note (that row is not in the flipped list).
`thesis-recheck.md` has no `mc_checks` lines. The D4 fallback is therefore required.

## Findings

- **F1 (medium, numeric):** "27 of 786 other results". The 786 rows include the 52 primary rows
  (suite and matched 708 includes them), so "other" is wrong. Others = 734.
- **F2 (low, wording and placement):** the fallback clause sits inside the parenthetical and gives a
  double "and"; "some" overstates (only one displayed check line is affected, the W24 row, which is
  among the 27, so the placement inside the count is accurate). Reword to a single list.
- **F3 (info):** F6 text is accurate: the D4 baseline indicator is `foreigners_share` (E_A/E_E,
  foreign nationals), not `migration_background_share` (>=2017 only, definition break). No change.

## Replacement text (methodology.md, the sentence after "None of the 52 ...")

"None of the 52 main results behind the findings on this site changes. Of the other 734 results, 27
change their verdict label (secondary, sensitivity and exploratory checks, two rows of an earlier
regression analysis, and one robustness check on the Berlin vs Hamburg page, the one with 2024
population weights), as do 4 of 231 checks of how much each business type matters."

## Findings ID list

F1, F2 (fix required), F3 (none). Re-check verifies F1 and F2 only (R1).

## Sources (R-C2)

`docs/epic-c/401-migration-robustness.md` sections 1, 2.1; `docs/epic-c/401-geo-signoff.md` F7;
`docs/epic-c/401-domain-signoff.md` D4; `docs/epic-c/405-domain-signoff.md` F6;
`docs/epic-e/matched-comparison-results.csv`; `docs/methodology/index-definition.md` section 8.7
and baseline indicator table; `transform/models/intermediate/int_ewr_socioeco.sql` (thesis k11 E_A/E_E).

## Re-check (R1)

Reviewed: git diff e9dc98686..54ef5e5ea -- web/pages/methodology.md

Verdict: PASS

- F1: resolved (786 - 52 primary = 734 others; 27 changed, matches 401-migration-robustness.md line 15; 4 of 231 unchanged).
- F2: resolved (single list, no double "and"; "some" replaced by one named W24 check).
