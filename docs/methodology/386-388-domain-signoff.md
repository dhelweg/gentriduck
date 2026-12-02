# Domain sign-off — #386 + #388 (index-definition §1.4 / §5 / §3.5)

- **Reviewer:** gentrification-domain-expert (R-C1, domain half)
- **Date:** 2026-12-02
- **Branch:** `feat/386-388-index-definition` (64fc69216, 23473d7b4, 33f8b1da2 on develop c34f0827c)
- **Scope reviewed:** `git diff develop...HEAD` (11 files). Warehouse checks were read-only
  (`data/gentriduck.duckdb`, `read_only=True`, `main.fct_gentrification_trajectory`).
- **Pairs with:** `docs/methodology/386-388-geo-signoff.md` (geo-DS, Verdict: PASS).

```json
{
  "verdict": "concerns",
  "domain_rationale": "The substance of both fixes is right. #388: the thesis SQL (reference/system/50_lor_mss_idx_bzr_idx.sql l.12-18: z < -1 = hoch, z > 1.5 = sehr niedrig) and the MSS convention (thesis §4.2.1.3, p. 31) put higher = worse in both the thesis status_summe/status_index and the live ordinal, so 'same direction, different scale, no flip' is correct, and no script in analysis/ applies a vs-thesis flip. #386: the §3.5 rule table matches the coded CASE, the mean-as-half-the-readings guard is a correct, explicitly bounded exception to §3.1, and mixed = 6 Hamburg rows (3 + 3) matches the warehouse. The new text carries no pressure or stigma wording of its own; it quotes the old R-A8 phrases only to supersede them. Three small gaps block a PASS: the §3.5 label table does not give the #376 labels verbatim; the public, citable whitepaper still says D1 is the 'inverse' of status_summe and cites the now-corrected §5 for it; and my own #376 proposal carries wrong Hamburg counts that §3.5 now contradicts.",
  "theory_risks": [
    "index-definition §3.5 puts '(classes 1–2)' / '(classes 3–4)' inside the Public label column. The macro strings, which the #376 sign-off approved verbatim, do not contain them. A copy from this table would ship non-approved strings.",
    "docs/whitepaper/whitepaper.qmd l.112-113 (linked from the public site timeline) still says D1's numeric direction is 'the *inverse* of the 2018 thesis's status_summe' and cites index-definition §5, which now says the opposite. That is the #388 error in the one outward-facing document.",
    "docs/epic-g/376-trajectory-label-proposal.md l.39, l.41, l.67 and l.131 give counts (Berlin 'a few' 2-edition PLRs; Hamburg '2 Gebiete have 1', '2 with one reading, 4 with a swing', 'affects 2 Hamburg Gebiete') that the warehouse does not support (1; 3; 3 + 3; 3).",
    "Historical sign-offs still assert a vs-thesis flip. This affects readers only; no computation depended on it."
  ],
  "recommendations": [
    "R1-R3 below (required, this branch).",
    "N1-N4 below (non-blocking)."
  ]
}
```

## 1. #388: D1 polarity against the 2018 thesis

**Theory and source check: correct.** The thesis builds `status_index = (status_summe − avg) / sd`
and assigns `hoch` for z < −1 and `sehr niedrig` for z > 1.5
(`reference/system/50_lor_mss_idx_bzr_idx.sql` l.12–18). This is the Senate's MSS convention: the
index is built so that a higher value means more social disadvantage (thesis §4.2.1.3, p. 31;
`docs/epic-b/B5-findings-check.md` §2, where the `niedrig` group averages z = +1.31 and the `hoch` group
z = −0.96). The live class code (1 = hoch … 4 = sehr_niedrig) runs the same way. "Same direction,
different scale, no flip" is the faithful reading. The geo-DS reproduced ρ = +0.857 (n = 436) and the
crosstab claim, so I do not repeat that check.

**Wording of the corrected text: acceptable.**
- §1.4: the erratum is dated and points to B6 erratum #375. It reports the evidence as a rank
  statistic (per §3.2) and keeps "Treat as ordinal" intact.
- §5 polarity row: "No flip required … the same orientation as D2" is correct. The erratum in
  parentheses records that no model or script ever applied the old flip.
- §5 worked example: "what it must *not* do is flip one side" names the actual hazard, which is
  the right one to name. The "D1 numeric falls as a PLR gentrifies" narrative is unchanged and
  still correct (Dangschat 1988 double cycle).
- `backtest.md` / `backtest_index.py`: the generator and its output agree.
- SQL headers and schema descriptions in five models: consistent with §1.4 and with each other.

