# #398 geo sign-off (geo-data-scientist lens)

Produced under ADR-0027 R4 (combined geo + domain session, written before the domain file; D2).
Reviewed: `git diff 2a64e6ab4 c9223ff7f` (e68801273 text edits, c9223ff7f regenerated outputs).

Verdict: PASS

(PASS is conditional on finding G1 being applied verbatim. It is a text-only fix and needs lint only.)

## Rationale
- R4 eligibility holds. The diff is divergence-note wording plus a note-cell change in a closed row.
  No weight, normalisation, spatial method, rounding or ranking policy, leakage guard or metric changed.
  Nothing under `web/` changed (0 files).
- Won't-do for option (a) is carried out faithfully. No model, taxonomy or `poi_type_h` change, so published values cannot move.
- F7 (`_kebab_note`): only the note string changed. The N2 row stays "NO DATA" with n=0, so no statistic changed. The regenerated outputs differ from the base only in the 2 N2 note cells (Berlin and Hamburg) plus `run_sha` (findings line 5, metadata line 10042, results CSV column). This was checked in the diff. The old note's dynamic type list (which printed the Fast Food types) is gone, so the note no longer depends on the data.
- `run_sha` e68801273c0c refers to the text-edit commit, not c9223ff7f. This is expected for a regenerate-after-edit and is not a defect.
- "Other Fast Food" (and "Other Restaurant") carrying no note is correct. Those leaves are populated (`int_poi_features_pivot`, #366 uses Other Fast Food), and an "intentionally unpopulated" note would be false.
- R-C2: the §8.8 sentence cites the consult, the crosswalk notes and ADR-0017 D3. The `_kebab_note` comment cites the consult. Pass.
- D5d word-start regex `\b(turkish|arab\w*|kebab|d[öo]ner|migrant|ethnic)\b` over the added lines:
  - `thesis_matched_panel.py`, `index-definition.md`, the findings and the metadata: 0 hits.
  - The seed and the results CSV do hit, but only on internal, pre-existing or consult-verbatim text. The seed hits are the 5 F1 fast-food notes (verbatim "döner/kebab") and the pre-existing leaf name "Turkish Restaurant". The CSV hits are the pre-existing row labels "...without döner/kebab..." (H1b, N2).
  - Neither file is read by `web/` or by any serving export (grep found no consumer). Not a public surface.

## Findings
- G1 (low, factual, must apply before integration): the restaurant-leaf note carries the fast-food coverage figures. Real Berlin figures, computed read-only from `stg_osm_poi` as the share of POIs with a non-empty `cuisine`, `poi_category='Restaurant'`, city `berlin`:
  - 2010: 563 of 1107 = 50.9%.
  - 2026: 3781 of 4758 = 79.5%.
  - The ramp is monotone, with a plateau near 79-80% since 2023.
  - The 2008-2009 snapshots (n=92, 448) are tiny and are excluded, the same as the fast-food range.
  - The fast-food figures re-checked and match: 441 POIs with 37.2% in 2010, 78.7% in 2026.

  Replacement for the 9 restaurant-leaf notes: change "from about 37% to 79% of Berlin restaurant outlets (2010-2026)" to "from about 51% to 80% of Berlin restaurant outlets (2010-2026)". Everything else in the note is unchanged.

## Findings ID list
G1 (apply; lint only; re-check verifies G1 only).

## Summary
Non-substantive text change, no value moves. One factual figure to correct (G1).
