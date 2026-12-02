# #383 — Gentrification domain expert sign-off (R-C1, domain half)

- **Scope:** `docs/epic-b/383-distance-weighting-distortion.md`, a read-only Epic B divergence note
  on the mass non-conservation of the 2018 thesis's distance weighting. It changes no model, seed,
  analysis script or site page. Statistical soundness is the geo-DS half
  (`docs/epic-b/383-geo-signoff.md`, a self-attested PASS).
- **Reviewer:** gentrification-domain-expert
- **Date:** 2026-12-02
- **Branch:** `feat/383-distweight-distortion` (uncommitted at review time)
- **Method:** I extracted the thesis text myself with `pdftotext -layout` from
  `data/raw/mt2018/Helweg_Masterarbeit_final.pdf`, one page at a time. I did not use the geo-DS's
  `thesis.txt`. I re-derived the F/W quantiles and status correlations from the geo-DS's
  `per_plr.csv`, added a per-Bezirk breakdown, and checked `results.json` against the note's tables.
  The warehouse was not opened.

```json
{
  "verdict": "concerns",
  "domain_rationale": "Core claim (1) is verified and is correct: the thesis's AUC 0.87 is a BZR result, and the thesis applied no weighting at BZR level. The note's substance is sound. Five framing and citation defects need fixing before integration: an unhedged directional verdict that leans on a non-Weka reconstruction, an overclaim that F 'cancels out exactly', an untested causal attribution of the artefact-status link to three named neighbourhoods, two citation errors, and an erratum list that misses a substantive downstream mismatch (E2 benchmarks a PLR result against the BZR 0.87).",
  "theory_risks": [
    "Readers may take 'the H1 finding still holds' as a fresh re-confirmation of H1, when the note only shows that the 2016 result survives one specific critique.",
    "Naming Wedding, Neukölln and Kreuzberg as the reason the artefact tracks low status is not supported by the data (see D-4). It also attaches a deficit framing to particular neighbourhoods.",
    "E2 compares a hard-PLR H1 AUC with a BZR figure. Lower AUC on PLR is expected under aggregation and MAUP, so the gap is not evidence of a weaker revival."
  ],
  "recommendations": ["see Required changes D-1 to D-5 and non-blocking R-1 to R-4"]
}
```

## 1. Independent verification of claim (1): the 0.87 is BZR

**Verified.** Four independent pieces of thesis text agree.

| Evidence | PDF p. (printed) | What it says |
|---|---|---|
| Tabelle 6-16 | 91 (78) | H1: `SimpleLogistic_3`, AUC 0,87, F1 0,79. The table itself gives no spatial unit. |
| Abb. 9-34 | 172 (159) | Row `h1_bzr`, column [10] (`functions.SimpleLogistic -I 3`): AUC 0,87, F1 0,79. Row `h1_plr-dc`, column [10]: AUC 0,72, F1 0,66. The `h1_plr-dc` maximum is 0,83 (Vote [18]); the `h1_bzr` maximum is 0,88 (Vote [18]). Only the BZR row matches 0,87 / 0,79. |
| §6.3.1 | 85 (72) | "Der zweitbeste Klassifikator **für die Bezirksregion** ist ein sehr einfaches logistisches Regressionsmodell" ... "fast 80% **der Bezirksräume** richtig". Abb. 6-4 caption: "H1/BZR". This is the most direct textual statement, and the note does not cite it yet (R-1). |
| §5.2.5.2 | **74** (61) | "Für die Bezirksregionen wurde kein Gewichtungsfaktor berechnet." |

