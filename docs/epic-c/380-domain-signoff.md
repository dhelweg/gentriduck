# #380 domain sign-off: round `dynamism_score_improved` to 9 decimals

- **Reviewer:** gentrification-domain-expert
- **Date:** 2026-12-02
- **Reviewed:** branch `feat/380-dynamism-rounding`, commit 80faf2bee:
  `int_poi_status_dynamism_improved.sql`, `int_poi_status_dynamism_improved_pre2021.sql`, and the
  evidence note `docs/epic-c/380-rounding-note.md`.
- **Scope:** domain validity and public framing. Statistical soundness (the size of the rounding
  step, tie margin, half-step exposure) is the geo-DS's half (`docs/epic-c/380-geo-signoff.md`).

```json
{
  "verdict": "pass",
  "domain_rationale": "A numerical determinism fix on a curated POI predictor column. The construct, sign convention, predictor role and never-blend separation are all unchanged, and no published page or finding reads this column.",
  "theory_risks": [],
  "recommendations": [
    "If a later ticket surfaces the improved dynamism_index publicly or gives it a class cut, that ticket re-runs the #363 §7 tie-margin check and gets its own domain review of framing."
  ]
}
```

## 1. Substantive and theory-bearing claims: none change

- **Construct unchanged.** `dynamism_score_improved` stays a per-(city, year) z-score of
  `amenity_share_yoy_change` for the tier-weighted amenity composite (ADR-0018 curated basket). Only
  the representation changes: values are stored to 1e-9 on a z-scale. A z-score resolved to a
  billionth of a standard deviation keeps all of its substantive meaning.
- **Role unchanged.** The column stays a lead-side **predictor** (schema.yml: "D3 PREDICTOR ...
  NOT an outcome; never blended with the faithful dynamism_score"). Nothing moves across the
  predictor/outcome line of the 2018 thesis's lead-lag hypothesis. It is still separate from the MSS
  D2 Dynamik outcome, which the `live_data` variant carries.
- **Sign and order unchanged.** The note reports 0 rank inversions in all three sets. Only pairs
  that were apart by at most 2.4e-15 before the change are tied after it. Those pairs are equal in
  exact arithmetic, so the merge brings the stored values back in line with the definition.
- **No class or typology effect.** The `improved` variant has no class cut on `dynamism_index`.
  `dynamism_class`, `status_class`, `typology_stage` and `stage_number` are NULL by construction.
  No gentrification stage, status trajectory or Dangschat-style phase assignment can move.
- **No change to the disinvestment pole.** `disinvestment_score_improved` stays unrounded and
  separate. The opposite-pole marker (Smith 1979) is not affected and is not pooled.

## 2. Consumer claims: verified by grep (warehouse not opened)

- **`analysis/`:** no script reads `dynamism_score_improved`. The only improved-lineage reader,
  `c_three_way_comparison.py`, selects `status_index`/`status_score_improved` only (Part 1
  `imp.variant = 'improved'`, Part 2 and the common-sample cut on `_pre2021`). `backtest_index.py`
  reads `dynamism_index` with `variant = 'live_data'` only (MSS D2). The other scripts read
  `int_poi_offering_advantage` (faithful) or other models, not the improved dynamism column.
- **dbt downstream:** `int_gentrification_ts` passes the column to
  `gentrification_index.dynamism_index` for `variant = 'improved'`. `mart_area_rollup_stage_mix`
  filters `variant = 'live_data'`. `fct_gentrification_trajectory` reads `int_gentrification_ts`'s
  `status_index`/`dynamik_index`/`typology_stage`, not the improved columns.
  `mart_ortsteil_plr_stage_mix` is stage-based (`live_data`).
- **`web/`:** the serving parquet carries all variants. So I checked every `sql` block in
  `web/pages` that touches `gentrification_index` or `dynamism_index`. Every block filters
  `variant = 'live_data'`, except `index.md`'s `latest_period`/`headline`/`stage_distribution`.
  Those three take the variant from a dropdown with only two options, `live_data` and `standard`.
  `improved` is not offered. The other two flagged blocks (Hamburg `trajectory_mix`) read
  `fct_gentrification_trajectory`, not this column. No page, component or source names
  `'improved'` as a variant filter.
- **`docs/methodology/`:** the only mention is in `D3-brw-wire-geo-signoff.md:64`. It is a
  historical note on which columns substitute for a status/dynamism replacement, and it makes no
  claim about precision. `index-definition.md` describes the improved OA columns as predictors and
  makes no claim about precision.
- **Public methodology page:** §7 ("Faithful vs improved") reports only the status-side Spearman
  results (`status_score_improved`). It does not mention or chart the improved dynamism column.

The claims in the note hold: nothing in `analysis/` or `web/` reads the improved `dynamism_index`,
and no public page or finding changes.

## 3. Public text: no update needed

- No published number, chart or sentence depends on this column, so there is nothing to restate.
- The C1 findings' `CHANGE_NOTES` entry in `c_three_way_comparison.py` (#363) correctly describes
  only `status_score_improved`. This change does not alter the C1 output, so no new change note is
  owed. Adding one would suggest a findings change that did not happen.
- The methodology page does not need a determinism disclosure for a column it does not show.

## 4. Comments in the two models: no framing problems

- The `#380` comments are purely numerical ("noise-split ties", "genuine within-year gap", "drift
  <= 5.8e-14 between builds"). They make no claim about neighbourhoods, residents, upgrading or
  displacement, and do not suggest that the column is an outcome or a class.
- "Genuine" refers to numerical separation, not to substantive significance. That is clear in
  context, because it sits next to gap magnitudes.
- Both comments cite the grounding (`363-geo-tolerance-note` §7) and the evidence note, so R-C2
  is met.
- Cosmetic only, not blocking: in `int_poi_status_dynamism_improved.sql` the `#380` lines sit at
  the end of the comment block above the `status_score_improved` expression, rather than above the
  `dynamism_score_improved` expression. The text names the column explicitly, so it does not
  mislead a reader.

Verdict: PASS
