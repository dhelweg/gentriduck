# #390 build determinism: gentrification-domain-expert sign-off (R-C1)

- **Date:** 2026-12-03. **Branch:** `feat/390-build-determinism` (HEAD `493f19b7b`, which
  includes the geo-DS PASS).
- **Reviewed:** `docs/epic-c/390-rounding-note.md` (in full, with focus on sections 4, 7 and 8
  and "Scope of the determinism claim"), `docs/epic-c/390-geo-signoff.md`, and the reader-facing
  OA logic in `web/pages/berlin/area/[code].md` (the `>= 1.15` "leans toward" filter and the
  `pct_vs_baseline` display transform).
- **Lens:** public framing and reader-facing meaning. Statistical soundness is the geo-DS gate
  and is not re-litigated here.

**Verdict: PASS**

The two wording changes D1 and D2 below are required. They are low severity and do not block
integration if they are applied in the same branch.

## Reasoning

1. **No reader-facing meaning changes.** The ticket changes no weight, indicator, threshold,
   normalisation target or spatial method. It changes how sums are accumulated and the precision
   at which values are stored. Section 7 compares every non-double column of all 20 serving
   tables against the published snapshot and finds 0 differing rows. That covers the OA min-base
   flags, `is_thin_base`, `wohnlage_low_n`, the dominance labels `top_child` / `is_top_tied` /
   `n_top_tied`, `typology_stage`, and the hotspot and index classes. It also finds 0 inverted
   and 0 genuinely merged pairs in every ranked column. So no class, flag, ranking, leading-type
   or dominance label that a reader sees changes. The largest value shift is 1.3e-9
   (`gentrification_delta`), which is many orders of magnitude below any displayed precision.
   The area-page "commercial mix leans toward ..." sentence uses an `oa_domain >= 1.15` cut, and
   the nearest value is 1.3e-5 away from it (section 4). The sentence therefore cannot change.
2. **The thesis findings are unaffected.** The lead-lag reading (POI dynamism as predictor,
   social status as outcome) and the Epic B directional comparison depend on ranks, classes and
   Spearman correlations. Merging noise ties (< 1e-12) into exact ties restores ties that are
   mathematically real. That is a fidelity improvement, not a substantive change. The
   `oa_type` pair 8.3e-10 apart is one pair out of 753,380 values, at the type level. It does not
   reach any published domain-level statement.
3. **The 14.975 cell (BER 04041136 / 2010 / "Other").** An offering advantage of 14.975 means
   that "Other" POI make up about 15 times their citywide share in this area, or about +1,397%
   against the baseline. Whether that prints as 14.97 or 14.98 is a formatter convention on an
   exact half step. It is not a data question. The difference is 0.07% of the value. It changes no
   sort order, no `>= 1.15` filter result and no interpretation. The real defect, a digit that
   flipped between builds of the same data, is fixed. A reader-facing note on this one cell would
   draw attention to false precision that the indicator does not have, and I advise against it.
   A ratio built from OSM POI counts at PLR level is not meaningful to the second decimal.
   Leave the display as it is.
4. **Overclaim check.**
   - "Bit-identical" is correctly scoped by the new "Scope of the determinism claim" paragraph.
     It now says that the z-scores are statistically stable, not stable by construction (geo G1).
   - Section 6 and the scope paragraph both rest on one build pair. The note says so, and that
     is acceptable.
   - Two sentences still claim more than the evidence shows (D1, D2).
   - Section 8 points to a web-build log "named in the hand-off". A committed methodology note
     should not depend on an external, unnamed artefact for a claim (D3).

## Findings ID list (ADR-0027 R5: complete, single pass)

- **D1 (low, required text change).** In section 4, the final paragraph says "No class cut,
  flag or filter sits within noise of a value, so none can flip." The table lists only six
  thresholds. The `gentrification_index` classes, `typology_stage` and the dominance labels are
  not listed. They are covered by the direct comparison in section 7, not by a proximity check.
  Replace the paragraph's first sentence with:
  > "No threshold in the table above sits within noise of a value (nearest 1.3e-5), so none of
  > them can flip. Classes and labels that are not threshold-checked here (`gentrification_index`
  > hotspot, index class and typology, `typology_stage`, dominance `top_child` / `is_top_tied`)
  > were compared directly against the pre-change snapshot instead: 0 changes (section 7)."
- **D2 (low, required text change).** In "Scope of the determinism claim", the sentence "Such a
  flip cannot change any flag, class or rank inversion." is too strong for the z-scores. A 1e-9
  flip of a value that is in an exact tie with another value could break that tie. That would
  move an average rank by 0.5, or move a rank- or quantile-based class assignment at a boundary.
  This is unlikely and immaterial, but it is not impossible. Replace that sentence with:
  > "Such a flip moves a value by 1e-9. That cannot cross any threshold checked in section 4
  > (nearest value 1e-5 away) or invert two genuinely distinct values (smallest genuine z-score
  > gap 4.8e-8, section 2.1). At most, it could split an exact tie, with a negligible effect on
  > average ranks. On the evidenced build pair, flags, classes and ranks are identical
  > (sections 6 and 7)."
- **D3 (low, required text change).** In section 8, replace the final sentence ("Built-page
  check: see the web-build log named in the hand-off (not verified when this note was
  written).") with:
  > "Built-page check: not performed for this note. The stored value is now identical in every
  > build, so the printed digit is stable whichever formatter the page uses. Whether it reads 14.97
  > or 14.98 is a formatter convention on an exact half step, not a data change: a 0.01
  > difference on a ratio of about 15 (about +1,397% against the citywide share). It changes no
  > sort order, filter or label, so no reader-facing note is added (domain sign-off D3)."
- **D4 (info, optional, not required for this PASS).** When the public methodology page (Epic
  G2) is next revised, consider one generic sentence in its limitations section: "Values are
  stored to 9 decimals and displayed rounded; the last displayed digit can differ by one between
  tools that round an exact half step differently. Offering-advantage ratios are not meaningful
  beyond the first decimal." This frames precision honestly without singling out one cell.
- **D5 (info, no change).** Geo G1 to G3 and the F2/F4 acceptances are consistent with domain
  validity. Leaving the pre-2021 price blends and `indicator_value` unrounded preserves real
  ordering, which is the more faithful choice for the EWR indicators.
