# #374 triage: Hamburg Gebiet 106001 assigned to Schnelsen (geo-DS, scratch only)

- **Date:** 2026-12-01.
- **Method:** two copies of the warehouse in the scratchpad (`…/scratchpad/t374/a` and `/b`), then
  the #371 matched panel (`thesis_hypothesis_suite.py --panel matched`, B = 1999, outputs to the
  scratchpad) on each. No repo file and not the live warehouse was changed.
  - **a (baseline):** unchanged. It reproduces the committed `matched-comparison-results.csv`
    exactly: 492 rows, 0 estimate, verdict or flag differences.
  - **b (corrected):** 106001 is removed from `dim_area_hierarchy` (no Stadtteil) **and** treated
    as outside Hamburg:
    - its rows are deleted from `int_poi_oa_native_panel`, `int_poi_c5_share_native` and
      `int_poi_development_native`;
    - its stocks are subtracted from the Hamburg city totals: 200 / 231 / 449 / 458 POIs in
      2019 / 2021 / 2023 / 2025;
    - the HH `oa_value` is recomputed with the ADR-0017 LQ.

**Why b needs more than unmapping.** Unmapping alone fails the panel's own consistency guards
("recomputed Sport LQ differs from the matched OA"). The unit stocks would then exclude 106001
while the precomputed city totals still include it. A polygon outside Hamburg must leave the city
totals too, and that is what the fix has to do upstream (see §4).

## 1. Effect on the #371 results: no primary verdict, X8 result or statement-rule change

**Primaries (BH families T8, N, X8).** All 32 primary verdicts are unchanged. Largest moves:

| Row | Before → after |
|---|---|
| HH H1 AUC | 0.754 → 0.730 (SUPPORTED, p_BH 0.002) |
| X8 H1 Δ | 0.030 → 0.054 (MDD 0.188 → 0.193; NO DIFFERENCE DETECTED, still "too imprecise") |
| HH H3a / H3b / H3c ρ | changes of ≤ 0.004 |
| HH N1 / N2 | changes of ≤ 0.002 |

**X8.** All 8 rows stay NO DIFFERENCE DETECTED, and the MDD-based "too imprecise" labels are
unchanged. **Statement rule:** still no city difference stated.

**Flags.** Three gain a flag, all "(sign unstable around zero)", with no substantive meaning:
- X8 H1: `core2_flip`;
- X8 H3a: `maup_flip`;
- HH H3a: `maup_flip`.

**Non-primary rows.** 211 of 492 estimates move. Two verdicts change, both at a CI bound of
−0.001 / −0.000, i.e. knife-edge:
- HH H3b "pivot 2023 only" (sensitivity): NOT SIGNIFICANT → SUPPORTED (ρ −0.238, CI [−0.469, −0.001]);
- HH H3c "with OA-basket change" (secondary): CONTRADICTED → NOT SIGNIFICANT (0.082, CI [−0.000, 0.162]).

Neither row is on the public page or used by the statement rule.

## 2. Disclosure: data correction, regenerate, no amendment

- **No pre-registration amendment.** The pre-registration already requires "stocks summed from all
  children in the unit polygon" (§5). The fix restores compliance and changes no rule.
- **Pre-registration log.** Add a one-line dated *data-correction note* for traceability:

  > "Data correction (#374, 2026-12): Hamburg Gebiet 106001 lies outside every Stadtteil and outside
  > the city; it was assigned to Schnelsen by a nearest-centroid fallback. It is now unassigned and
  > excluded from Hamburg POI stocks and city totals. No rule changes."

- **Findings.** Regenerate and add a §7.8 deviation entry ("data correction #374"), with the
  generated before → after table of changed rows. This run shows that table will list 211 estimate
  changes, 3 flag changes and the 2 non-primary verdict changes.
- **Sign-offs.** The geo and domain results sign-offs need a short re-check of the regenerated
  outputs, not a re-review.

## 3. Severity: LOW, no live correction note needed

On `/berlin-vs-hamburg`, no verdict, statement-rule line, D6 note or "too imprecise" label changes.
The page's verdict guards stay true. Only cell numbers (e.g. HH H1 AUC 0.754 → 0.730, X8 H1 Δ) and
three "sign unstable" check labels change. Fix in the normal cycle and redeploy with the
regenerated outputs.

## 4. The DE's rule: sound, with two conditions

Verified on `dim_area_hierarchy` (943 Hamburg Gebiete, not only the 862 in the Sozialmonitoring):
- **Prefix is a function.** The Gebiet-code prefix (the code minus its last 3 digits, i.e. the
  Stadtteil number) maps to exactly one current Stadtteil for every prefix: 107 prefixes, 104
  Stadtteile, no prefix with two parents.
- **Only two Stadtteile have more than one prefix:**
  - Hamm `02108` ← 8 / 9 / 10 (Hamm-Nord / -Mitte / -Süd). Merging them is correct.
  - Schnelsen `02307` ← 41 and the erroneous 106.
- **So the rule reproduces the current spatial assignment for all 942 other Gebiete.** Only 106001
  changes.

**Conditions:**
1. **Apply the rule to all 943 hierarchy Gebiete.** The unscored ones carry POIs. The name
   cross-check can only cover the 862 scored Gebiete; for the rest, prefix and spatial assignment
   agree, which is sufficient.
2. **Unassigned is not enough; 106001's POIs must also leave the Hamburg city totals** (OA city
   stocks, C5 city counts) wherever they are computed upstream. Its polygon lies outside the city.
   Otherwise the matched panel's guards fail, and the Hamburg OA denominators carry 0.5–0.8 % of
   non-Hamburg POIs.
   - **This also touches #355 slightly.** Its Gebiet-level OA and C5 use the same city totals,
     even though its Stadtteil grouping is by name. Re-run #355 after the fix and report any
     changes. I expect none in verdicts, given the size.

**Open question.** Prefix 106 may be a real Stadtteil number (possibly Neuwerk). If so, the
geometry is misplaced (centroid near Quickborn) rather than the Gebiet being fictitious. The DE
should check the source geometry. Either way it is not scored and must not feed Schnelsen.

The decision to exclude 106001 from city totals is methodology-bearing: it is a gated model change
(`dim_area_hierarchy`, POI city totals). The R-C1 dual gate applies to the fix.
