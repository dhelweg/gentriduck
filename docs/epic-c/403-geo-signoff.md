# #403 geo sign-off (geo-data-scientist lens)

Produced under ADR-0027 R4 (combined geo + domain session, written before the domain file; D2).
Reviewed: `git diff origin/develop..481e56ce6`

Verdict: PASS

## Rationale
- R4 eligibility holds. The change is a dated erratum/divergence note on the generated E1 findings
  doc, implemented as a generator constant. No weight, normalisation, spatial method, rounding or
  ranking policy, leakage guard or metric changed, and no ethics/limitations text on the public
  methodology page changed (G1/D3 do not apply). No doubt about eligibility (G2).
- Fidelity: the text is F6 (401-geo-signoff.md §5) plus D1 as the last sentence, as the PM checked.
  It renders directly below the #381 note (the write order is asserted by the guard test).
  `pytest tests/analysis/test_e1_migration_note.py`: 3 passed.
- R-C2: the code comment cites index-definition §8.7, `401-migration-robustness.md`, and the F6/D1
  source files. Pass.
- Accuracy against the generated doc and the robustness doc:
  - H1 OLS (OA) is a Section 1 row (n 433, NOT SIGNIFICANT). The robustness doc gives NOT SIGNIFICANT
    to CONTRADICTED. Match.
  - H3a Cross-lagged (OA) k=1 is in Section 3 (n 851, CI [-0.135, 0.014], NOT SIGNIFICANT). Corrected
    [-0.151, -0.002], SUPPORTED. Both CI ends are within 0.02 of zero (0.014 and -0.002). Match.
  - The quoted Section 3 line exists (E1 doc line 122: "Cross-lagged (OA) k=1: no directional
    evidence either way"). H3b (OA) there is NOT SIGNIFICANT and is not migration-sensitive, so
    "rests on H3b alone" is correct.
  - "Every other row on this page keeps its verdict": the robustness doc lists exactly two E1 rows
    as migration-sensitive. Match.
  - Section 4 to 6 lines with the same wording are other bases (EWR, BZR, Bezirk), not (OA); the
    note names the (OA) rows only. Correct.
- The tallies stay node-only (§2.4); the note qualifies them and changes no verdict.

## Findings
- N1 (low, non-binding, no change needed): "both intervals end within 0.02 of zero" sits in the
  H3a parenthesis, so "both" means the observed and corrected H3a intervals. A reader may take it
  as covering both rows. The H1 OLS (OA) row has no CI and is "no / no" in the robustness doc's
  0.02 column. The text is binding verbatim from F6, so leave it. If the note is next edited, use:
  "(NOT SIGNIFICANT to SUPPORTED; the observed and corrected intervals both end within 0.02 of zero)".

## Findings ID list
N1 (non-binding). No blocking findings.