**Analysis dependence (issue #388 "Check"): none.** I grepped `analysis/*.py` for flip, inverse and
`status_summe`. Every "inverse-numeric" use (e1, e2, e5, a9, c_offering_relevance_validation,
c_three_way_comparison) means "higher number = worse status" and signs its expected directions that
way. `c_three_way_comparison.py` l.51 already says this holds "in both the 2018 golden" and the live
ordinal. `e1_regressions.py` l.549 says "higher status_summe = more deprived". No script negates
`status_index` before comparing with the thesis, so no published sign changes.

**Gap (R2):** the public whitepaper still carries the false claim (see §5).

## 2. #386: §3.5 trajectory rule

**Fidelity to the code: correct.** Rows 1–6 match the `with_trajectory` CASE: the 2.5 bound applies
on both sides, and `mixed` is checked first for `n_editions <= 1`. The statement that interior
readings are ignored is honest and matches the R2 spike limitation. The edition counts per city and
vintage match H-C2 #159 and #314.

**The §3.1 exception: theory-acceptable.** I re-derived the equivalence myself. Rows 4–5 are reached
only with delta 0 and range ≤ 1, so the readings sit in two adjacent classes. The mean then only
encodes "at least half the readings in the band", which is a count statement and so ordinal. §3.1
forbids averaging because it assumes equal class distances, and this use assumes none. Stating the
exception both in §3.1 and in §3.5 is the right design. The count form in §3.5 is correct.

**`mixed`: matches the data.** Read-only check of `main.fct_gentrification_trajectory` (1,831 rows):

| Gebiet | n_editions | first → last | range | mean | label |
|---|---|---|---|---|---|
| HH 10001 | 1 | 4 → 4 | 0 | 4.0 | Too few readings |
| HH 4001 | 1 | 2 → 2 | 0 | 2.0 | Too few readings |
| HH 1005 | 1 | 4 → 4 | 0 | 4.0 | Too few readings |
| HH 88003 | 7 | 3 → 3 | 2 | 3.0 | No clear direction |
| HH 28012 | 7 | 2 → 2 | 2 | 2.571 | No clear direction |
| HH 100008 | 7 | 3 → 3 | 1 | 2.429 | No clear direction (guard) |

Berlin has 0 `mixed` rows in both vintages. "3 + 3", "two with a range of 2, one failing the guard"
and "never binds in Berlin" are all correct.

**Framing.** The new text adds no "pressure", "frontier", "chronic" or "affluent" wording of its own.
The two places where such words appear quote the R-A8 draft only to supersede it. The internal
flag names `is_persistently_vulnerable` / `is_persistently_affluent` are only named, and I found no
use of them in `web/pages` or `web/components`. The reasons given (most of the type is middle status
throughout, 318 of 389; 3–7 readings are not "persistence") match the #376 rationale. The `improving`
caveat now names the public label, which keeps R-A8 Condition 1 binding on the label readers
actually see.

**Gap (R1):** the label column is not verbatim (see §5).

## 3. R-A8 superseded block

**Acceptable.** The block is dated, names both triggering tickets, and lists all six public labels.
I checked them string for string against `transform/macros/trajectory_type_display.sql`. It gives
the reasons with sources (Smith 1979; Holm 2010), leaves the signed text intact, and states that the
Verdict and Condition 1 are unchanged. This is the right audit pattern (same as B6 erratum #375).

Non-blocking (N1): Condition 2 ("Add plain-language trajectory type descriptions (see §3 above)")
still points readers at the superseded list. A one-line pointer would close that (see §6).

## 4. Historical sign-offs with the "inverse" claim: follow-up, not this branch

I agree with the geo-DS that this belongs in a **follow-up ticket**. The signed texts stay intact, and
each gets a dated one-line erratum pointer to index-definition §1.4 (#388), in the same style as the
R-A8 block. The false claim was never computed with, so the only risk is to readers. Widening this
gated diff to about ten historical files adds review load without reducing that risk now. The
whitepaper is the exception (R2) because it is outward-facing.

Triage for the follow-up. These need a pointer because they assert an inverse scale or a flip
against the thesis:

| File | Line(s) | Claim |
|---|---|---|
| `docs/methodology/R-A1-domain-signoff.md` | l.31, l.87 | "inverse numeric scales", "INVERSE numeric vs 2018 thesis" |
| `docs/methodology/R-A1-geo-signoff.md` | l.90 | "scales inverted … mandates the flip note" |
| `docs/epic-e/R-A2-domain-signoff.md` | l.40, l.123–124 | quotes "Must flip"; "FLIP required" |
| `docs/methodology/R-A3-domain-signoff.md` | l.75 | "the *inverse* numeric direction of the thesis's `status_summe`" |
| `docs/methodology/R-B2-geo-signoff.md` | l.72 | "inverse relative to thesis `status_summe`" |
| `docs/methodology/O2-whitepaper-geo-signoff.md` | l.28 | certifies the whitepaper's inverse note as "accurate" |
| `docs/methodology/index-definition-geo-draft.md` | l.57, l.290 | superseded draft; INVERSE / FLIP required |
| `docs/methodology/index-definition-domain-draft.md` | l.393 | superseded draft; "inverse of thesis" |

These need **no** erratum: the E1, E2 and E5 findings, R-A9 domain/geo, B2-OA validation, C1
three-way geo sign-off and the B10 domain sign-off. In all of them "inverse-numeric" means "higher =
worse status", which is true, and their expected signs are right. The follow-up should leave them
alone. Going forward, new text should write "higher = worse" rather than the ambiguous
"inverse-numeric" (N3).

## 5. Required changes (this branch)

### R1: `docs/methodology/index-definition.md` §3.5 public-label table (l.472–473)

The #376 approval covers the exact macro strings. The class ranges belong in the description, not in
the label. Replace:

```
| `stable-established` | — | Stayed at middle or high status (classes 1–2) |
| `persistently-deprived` | — | Stayed at low or very low status (classes 3–4) |
```

with:

```
| `stable-established` | — | Stayed at middle or high status |
| `persistently-deprived` | — | Stayed at low or very low status |
```

and insert this sentence directly after the table, before "The R-A8 domain sign-off's draft public
wording …":

```
The labels above are the exact strings the macro emits. The class ranges (classes 1–2 and 3–4) are
part of the one-line descriptions in the #376 proposal §3 and the site legend, not of the labels.
```

### R2: `docs/whitepaper/whitepaper.qmd` l.112–113

The whitepaper is outward-facing: the public timeline page links it on GitHub `main`. It cites §5 for
a claim §5 now refutes. Replace:

```
[@oecdjrc2008]; index-definition.md §5 carries the full polarity table and a worked sign example
for D1, whose numeric direction is the *inverse* of the 2018 thesis's `status_summe`.
```

with:

```
[@oecdjrc2008]; index-definition.md §5 carries the full polarity table and a worked sign example
for D1, whose numeric direction (higher = lower status = more deprived) is the *same* as the 2018
thesis's `status_summe`; only the scale differs (ordinal class code vs continuous z-score), so no
sign flip is applied (erratum #388).
```

### R3: `docs/epic-g/376-trajectory-label-proposal.md`: dated correction note

Yes, my proposal needs a dated correction. index-definition §3.5 now cites it and states 3 + 3,
while the proposal says 2 + 4, so the repo would contradict itself. The #376 implementation sign-off
(`docs/epic-g/376-domain-signoff.md`) already reports the correct 3 + 3, so this only fixes the
proposal's context counts. No label string and no verdict changes. Insert the following block after
the header bullet list (after the "Warehouse check" bullet, l.12) and before the JSON block:

```
> **Correction (2026-12-02, #386).** Some counts in this proposal are wrong. The built warehouse
> (`main.fct_gentrification_trajectory`, read-only) has **3** Hamburg Gebiete with one reading in
> the window, not 2 (§1 window table, l.41; §3, l.131 "Today this affects 2 Hamburg Gebiete": read
> 3). Hamburg's 6 `mixed` rows are **3 with one reading + 3 with two or more readings**, not "2 with
> one reading, 4 with a swing" (§1, l.67). Of those 3, two (88003, 28012) swing by two classes, and
> one (100008: 3 → 3, range 1, mean 2.429) fails the "at least half the readings" guard without a
> larger swing. Berlin `lor_2021` has 1 PLR with 2 editions, not "a few" (l.39). Because of the
> guard case, the `No clear direction` description in §3 and the L3 legend ("after a larger swing")
> were replaced during implementation by "none of the above, for example back in its starting class
> after a larger swing, or not consistently in one band" (`docs/epic-g/376-domain-signoff.md`,
> re-check addendum §A; `web/components/TrajectoryLegend.svelte`). No label string changes and the
> Verdict stands. The original text below is left as signed.
```

## 6. Non-blocking notes (for the PM)

- **N1** (`R-A8-domain-signoff.md`, end of the SUPERSEDED block): add "Condition 2 is now met by the
  #376 descriptions and the `/methodology` subsection 'Status trajectory (not a stage)', not by the
  list above."
- **N2** (`index-definition.md` §3.5, "A ±1 step change is a real reclassification …"): this
  pre-existing sentence slightly overclaims. A class step is a change *relative to the city* (the
  z-score cut-points move with everyone else), so add "relative to the whole city" when §3.5 is next
  touched. It is not new in this diff.
- **N3** (follow-up ticket, §4 table): add dated erratum pointers to the listed files. From now on,
  write "higher = worse" instead of "inverse-numeric".
- **N4:** the `is_persistently_affluent` / `is_persistently_vulnerable` flag names must not reach
  public text without relabelling. They are not used on the site today.

## 7. Verdict

The direction of both fixes is right, and so is the substance of §1.4, §5, §3.5 and the R-A8 block.
R1–R3 are wording and consistency fixes with exact replacement text above. After R1–R3 are applied
verbatim, this becomes a PASS without needing another theory review. A string-level re-check is
enough.

Verdict: FAIL

---

## Re-check addendum, 2026-12-02 (commit c05824843: R1–R3, N1, N2 applied)

String-level re-check of `git show c05824843` against §5 and §6 above.

| Item | File | Result |
|---|---|---|
| R1 | `docs/methodology/index-definition.md` §3.5, l.471–476 | **Pass.** All six label cells now match `transform/macros/trajectory_type_display.sql` exactly. The class ranges are gone from the label column. The explanatory sentence after the table matches my text word for word. |
| R2 | `docs/whitepaper/whitepaper.qmd` l.112–115 | **Pass.** Applied verbatim; only the line wrapping differs. No "inverse" is left in the whitepaper. It now agrees with index-definition §1.4 and §5. |
| R3 | `docs/epic-g/376-trajectory-label-proposal.md`, after the header bullets | **Pass.** The block is applied verbatim, with the date, ticket, counts (3; 3 + 3; 1) and the legend supersession. It matches the warehouse rows in §2 above. |
| N1 | `docs/methodology/R-A8-domain-signoff.md`, end of the SUPERSEDED block | **Pass.** Applied verbatim. The subsection it points to exists (`web/pages/methodology.md` l.194, "Status trajectory (not a stage)"). |
| N2 | `docs/methodology/index-definition.md` §3.5, "A ±1 step change …" | **Pass** (DE's own wording; judgement below). |

**N2 judgement.** The DE wrote: "a meaningful social-status shift relative to the whole city (the class
cut-points move with everyone else)". This does what N2 asked. The class step is now framed as a
*relative* position change. That is true of both the Berlin MSS and the Hamburg Sozialmonitoring,
because both standardise indicators against the city distribution of each edition and cut the classes
on that scale. The parenthetical tells the reader that a step can also come from change elsewhere in
the city. It adds no pressure or stigma wording. One point remains, and it is not blocking: the rest
of the sentence, "that required the Senate (Hamburg: the Sozialmonitoring) to move the area",
predates this change. It reads as a deliberate decision, when the class assignment is mechanical,
and the Sozialmonitoring is a report, not an actor. If §3.5 is touched again, a cleaner form would be:
"A ±1 step change is a real reclassification by the official monitoring (Berlin MSS, Hamburg
Sozialmonitoring): a shift in the area's social status relative to the whole city. Because the class
cut-points are set on each edition's city-wide distribution, a step can also reflect change elsewhere
in the city." This is optional and not a condition of this verdict.

**Non-blocking note on R3 (my own text).** The correction block quotes line numbers (l.39, l.41, l.67,
l.131) from the proposal as signed. Inserting the block moved those lines down by 13. Each reference
also names its section (§1, §3) and quotes the wrong phrase, so a reader can still find it. When the
file is next edited, add "(line numbers refer to the proposal as signed, before this note was
inserted)", as B6 erratum #375 does.

**Still open, unchanged:** the follow-up ticket for erratum pointers in the historical sign-offs
(§4 table, N3) and N4 (flag names). Neither blocks this integration.

Both halves of the gate now pass: the geo-DS (`docs/methodology/386-388-geo-signoff.md`) and the
domain review, on the same branch head c05824843.

```json
{
  "verdict": "pass",
  "domain_rationale": "R1-R3 and N1 are applied verbatim in c05824843. The §3.5 labels now equal the #376 macro strings, the public whitepaper no longer claims a D1 flip against the thesis, the #376 proposal carries a dated count correction consistent with the warehouse, and R-A8 Condition 2 points to the reviewed descriptions. The DE's N2 wording correctly frames a class step as relative to the whole city.",
  "theory_risks": [
    "Pre-existing 'required the Senate (Hamburg: the Sozialmonitoring) to move the area' reads as a deliberate act; optional rewording given.",
    "Historical sign-offs still carry the vs-thesis flip claim (follow-up, §4)."
  ],
  "recommendations": [
    "Open the §4/N3 erratum-pointer follow-up.",
    "Optional: the N2 rewording and the R3 line-number note when those files are next edited."
  ]
}
```

Verdict: PASS
