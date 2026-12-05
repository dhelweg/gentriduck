# #391 domain sign-off: H1 AUC attribution errata and E2 H1 re-benchmark

Reviewer: gentrification-domain-expert (R-C1, domain half). Scope: `git diff develop...HEAD` on
`feat/391-auc-attribution` (402d08475, 307748be0, 7c9a72dc9; base 95ac59022). This review covers
domain validity and framing. It does not cover statistical soundness, which is the geo-DS sign-off
(`docs/epic-b/391-geo-signoff.md`). I read `docs/epic-b/383-distance-weighting-distortion.md` as the
evidence base. I did not open DuckDB.

## 1. Errata (ADR-0010, spatial-methods.md, A6, PM-architect review): accurate, pass

- The substance is correct and matches #383 §1.1 and §6. The 0.87 is `h1_bzr` SimpleLogistic_3
  (Abb. 9-34, PDF p. 172). §6.3.1 (PDF p. 85) and Abb. 6-4 label it BZR. BZR received no weighting
  (§5.2.5.2, PDF p. 74). The `plr-dc` reference is mean 0.76 and best 0.83. The thesis never ran a
  hard-PLR H1 model (§6.2.4, PDF p. 83).
- The form is correct. The notes are dated and additive, the accepted text stays in place, and each
  note states that the decision is unaffected. ADR-0010's per-POI normalized kernel rests on the
  mass-conservation argument (#383 §5), not on the 0.87.
- "PDF p." is stated explicitly, so readers do not confuse it with the printed page numbers used in
  earlier Epic B records.
- Non-blocking imprecision (N1). The ADR-0010 erratum says "misattributes the thesis's **best** H1
  AUC 0.87". The 0.87 is the thesis's *headline* figure (Tabelle 6-16, SimpleLogistic_3). The BZR
  maximum is 0.88 (Vote; #383 §1). "Headline" is the accurate word.
- Non-blocking gap (N2). Each corrected passage begins "It mattered: ...". The errata remove the
  0.87 as evidence but do not say what evidence is left. A reader could infer that weighting did not
  matter, which is also wrong. In the thesis, the only evidence is Tabelle 6-6 (PDF p. 82), which
  gives grade counts across all experiments. The #383 reconstruction (§4) gives +0.04 to +0.05 AUC
  for `plr-dc` over hard PLR. Adding one sentence to the ADR-0010 erratum would close this gap.

## 2. E2 H1 re-benchmark: the yardstick is right, but one framing sentence is wrong (blocking)

**Yardstick.** Replacing 0.87 with the `h1_plr-dc` reference is the correct domain fix, because a
PLR result must not be benchmarked against a BZR value (MAUP; Openshaw 1984). Using the algorithm
mean (0.76) is defensible. It is also the *conservative* choice, not a cherry-pick. The algorithm-
matched figure (SimpleLogistic_3, 0.72) would show a closer fit (gap about −0.005), and all three
figures are disclosed. Accepted.

**D-1 (blocking). "No part of the gap is attributable to hard-vs-weighted assignment" is not
supported, and the evidence this PR cites points the other way.** The revival's H1 features come
from `int_poi_features_pivot`, which reads `fct_poi_development` and then `int_osm_poi_plr`. That is
the hard `ST_Within` assignment (ADR-0010 Context). The features are raw counts. The reference,
`plr-dc`, uses distance-weighted Offering Advantage ratios. The comparison is therefore *exactly*
hard (revival) vs weighted (thesis), confounded with differences in features, POI extract,
algorithm and CV scheme. The fact that the thesis never ran a hard-PLR model means the thesis cannot
*isolate* that effect. It does not mean the effect is zero. #383 §4 measured it on the thesis's own
data: hard PLR OA 0.720 vs `plr-dc` OA 0.771 (logistic), an uplift of about +0.05. That is the same
size as this gap (−0.0454). Strikingly, #383 variant A (0.720) is almost identical to the revival's
0.7146. The current sentence rules out the most plausible single contributor, then says "No cause
is asserted". Those two statements contradict each other.

The same error appears in the reference-list bullet: "... and is not a hard-vs-weighted
comparison."

**Disagreement with the geo sign-off (flag for PM).** In §3 of `391-geo-signoff.md`, geo-DS accepts
the sentence as "consistent with #383, where hard and dc gave the same logistic AUC (0.768 vs
0.770)". Those two figures are variant C (dc, per-POI normalized) vs B2 (dc, reconstructed). That
pair tests mass normalization, not hard vs dc. The hard-vs-dc pair is A vs B, 0.720 vs 0.771 (#383
§4 table). I believe this is a misreading. The PM should route D-1 back to geo-DS. If geo-DS
maintains its position, escalate to the maintainer as rule 3 requires.

**Overclaim of agreement (D-2, blocking, merged with geo R1).** The headline "within ±0.05 of thesis
(−0.0454)" is a mechanical band label. The gap sits at the edge of the band and equals one CV SD.
The configurations differ in assignment, features and algorithm. The label is acceptable only when
paired with a caveat, and the geo R1 sentence supplies that caveat. "Partial agreement" is retained.
That is the right domain reading. POI stock classifies MSS status above chance at PLR scale, which
is directional support for the H1 association (a descriptive association, not a causal claim). It is
not a numeric reproduction of the thesis.

**D-3 (blocking, consistency with geo R2).** Once H1 cites Abb. 9-34 and geo R2 labels H2/H3 from
Abb. 9-34, two passages become false and self-contradictory: the intro phrase "no exact table in the
thesis" and the Divergences bullet "no exact table verifiable".

## 3. Public pages

No page change is needed. No public source page cites the 0.87 or the E2 numbers. The `web/` hits
for "0.87" are only built bundle artefacts. `web/pages/hamburg/thesis-recheck.md` l.249 shows the
thesis verdicts in words and explicitly does not set the thesis's AUCs against the re-test's. That
choice is correct, and #391 makes it more justified, not less. Optional wording (N4): "coarser areas"
is not strictly true for H3a, which is `plr-dc`. "coarser or distance-smoothed areas" would be
exact. This is not worth a web rebuild on its own; fold it into the next edit of that page. If the
G2 methodology page ever discusses the thesis's H1 figure, keep to #383 R-3: "the thesis's headline
H1 AUC 0.87 was obtained on Bezirksregionen; at PLR level its distance-weighted models averaged
0.76". Do not publish per-PLR inflation factors next to status classes.

## Required changes (exact text)

The text below is the rendered markdown. The DE changes the f-strings in `write_findings`
(`analysis/e2_classification.py`) and regenerates the findings. As in geo R1, all run-dependent
numbers come from variables: `gap`, `best['auc_std']`, `best['auc_mean'] - 0.72` and
`best['auc_mean'] - 0.83`. The #383 constants (0.720, 0.771) are cited literals.

**D-1 + D-2 (replaces geo R1; apply as one change).** Replace the whole H1 "Partial agreement" paragraph
with the following text:

> Partial agreement: AUC > 0.5 confirms above-chance classification. Like-for-like thesis PLR
> reference: `h1_plr-dc` mean 0.76 (best 0.83 Vote; SimpleLogistic_3 0.72; Abb. 9-34, PDF p. 172);
> gap to the mean -0.0454. The thesis's 0.87 is a BZR result (§6.3.1, PDF p. 85), not a PLR
> benchmark. The comparison is not like-for-like in spatial assignment: this model uses hard
> point-in-polygon PLR counts, while the thesis reference uses distance-weighted (`plr-dc`) Offering
> Advantage features. The thesis never ran a hard-PLR H1 model (§6.2.4, PDF p. 83), so the thesis
> itself cannot separate the two. On the thesis's own data, the #383 reconstruction found that
> distance weighting raised logistic AUC by about +0.05 over hard PLR (0.720 → 0.771;
> `docs/epic-b/383-distance-weighting-distortion.md` §4), which is the same order as this gap.
> Feature construction (raw counts here, OA ratios in the thesis), POI extract, algorithm and CV
> scheme also differ, so no single cause is asserted for the gap (#391). The gap (-0.0454) is at the
> edge of the ±0.05 band and equals one CV standard deviation (0.0454), so 'within ±0.05' is a
> borderline, reference-dependent call (gap -0.005 vs SimpleLogistic_3 0.72, -0.115 vs best 0.83),
> not a demonstrated match.

**D-1b.** In the H1 reference-list bullet, replace this text:

> The thesis never ran a hard-PLR H1 model (§6.2.4, PDF p. 83), so the comparison is against the
> distance-weighted PLR variant (`plr-dc`, the only PLR variant the thesis ran H1 models on) and is
> not a hard-vs-weighted comparison.

with this text:

> The thesis never ran a hard-PLR H1 model (§6.2.4, PDF p. 83), so the only PLR reference is the
> distance-weighted variant (`plr-dc`). This script uses hard point-in-polygon counts, so the
> comparison spans hard (revival) vs distance-weighted (thesis) assignment, together with other
> differences, and cannot isolate the effect of either.

**D-3.** Replace the intro sentence, "The per-hypothesis thesis AUC reference values are
reconstructed from thesis p.91 narrative (no exact table in the thesis; attributed as 'reconstructed
from thesis p.91 narrative'), except H1 (see below):", with this text:

> The per-hypothesis thesis AUC reference values are the Tabelle 6-16 (PDF p. 91) headline values,
> located per algorithm and spatial unit in Abb. 9-34 (PDF p. 172). Their spatial units differ by
> hypothesis (see each bullet); only H1 has been re-benchmarked to a PLR reference (#391), and
> H2/H3 re-benchmarking is #394:

Replace the Divergences bullet "**Thesis AUC attribution**: per-hypothesis AUC values attributed as
'reconstructed from thesis p.91 narrative' (no exact table verifiable)." with this text:

> **Thesis AUC attribution**: thesis AUCs are the Tabelle 6-16 (PDF p. 91) headline values, located
> in Abb. 9-34 (PDF p. 172). H1 uses the `h1_plr-dc` mean (#391); H2, H3b and H3c are BZR values
> and H3a is `plr-dc`, while E2 runs at PLR scale (#394).

Geo R2 (MIXED UNIT bullet labels and "Follow-up: #394.") is endorsed unchanged.

## Non-blocking recommendations

- N1 and N2 (§1). Use "headline" instead of "best" in the ADR-0010 erratum. Add this sentence to it:
  "Thesis-internal evidence that weighting mattered is limited to Tabelle 6-6 (PDF p. 82); the #383
  reconstruction puts the `plr-dc` uplift over hard PLR at about +0.04–0.05 AUC (§4), consistent
  with neighbourhood smoothing rather than the mass artefact."
- N3. The BZR section benchmarks against SimpleLogistic_3 (0.87), but the PLR section uses the
  algorithm mean. Add "(`h1_bzr` SimpleLogistic_3; algorithm mean 0.80, best 0.88 Vote; #383 §1)"
  so the yardstick change is visible. The BZR target was also recomputed by the thesis, not taken
  from the official MSS (#383 §1). The existing MAUP note should say so.
- N4 (§3). On the thesis-recheck page, change "coarser areas" to "coarser or distance-smoothed
  areas" at the next edit.
- N5. The findings header still reads "Date: 2026-06-29". Add "Regenerated: 2026-12-02 (#391)".

```json
{"verdict":"concerns","domain_rationale":"Errata are accurate, additive and correctly scoped; re-benchmarking the PLR H1 result against h1_plr-dc instead of the BZR 0.87 is the correct MAUP-consistent fix, and the mean is a conservative yardstick. But the E2 text asserts that no part of the gap is attributable to hard-vs-weighted assignment, while the revival is hard-PLR, the reference is plr-dc, and #383 §4 measured a ~+0.05 dc uplift on thesis data of the same order as the gap. The 'within ±0.05' label needs the borderline caveat, and 'no exact table' now contradicts the Abb. 9-34 citations.","theory_risks":["Readers infer spatial assignment is irrelevant to the H1 gap, contradicting #383","'within ±0.05' read as a numeric reproduction of the thesis H1","Self-contradictory provenance ('no exact table' vs Abb. 9-34)","Short errata may be read as 'distance weighting did not matter'"],"recommendations":["D-1/D-2 H1 paragraph replacement (supersedes geo R1)","D-1b reference-bullet replacement","D-3 intro and divergence-bullet replacement","Endorse geo R2","PM: route D-1 back to geo-DS (misread #383 variant C vs B2 as hard vs dc); escalate if disputed","N1-N5 non-blocking"]}
```

On application of D-1, D-1b, D-3 and geo R2 with regenerated findings, this converts to PASS on a
text-applied check only.

Verdict: FAIL

---

## Addendum: re-check of 04e3e1c9d (2026-12-02)

Scope: `git show 04e3e1c9d` on `feat/391-auc-attribution`. I did not open DuckDB. The DE reports
three regenerations with an identical sha256 (3401f0b6…).

### Applied text

- **D-1/D-2** (which include geo R1): the rendered H1 paragraph in
  `docs/epic-e/E2-classification-findings.md` matches my replacement text word for word. The false
  "no part of the gap is attributable" clause is gone. The secondary gaps come from variables
  (`gap_sl3`, `gap_best`, with the 0.72 and 0.83 constants cited to Abb. 9-34) and render as −0.005
  and −0.115. The gap and SD come from `gap` and `best['auc_std']`. Pass.
- **D-1b**: the H1 reference bullet matches verbatim. Pass.
- **D-3**: the intro sentence, the Divergences bullet and the `THESIS_AUC` code comment no longer
  claim "no exact table". All three now cite Tabelle 6-16 and Abb. 9-34 consistently. Pass.
- **Geo R2**: H2, H3b and H3c are labelled MIXED UNIT (BZR, #394), H3a is labelled `h3a_plr-dc`, and
  the code comment reads "Follow-up: #394.". Pass.
- **N1**: the ADR-0010 erratum now reads "headline". **N5**: the "Regenerated: 2026-12-02 (#391)"
  line is present. Pass. Moving the `spatial-methods.md` References erratum after the complete
  bullet is cosmetic and correct.
- N2, N3 and N4 were not applied. They remain non-blocking, as stated above.

### DE note: run-dependent clauses in fixed template text

Several clauses are fixed text that stays true only for this run's numbers:

- "at the edge of the ±0.05 band"
- "equals one CV standard deviation"
- "the same order as this gap"
- "this model uses hard point-in-polygon PLR counts"

The last one is a fact about the pipeline, not about the run, but it can go stale in the same way.

**Decision: acceptable for now, not blocking.** Reasons:

1. The H1 inputs are fixed. They are the thesis's golden PLR status target, and the 2018
   `lor_pre2021` POI snapshot.
2. The run is deterministic and hash-verified. The committed artefact is therefore true as written.
3. The realistic ways the numbers could change all come through the methodology gate first:
   - the ADR-0010 kernel replacing hard `ST_Within` in `int_osm_poi_plr`;
   - repeated CV, which geo-DS recommends;
   - the #394 re-benchmark, which edits this same function.

**I do not want conditional prose.** Choosing between alternative sentences automatically would
change a gated interpretation statement with no reviewer involved. Changed numbers need fresh review
by both gates, not different wording picked by a branch. The right fix is a **fail-loud guard**,
added in #394 because that ticket edits `write_findings` anyway:

- In the H1 partial-agreement branch, assert that the run still meets this text's preconditions. For
  example:
  - `-0.05 <= gap < -0.04` (at the band edge);
  - `abs(abs(gap) - best['auc_std']) <= 0.005` (gap about equal to one SD).
- If either check fails, raise an error, or write a visible `TEXT REVIEW REQUIRED (#391 wording
  preconditions no longer hold)` line instead of the paragraph. Either way the stale sentence is
  never emitted silently.
- Add a code comment that ties the "hard point-in-polygon" clause to the ADR-0010 implementation
  ticket, so that the PR switching `int_osm_poi_plr` to the kernel has to revise this paragraph and
  the D-1b bullet.

PM: add this guard as an acceptance criterion on #394, or open a small ticket for it.

```json
{"verdict":"pass","domain_rationale":"All required changes (D-1/D-2 incl. geo R1, D-1b, D-3) and geo R2 are applied verbatim; run-dependent numbers come from variables; the H1 framing no longer rules out spatial assignment, the 'within ±0.05' label is caveated as borderline and reference-dependent, and provenance is consistent with Abb. 9-34. The fixed template clauses are true for the deterministic, hash-verified artefact; future drift is handled by a fail-loud guard rather than conditional prose.","theory_risks":["Template clauses go stale if upstream POI assignment (ADR-0010 kernel) or the CV scheme changes without the H1 paragraph being re-reviewed"],"recommendations":["Fail-loud precondition guard on the H1 paragraph, in #394 or a small ticket","Link the 'hard point-in-polygon' clause to the ADR-0010 implementation ticket","N2, N3, N4 remain open and non-blocking"]}
```

This addendum supersedes the FAIL verdict above.

Verdict: PASS
