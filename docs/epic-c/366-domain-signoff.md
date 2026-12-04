# #366 domain sign-off (R-C1): cuisine-derived fast-food sub-type, H1b robustness row

Verdict: PASS

The PASS holds only after the edits marked **apply before integration** (F1-F4) are applied. They are text-only (R2: lint, regenerate the suite outputs, no full build). F1 is mandatory. At HEAD the published artefacts break D1a and the maintainer decision of 2026-12-04.

- **Spawn:** separate spawn, **not R4**. gentrification-domain-expert, Opus (R6: public anti-stigmatisation and ethics statement, D1).
- **Scope:** HEAD d3fe7147b, diff `ad4acb135..HEAD`, mapping SHA 2932d7a8c.
- **Independence:** I wrote my findings before reading `docs/epic-c/366-geo-signoff.md`. I read that file only for the conflict ruling and the geo F1-F5 review below.

```json
{ "verdict": "pass",
  "domain_rationale": "The robustness row removes a food format and not an origin label (D1 holds in the seed). It is published only as city x snapshot aggregates (D5a). The BER PASS and HH FAIL follow the pre-registered rule. Text defects remain: the internal diagnostic value is published (D1a breach), the broader definition is described inaccurately, Berlin coverage figures appear in the Hamburg text, and the Hamburg FAIL lacks the R8 construct statement and a non-attribution guard.",
  "theory_risks": ["HH FAIL read next to the HH status composite (which includes a migration-background indicator) invites an ethnic reading of a food-format result",
                   "the borderline BER PASS read as 'döner outlets do not matter' or, inversely, the HH FAIL read as 'fast-food deprivation is about döner'"],
  "recommendations": ["F1-F4 apply before integration", "F5 follow-up only"] }
```

## Checks against D1-D5d

| Rule | Result |
|---|---|
| D1 turkish/arab | Met. The seed sets `requires_format_token=true` for `turkish` and `arab`, so neither defines the sub-type on its own. |
| D1a diagnostic internal only | **Breached.** −0.092 is published in the E1b findings (§H1b block and §12 item 13), in CSV row `BER,modern` H1b `notes`, and in the metadata JSON `sensitivity_note`. The analysis code comment at L2210 says "never in tables, CSVs, metadata" and then writes the value into all three. F1 fixes this. |
| D2 label | Met. The value is `doner_kebab`, the public label is "döner/kebab-type", `dürüm`/`durum` are in the seed, and shawarma/gyros are kept. |
| D3 verbatim | Present in E1b (twice) and in the HH doc (§1 bullet and §H1b block). Two needed amendments: the slot wording (F2) and the HH coverage figures (F3). |
| D4a sign in primary + both bounds | Met (geo verified in code). |
| D4b spatial missingness | Reported as aggregates for every ≥60% snapshot. The HH pattern is not discussed; see geo F4 as amended. |
| D4c FAIL wording | Met in substance. The HH text says "H1b is sensitive to removing one food format" and does not attribute the result to operators or residents. F4 adds the R8 construct statement and an explicit guard. |
| D5a no area-level döner output | Met. A grep of the metadata JSON, the CSV and both MD files finds only city × snapshot `n_doner_kebab`/coverage, the D4b aggregates, and no area-id lists. `web/**` is untouched. |
| D5b other sub-types internal | Met. No burger, pizza, asian or fries_sausage values in any published artefact. |
| D5d strings | No `turkish`, `arab`, `migrant` or `ethnic` string was introduced by #366 in a published artefact. The seed rationale column is exempt. For the pre-existing HH text, see the ruling below. |

### D5d ruling on the pre-existing HH construct note (H doc §2, L70-72)

**Out of scope for #366. No change.**

- The text comes from #355 (b4e56487f, 2026-11-01). It is binding text under domain R8.
- It is protective: it exists so that a Hamburg H1 result "cannot be read as an ethnic rather than a socio-economic association".
- D5d covers strings that #366 introduces. It does not cover binding construct disclosures that the gate already approved.
- Optional follow-up only (not required): replace "a Hamburg H1b result is partly a fast-food ↔ migrant-children association" with "part of any Hamburg H1b association runs through the index's migration-background indicator, which is a composite component and not a statement about any group".

## Ruling on the −0.092 conflict (geo F3 vs the neutral note)

**Geo F3 applies. −0.092 is not published anywhere.**

- The maintainer decision (consult, final section) says verbatim: "The diagnostic's own values stay internal (log and sign-off files)." The maintainer approved a *sentence*, not a number.
- D1a, which I set, also limits the diagnostic to the log and sign-off files.
- The note as implemented exceeds both. It is my wording error.
- It also describes the broader definition inaccurately. "Outlets whose cuisine label does not name a food format" would cover every cuisine label (italian, chinese, ...), but the diagnostic removed only a narrow set. F1 replaces the description with one that is accurate and names no origin label.

The final text is in F1.

## Findings ID list

All findings are text only. The text is generated by `analysis/thesis_hypothesis_suite.py`, so the edits go into the generator strings, followed by a regeneration of E1b, the HH doc, the CSV and the JSON. Numbers should come from metadata, not literals (ADR-0005).

### F1 (high, apply before integration): D1a breach and inaccurate description in the BER neutral note

**Where:**
- `h1b_broad_note` (L3685-3706). This drives the E1b §H1b block, E1b §12 item 13, the CSV `notes` of `BER,modern` H1b, and the JSON `sensitivity_note`.
- It also absorbs geo F3.

**Replacement prose** (`sensitivity_note`, both E1b places). Placeholders are filled from metadata. No diagnostic value appears.

