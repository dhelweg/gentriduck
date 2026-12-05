# #398 domain sign-off (gentrification-domain-expert lens)

Produced under ADR-0027 R4 (combined geo + domain session; the geo file was written first and its verdict was not read before these findings, D2).
Reviewed: `git diff 2a64e6ab4 c9223ff7f`.

Verdict: PASS

(PASS is conditional on finding D1 being applied verbatim; it is the same figure fix as geo G1, text-only.)

## Rationale
- R4 eligibility holds. These are divergence notes. They do not touch the public methodology page (no `web/` file changed) and add no new ethics or limitations statement there (G1/D3 of R4 not triggered).
- Fidelity to the consult:
  - F1 fast-food note: verbatim on the 5 empty leaves. Confirmed.
  - F1 restaurant note: "fast food" became "restaurants", and the city-aggregate sentence was removed. Confirmed, except the figure (D1).
  - F2: §8.8 is verbatim, with a source line added (R-C2 satisfied: consult, crosswalk, ADR-0017 D3).
  - F7: the N2 note says the row is closed, gives the substantive reason (a change hypothesis with a food-format removal tracks tagging growth, not change on the ground) and points to the H1b cross-sectional row. This is theory-sound and does not imply the hypothesis was tested.
- The "Other Fast Food" deviation is correct. The leaf is populated and the note says "intentionally unpopulated", so adding it would state something false. The same holds for "Other Restaurant".
- The note texts describe the rule (cuisine origin, exact single values) and say that no sub-type is published at area level. They do not name origin groups, so the D5a framing holds. The seed is internal and is not served.
- D5d regex, word-start, over the changed files: no hit in published text. Hits are only in the internal seed (the consult-verbatim "döner/kebab" and the existing "Turkish Restaurant" leaf name) and in pre-existing H1b/N2 row labels in `docs/epic-e` results. None is a published artefact. No public surface changed.

## Findings
- D1 (low, factual, must apply): the restaurant note quotes the fast-food ramp. The measured Berlin restaurant cuisine-tag coverage is about 51% (2010, 563 of 1107) to 79.5% (2026, 3781 of 4758). Replacement text, for the 9 restaurant-leaf notes:

  "Intentionally unpopulated. The 2018 rule typed restaurants by cuisine origin and by exact single tag values; this project types food by format only, and cuisine tagging rose from about 51% to 80% of Berlin restaurant outlets (2010-2026), so type-level shares would mostly reflect tagging. No restaurant sub-type is published at area level. See docs/epic-c/398-design-consult.md."

  The argument is unchanged. A rise of about 29 points still makes shares a tagging artefact.

## Findings ID list
D1 (apply; lint only; re-check verifies D1 only).