Also confirmed:
- §6.2.4 (PDF p. 83): the algorithm comparison was run for PLR-dc and BZR only ("einmal auf Basis
  der Planungsräume mit distanzgewichteten Daten, einmal auf Basis der Bezirksregionen").
- Tabelle 6-6 (PDF p. 82): `plr` 10/21/131 and `plr_distcalc` 2/19/44/97. Each spatial unit sums
  to 162, and 3 × 162 = 486.

The thesis never ran a hard-PLR H1 algorithm comparison, so the note's §1.2 is correct.

ADR-0010 l.19 and l.318 misattribute the figure, as the note says. The misattribution has spread
further (D-5).

## 2. Citation spot-check

| Note citation | Check |
|---|---|
| Kernel `max(3^(−d) − 0.1·d, 0)`, Abb. 9-30, PDF p. 166 | OK. The code line `Math.max(Math.pow(3,distance*-1)-0.1*distance,0)` is on p. 166, and the Abb. 9-30 caption is on p. 168. |
| §5.2.5.1 and Abb. 5-14, PDF p. 73 (53 % / 23 % / ≈ 1,64 km) | OK, verbatim. |
| `LorCalculator`, bbox centres, Abb. 9-29, PDF p. 164–165 | OK. `evaluateArea` passes `(midAY, midAX, …)`, so lat and lon are in the correct order. The caption is on p. 166. |
| Tabelle 9-11, PDF p. 168 | OK |
| §5.2.5.2 "kein Gewichtungsfaktor", **PDF p. 73** | **Wrong page: it is PDF p. 74** (D-1) |
| Tabelle 6-16 p. 91, Abb. 9-34 p. 172, §6.2.4 p. 83, Tabelle 6-6 p. 82, Abb. 6-3 p. 84 | OK |
| Tabelle 6-12, café **hard −0.13** | **Misread.** In Tabelle 6-12 (PDF p. 87), the −0,13 row is `bzr` (p = 0,14, consistent with n = 137). The `plr` row is **−0,14** (p = 0,00), and the text confirms that the correlation exists "nur auf Ebene des Planungsraums". The reconstructed −0.135 is still consistent with −0,14. Fix the cited value (D-1); the geo-DS sign-off row has the same misread. |
| Tabelle 6-12/6-13/6-14, dc and sport/fast-food values in §5 | OK (−0,07; 0,01 vs −0,04; −0,04 vs −0,07) |
| H1c "weder gestützt noch verworfen" | The thesis wording for H1c is "weder verworfen noch bekräftigt" (PDF p. 88). Only H1a uses "weder gestützt noch verworfen" (p. 87). This is minor, but the text is in quotation marks (D-1). |
| Page convention "printed = PDF − 12" | OK (91→78, 74→61, 172→159) |
| `results.json` vs §4 table; F/W quantiles; ρ(F, status) 0.284, ρ(W, status) 0.296 | Reproduced exactly |

## 3. Framing judgement

**Overall.** The note is careful in most places. It labels reconstructed and thesis numbers
separately, reports the partialling result as an upper bound, and does not touch the ADR. Three
spots overclaim.

- **The directional verdict** (l.47–51) says "The thesis's H1 finding still holds" with no hedge. It
  then says the plr-dc uplift "comes from neighbourhood smoothing, not from double-counted mass",
  also unhedged. The BZR half does not depend on the reconstruction, because no weighting was
  applied at BZR, so that half is a logical consequence of §5.2.5.2. The plr-dc half depends
  entirely on the sklearn reconstruction, including a hard-PLR baseline the thesis never ran. In
  Epic B, "still holds" means the revival question: is the finding still true? This note answers a
  narrower question: is the 2016 result an artefact of the weighting? Two further points belong
  next to the 0.87/0.88:
  - They are best-of-16-algorithm maxima on 137 units (the mean is 0.80, Abb. 6-3 / 9-34).
  - The BZR target is the thesis's own recomputed MSS status (§5.2.5.2, fn. 43), not an official
    MSS BZR classification.

  The required change is D-2.
- **"F cancels out exactly" / "H1 cannot see it"** (§1.3). Distance-weighted counts are not
  hard counts × F_i, so this is a non sequitur. The quantity that cancels exactly in OA is a
  receiving-PLR scalar, such as row normalization by W_i. The mass-conserving per-POI (column)
  normalization does **not** cancel. That is why §4 has to test it empirically (C vs B), and §4
  states this correctly. §1.3 should match §4 (D-3). This is partly a statistical point; I raise it
  here because it sits in the bottom line and overstates certainty. The geo-DS should confirm the
  wording.
- **MAUP reading** (§4 conclusion): the phrase "closer to the scale at which offering structure and
  status co-vary" is interpretive. BZR scores higher partly because the target is aggregated too:
  status is averaged over larger units, which mechanically strengthens associations (ecological
  aggregation). This is non-blocking (R-2).

## 4. Statements about neighbourhoods and residents

The note makes no claims about residents. One sentence in §3 needs care:

> "It also correlates with *worse* 2016 status, because many inner-city PLR in Wedding, Neukölln and
> Kreuzberg were low-status in MSS 2017."

This gives an untested causal explanation that pins the artefact-status link on three named
neighbourhoods. My breakdown of `per_plr.csv` by Bezirk (first two digits of the PLR code) does not
support it as written:

| Bezirk | top-quartile-W PLR | share `niedrig` among them |
|---|---|---|
| 08 Neukölln | 17 | 88 % |
| 02 Friedrichshain-Kreuzberg | 16 | 62 % |
| 01 Mitte (incl. Wedding, Moabit, Gesundbrunnen) | 18 | 50 % |
| 04 Charlottenburg-Wilmersdorf | **31** | **23 %** |
| 03 Pankow | 12 | 33 % |

Within Bezirke, Spearman ρ(W, status_index) is positive in **10 of 12**, for example
Marzahn-Hellersdorf +0.63, Reinickendorf +0.63 and Steglitz-Zehlendorf +0.62. The link therefore
holds within outer districts too. There, the small, densely built PLR (ρ(W, area) = −0.80) tend to
have a lower MSS status. The artefact-status link is a property of urban form in the PLR geography,
not of Wedding, Neukölln and Kreuzberg.

Two wording points:
- "worse status" should be "lower MSS status". The MSS classes are *hoch/mittel/niedrig/sehr
  niedrig*, and an area-level index is not a normative judgement.
- "MSS 2017" uses data as of 31.12.2016. Say so, so that "2016 status" and "MSS 2017" do not look
  contradictory.

The required change is D-4.

## Required changes

**D-1 — Citation corrections.**
(a) Note §1 item 1: replace `(§5.2.5.2, PDF p. 73)` with `(§5.2.5.2, PDF p. 74)`.
(b) Note §5, l.160–161: replace
`(reconstructed; hard and dc reproduce Tabelle 6-12, PDF p. 87: −0.13 and −0.07 for cafés)`
with
`(reconstructed; hard and dc reproduce the plr and plr_distcalc rows of Tabelle 6-12, PDF p. 87: −0.14 and −0.07 for cafés; the −0.13 in that table is the bzr row)`.
In `383-geo-signoff.md`, make the matching change in the Tabelle 6-12 check row: `thesis −0.13`
becomes `thesis −0.14 (plr row)`.
(c) Note §5, l.173–174: replace
`The "weder gestützt noch verworfen" verdicts for H1a and H1c (PDF p. 87–88) stand.`
with
`The thesis's undecided verdicts for H1a ("weder gestützt noch verworfen", PDF p. 87) and H1c ("weder verworfen noch bekräftigt", PDF p. 88) stand.`

**D-2 — Hedge the directional verdict.** Replace the whole **Directional verdict** paragraph
(l.47–51) with:

> **Directional verdict.** The distance-weighting artefact does not undermine the thesis's H1
> headline. The AUC 0.87 (`SimpleLogistic_3`; best 0.88, Vote) was obtained on BZR, where the thesis
> applied no weighting (§5.2.5.2, PDF p. 74; §6.3.1, PDF p. 85), so it cannot contain this artefact.
> This concerns the 2016 thesis result only. It is not a re-test of H1 on current data. The BZR
> figures are also best-of-16-algorithm maxima on 137 units (the mean across algorithms is 0.80),
> and the BZR status target was recomputed by the thesis, not taken from the official MSS. For the
> plr-dc H1 models (best 0.83), the evidence is our sklearn reconstruction, not Weka. In that
> reconstruction, weighting adds +0.04 to +0.05 AUC over a hard-PLR baseline that the thesis itself
> never ran. Per-POI normalization removes none of that uplift, and the artefact accounts for at
> most 6–14 % of it (§4). We read the uplift as neighbourhood smoothing rather than double-counted
> mass. The ADR-0010 criticism remains valid for any **level/per-capita** use of the thesis
> weighting (§5), and ADR-0010's per-POI normalized Gaussian kernel stays the right default.

**D-3 — Remove the "cancels out exactly" overclaim.** In §1 item 3, replace the first sentence
`**The mass inflation is large and uneven**, but H1 cannot see it.` with
`**The mass inflation is large and uneven**, but the OA design shields H1 from most of it.`
Then replace the sentences
`Multiplying all counts of a PLR by a constant leaves every OA ratio unchanged, so F cancels out exactly. Normalizing the weights per POI, the mass-conserving fix, leaves the reconstructed H1 AUC unchanged:`
with
`Any per-receiving-PLR scale factor, such as dividing by the PLR's total weight, cancels out of every OA ratio exactly. The mass-conserving fix, per-POI normalization, does not cancel, because it reweights each source PLR inside the neighbourhood mix. That channel has to be tested empirically, and it leaves the reconstructed H1 AUC unchanged:`

**D-4 — Neighbourhood attribution in §3.** Replace l.110–111
`It also correlates with *worse* 2016 status, because many inner-city PLR in Wedding, Neukölln and Kreuzberg were low-status in MSS 2017.`
with
`It also correlates with a *lower* MSS status (MSS 2017, data as of 31.12.2016). This is an area-level association in the index, not a statement about residents, and we have not decomposed it causally. It is not confined to a few inner-city districts. Among the top-quartile-W PLR, the share in the low status class is 88 % in Neukölln (17 PLR), 62 % in Friedrichshain-Kreuzberg (16) and 50 % in Mitte (18), but 23 % in Charlottenburg-Wilmersdorf (31). W also correlates positively with status_index within 10 of the 12 Bezirke. It is better read as a property of urban form in the PLR geography (small, densely built PLR; ρ(W, area) = −0.80) than as a feature of particular neighbourhoods.`
In §5 l.171, replace `because the inflation sits in worse-status inner-city PLR` with
`because the inflation sits in small, dense PLR, which on average have a lower MSS status`.

**D-5 — Complete the erratum sweep in §6.** Append to the first §6 bullet:

> The same misattribution appears in `docs/assessment/tickets/A6-spatial-weighting.md` l.7 and
> `docs/assessment/2026-06-19-pm-architect-review.md` l.137. It also has a substantive downstream
> effect. `analysis/e2_classification.py` (l.77, l.794) and
> `docs/epic-e/E2-classification-findings.md` (l.16, l.26, l.38) benchmark a hard-PLR H1 AUC
> (n = 436) against 0.87 and attribute the gap to a narrower feature set. The like-for-like thesis
> reference for a PLR result is `h1_plr-dc` (mean 0.76, best 0.83, `SimpleLogistic_3` 0.72;
> Abb. 9-34). The thesis has no hard-PLR H1 value. Tabelle 6-16 also mixes spatial units across
> hypotheses: H1 0.87, H2 0.77 and H3b 0.81 are BZR, while H3a 0.72 is plr-dc (Abb. 9-34). Any
> per-hypothesis benchmark must therefore take its unit from Abb. 9-34.
> `analysis/thesis_hypothesis_suite.py` l.131 already labels 0.87 as BZR. Fixes to `analysis/*.py`
> and `docs/adr/**` are methodology-gated and belong in the follow-up ticket, not in #383.

## Non-blocking recommendations

- **R-1.** In §1 item 1, also cite §6.3.1 (PDF p. 85: "zweitbeste Klassifikator für die
  Bezirksregion", Abb. 6-4 "H1/BZR"). It is the plainest textual proof that 0.87 is BZR.
- **R-2.** §4 conclusion: soften `A 1.64 km neighbourhood is closer to the scale at which…` to
  `One reading is that a 1.64 km neighbourhood is closer to the scale at which…`. Add that the higher
  BZR scores also reflect aggregation of the target (ecological aggregation, MAUP; Openshaw 1984),
  so BZR and PLR AUCs are not directly comparable.
- **R-3.** Public use (G2 methodology page / O2): if this finding is surfaced, keep it to "the
  thesis's H1 headline is not explained by the distance-weighting artefact". Do not publish
  per-PLR F/W listings next to status classes. They add no public value and invite a reading of
  "artefact-inflated low-status areas".
- **R-4.** The PM's follow-up ticket for the erratum should be scoped as a sweep over the D-5 list,
  not as an ADR-0010-only edit.

## Verdict

Claim (1) is independently verified, the reconstruction is properly labelled, and none of the
note's substantive conclusions change. D-1 to D-5 are wording and citation fixes. They are
required because the bottom line currently overstates certainty on the reconstructed half,
attributes the status link to named neighbourhoods without evidence, and leaves a known
PLR-vs-BZR benchmark mismatch out of the erratum. Once D-1 to D-5 are applied verbatim (or
equivalently), this sign-off can be flipped to PASS without re-review of the substance.

Verdict: FAIL

---

## Re-check addendum — 2026-12-02

The geo-DS applied D-1 to D-5 and R-1 to R-3 to `docs/epic-b/383-distance-weighting-distortion.md`
(uncommitted). I re-read the whole note and the Tabelle 6-12 row of `383-geo-signoff.md`.

| Item | Applied text (note line) | Result |
|---|---|---|
| D-1a §5.2.5.2 page | "§5.2.5.2, PDF p. 74" (l.19, l.56) | OK |
| D-1b Tabelle 6-12 café value | "the plr and plr_distcalc rows … −0.14 and −0.07 … the −0.13 in that table is the bzr row" (l.181–182). Geo sign-off l.21 reads "thesis −0.14 (plr row)" | OK |
| D-1c H1a/H1c wording | Both thesis phrasings quoted with their pages (l.194–195) | OK |
| D-2 directional verdict | Matches my replacement text verbatim (l.54–65) | OK |
| D-3 "cancels exactly" | Applied (l.31, l.34–42), with the geo-DS precision. See below. | OK |
| D-4 neighbourhood attribution | Applied verbatim (l.124–131). "Inner-city" was dropped from the lead-in. §5 l.192 reads "small, dense PLR, which on average have a lower MSS status" | OK |
| D-5 erratum sweep | Applied verbatim (l.204–214), pointing to follow-up #391, which I confirmed is open with the correct title | OK |
| R-1 §6.3.1 p. 85 citation | l.19–21 | OK |
| R-2 MAUP hedge and target aggregation | l.172–175 | OK |
| R-3 public-use caution | New §6 bullet (l.215–217) | OK |

**The D-3 precision is correct and I accept it.** Take OA_i = (num_i/den_i) ÷ (Σnum/Σden) and
multiply each receiving PLR's numerator and denominator by the same scalar c_i:

- c_i cancels from the local ratio num_i/den_i.
- The city reference Σ c_i·num_i / Σ c_i·den_i changes, but by one constant per feature. That is a
  column rescale.
- A column rescale leaves single-feature AUC, standardized logistic models and tree splits
  unchanged.

The note also states explicitly that F_i is not such a scalar. It keeps the empirical per-POI
normalization test (C − B: −0.003 logistic, 0.000 RF) as the evidence for the remaining channel.
§1.3 and §4 (l.162–164) now say the same thing. This resolves the overclaim.

**Remaining nits (non-blocking, no re-review needed):**

- §4 conclusion l.171–172 still says the uplift "is a spatial-smoothing / MAUP effect". "Is
  consistent with a spatial-smoothing / MAUP effect" would match the hedged verdict at l.63.
- §1.5 l.51 says the per-capita values "*are* scaled by F". That holds at the domain-total level
  only, so "scale approximately with F" would be more precise.
- The polarity gloss "higher = worse" at l.111 follows the #375 convention. "Higher = lower status"
  would be consistent with D-4, but the current wording is acceptable.

None of these changes a conclusion or a statement about neighbourhoods.

**Re-check verdict.** All required changes D-1 to D-5 are applied faithfully. The geo-DS's D-3
precision is mathematically correct and improves on my wording. The note no longer overclaims on
the reconstructed half, no longer attributes the status link to named neighbourhoods, and the
erratum sweep is scoped to #391. The domain half of the R-C1 gate is satisfied.

Verdict: PASS