> For modern Berlin (2025), this PASS is close to the tolerance: on the matched set d is −0.041 against a tolerance of 0.05; on each row's own areas (260 and 241) it is −0.064, and the bound that treats every untagged outlet as this format gives −0.080 (bounds are not gated). Every modern-Berlin snapshot from 2021 to 2026 passes on the matched set. The result is also sensitive to how broadly the format is defined: under a broader definition that also removes some outlets on the basis of a cuisine label rather than a food format, the change exceeds the pre-registered tolerance. The pre-registration rejected that broader definition before the run, because a cuisine label is not a food format, so the pre-registered result stands. This note describes a limit of the check, not a finding about any kind of outlet.

**Replacement short form** (CSV `notes`):

> BER 2025: close to the tolerance; sensitive under a broader cuisine-label definition that the pre-registration rejected; pre-registered PASS stands.

**Also:** amend the code comment at L2210 to "D1a: diagnostic VALUES are analysis-log only; only the neutral note (no values) is published (maintainer decision 2026-12-04)".

**Verify:**
- In the four artefacts, no line contains both `broader` and a numeric `d=`/`d =`.
- `grep -n "0.092"` hits only the pre-existing, unrelated H3a/H3b/H1b CI and estimate cells.

### F2 (medium, apply before integration): D3 slot overstates "no change"

**Where:** `_h1b_d3_text` (L3709-3721). d = −0.041 is a change. It is a change within tolerance.

**Replacement:**
- PASS slot: "The H1b result does not change beyond the pre-registered tolerance when this format is removed."
- FAIL slot: "The H1b result changes by more than the pre-registered tolerance when this format is removed (H1b is sensitive to removing one food format)."

All other D3 wording stays verbatim.

### F3 (medium, apply before integration): Berlin coverage figures in the Hamburg text

This amends geo F1.

**Where:** `_H1B_D3_HEAD` (L3667-3674), as rendered in the HH doc (§1 H1b bullet and §H1b block). The text reads "about 37% … to about 79%", which is false for Hamburg.

**Fix:** generate the two figures per city from `coverage_by_snapshot` (first ≥2010 snapshot, last snapshot), rounded to whole percent.

**Replacement:**
- BER: unchanged ("about 37% of fast-food outlets in 2010 to about 79% in 2026").
- HH: "Cuisine tagging grew from about 33% of fast-food outlets in 2010 to about 74% in 2026 and is not random, …"

Changing the city figures in place is within D3; I wrote D3 and authorise this. Do not append a correction after a false sentence.

### F4 (medium, apply before integration): HH FAIL needs the R8 construct statement and a non-attribution guard

This applies D4c and the R8 domain rule from #355.

**Where:** the HH doc §H1b robustness block, directly after the D3 paragraph, and once in the §1 H1b bullet after the D3 text. It applies only to cities whose row FAILs.

**Why:** R8 says "every Hamburg H1a–c statement must name the construct". This FAIL is the result in the suite most open to an ethnic misreading.

**Replacement (insert):**

> Without this format the Hamburg association stays positive (rho 0.304 [0.119, 0.469], against 0.380 on the same 96 areas) but is smaller by more than the pre-registered tolerance. The Hamburg status class is the seven-indicator Sozialmonitoring composite (§2), so this check cannot say which part of that composite the change relates to. The result says nothing about who runs, works at or visits these outlets, or about the people who live in these areas.

### F5 (low, follow-up only, not for #366)

Covered by the D5d ruling above: optional rewording of the pre-existing HH §2 construct sentence in a separate ticket, with domain review.

## Review of geo F1-F5 (domain lens)

**Geo F1: amend.** Replace the figures in place, as in F3 ("about 33% … about 74%"). Do not append "In Hamburg the share was 32.7% …" after a sentence that is false for Hamburg.

**Geo F2: accept** as written. It is HH boundary wording. Make the sentence city-conditional in the generator so the Berlin text stays unchanged.

**Geo F3: accept, amended.**
- Merged into the F1 replacement prose.
- "Do not name the internal diagnostic value" is upheld; see the ruling above.
- Factual correction for the record: geo's "Checks without findings" says the diagnostic values are not published. At 2eddc83a9 they were published, since commit 7edde22bb. Geo's F3 instruction already matches my ruling, so the lenses do not conflict.

**Geo F4: amend.** The original wording "a true format effect" reads as causal and as being about the format. The sign is also left uninterpreted. Replacement text, under the HH spatial-missingness table (both HH panels):

> From 2021 to 2026, cuisine-tag coverage is higher in Gebiete with a more disadvantaged status class (rho +0.14 to +0.24, 27 to 31 areas; every reported CI includes 0, and some snapshots have too few clusters for a CI). Differences in tagging between areas may therefore contribute to the FAIL; the check cannot separate them from differences in where outlets of this format actually are. The Hamburg rows rest on few areas (50 to 99 matched), so they are imprecise. None of this says anything about who runs, works at or visits these outlets.

**Geo F5: accept** as optional. It has no domain impact.

## Overall public framing

**Acceptable as a descriptive robustness check once F1-F4 are applied.**

- The row is labelled by food format.
- It carries the operator/visitor disclaimer and the not-displacement, not-causal sentence.
- It publishes only city aggregates (D5a).
- It keeps the pre-registered verdicts unchanged after the run.

Site copy stays unchanged until integration, as consult §6 requires. If a later site rendering of this row omits the F4 sentence for Hamburg, it is a new D4c/R8 issue and needs domain review.
