# #376 trajectory display labels — geo-DS sign-off (R-C1)

Scope: `feat/376-trajectory-labels`, commits b0201024f (dbt) and 65e548c2f (web), on develop 070689520.
Co-sign requested by `docs/epic-g/376-trajectory-label-proposal.md` §7. The check is whether the public text matches the classification rule.
Data checks were run on `data/serving/fct_gentrification_trajectory.parquet` (read-only). The warehouse was not opened.

## 1. Rule unchanged; label mapping

- `git diff 070689520..b0201024f -- fct_gentrification_trajectory.sql` only appends the
  `trajectory_label` column after the existing columns. The thresholds, the CASE order, the
  `n_editions <= 1` → `mixed` branch, the mean and range conditions and the #159 window are all
  unchanged. **OK.**
- improving / declining: the rule is the **net first-vs-last** `status_delta` (≤ −1 / ≥ +1). Interior
  editions are ignored. "Status class rose/fell" is a correct net description. On the area page,
  `|delta|` gives "by one / by 2 status classes", which is correct (the observed |delta| is 1–2). **OK.**
- stable-established = first ≤ 2, last ≤ 2, mean ≤ 2.5 and range ≤ 1. Delta is 0 here, so first = last ∈ {1,2}. Classes 1 and 2 are hoch and mittel, so
  "middle or high" matches the end-point bounds exactly. The label is not exact for every reading in between:
  range ≤ 1 allows a class-3 reading in between. This happens for 10 BER areas and 15 HH areas. The legend
  discloses it ("never more than one class away in between"). **OK.**
- persistently-deprived: this mirrors the case above (first = last ∈ {3,4}, which are niedrig and sehr niedrig). "Low or very low" is exact for the end-points. A class-2 reading in between occurs for 6 BER areas and 13 HH areas, and the legend discloses it. **OK.**
- `mixed` split: when n_editions ≥ 2 the label is "No clear direction", and when it is ≤ 1 the label is "Too few readings". Both match the rule. There are 3 HH
  single-edition areas. A NULL n_editions gives a NULL label, which the tests catch. **OK.**

## 2. Public text

- **Direction wording in the legend contradicts the numeric scale (required change).** The legend first gives
  the scale as "1 = least deprived … 4 = most deprived". It then says "*Status class rose* or *fell*: the
  latest class is higher or lower than the first." Read against that scale, "higher class" means a
  higher number, which is **more** deprived. That is the opposite of what "rose" means: a rise is `status_delta ≤ −1`, i.e. a lower number.
  Getting this sign wrong reverses the meaning of the label.
- **The "No clear direction" definition does not cover every `mixed` case (required change).** The legend says "back in
  its starting class after a larger swing". `mixed` with n ≥ 2 also covers areas where first = last and range ≤ 1, but the mean condition fails.
  Example: HH 100008 starts and ends in class 3, has a range of 1 and a mean of 2.429, and is classed `mixed`.
  This is 1 area today and could be more on future data. The public text states something the code does not do.
- Area-page sentence: "moved to a higher/lower status class". "Higher status class" reads more naturally than the legend wording, but it has
  the same numeric ambiguity. Recommend aligning it with the legend fix.
- Methodology section: the windows are right (BER lor_2021 2021–2025, three editions; HH 2019–2025). The statement that
  pre-window history is not described, and the "not a displacement verdict" caveat, are both accurate. **OK.**
- BigValue titles "Status trajectory, 2021–2025" / "2019–2025" are hard-coded:
  - BER: 535/536 areas span 2021–2025. 1 area spans 2021–2023 (n = 2).
  - HH: 845/861 span 2019–2025. 16 do not: 3 have a single edition, and others have spans such as 2019–2022, 2020–2025 and 2024–2025.
  The title states the window, not each area's span, and the pace sentence underneath prints the actual
  `first_edition–last_edition`. So the title is defensible as "the window". Recommended (not required):
  word it as a window ("…, window 2019–2025"), or derive it from first/last edition.

## 3. Drift vs index-definition.md §3.5 (#386)

The new text follows the **code** (mean ≤/≥ 2.5, range ≤ 1, net first-vs-last). The only conflicts with
the code are the two items above. There is no new contradiction beyond #386.

## Required changes

1. Fix the direction wording in `web/components/TrajectoryLegend.svelte` so that it cannot be read against the numeric
   scale with the sign reversed. Example: "*Status class rose* or *fell*: the latest class is better (a
   lower number) or worse (a higher number) than the first." Apply the same disambiguation to the area-page
   direction phrases on both cities. These are domain-passed strings, so they need a domain re-check.
2. Widen the "No clear direction" definition so that it covers every `mixed` case with ≥ 2 readings. Example: "back in its
   starting class after a larger swing, or not consistently in one band". Alternatively, document that the mean
   condition can produce `mixed` without a larger swing.

Verdict: FAIL

---

## Re-check addendum (2026-12-02) — commits bed314aed, 407932124, 4c97e9936 (diff 65e548c2f..4c97e9936)

The FAIL above is kept for the record. This re-check covers the two required changes and the recommendations.

**Required change 1 (direction wording): resolved.**
- The legend now says "the latest class is better (a lower number) or worse (a higher number) than the first". That matches
  `fct_gentrification_trajectory.sql`: `improving` ⇔ `status_delta <= -1` (a lower index, less deprived) ⇔ "Status class rose".
  The data agrees: BER/HH `improving` rows have status_delta in [-2, -1], and `declining` rows have status_delta in [1, 2].
- The area-profile pace phrases (BER and HH) now read "moved to a better/worse status class". The HH district and Stadtteil
  takeaways read "moved to a better or worse status class". No sign-ambiguous "higher/lower" remains in these strings.

**Required change 2 ("No clear direction"): resolved.** The new text is "none of the above, for example back in its starting
class after a larger swing, or not consistently in one band". It is now a true residual definition, so it covers the
mean-condition case (HH 100008). Data: HH has 3 `No clear direction` areas, and the 3 single-edition `mixed` areas are labelled
"Too few readings". BER has 0 `mixed`.

**"N of M other" comparison: correct.** Checked against `data/serving/*.parquet` (read-only):
- BER 01100101 (Mitte): 25 "Stayed at middle or high" of 49 → page shows "24 of 48 other". OK.
- BER 08100102 (Neukölln): 24 of 46 → page shows "23 of 45 other". OK.
- HH 100001 (its Stadtteil, via mart_area_hierarchy): 4 of 8 → page shows "3 of 7 other". OK.
The match is now on trajectory_label, and the self-exclusion is applied.

**Title-year guard:** `transform/tests/test_376_trajectory_title_years_current.sql` (warn) matches my recommendation. Its
expected windows (BER lor_2021 2021–2025, HH current 2019–2025) agree with the data.

**Non-blocking follow-up:** the "with a usable trajectory" denominator counts every area in the group, including
"Too few readings" (n_editions ≤ 1) areas. This has no effect in BER (0 such areas). In HH it affects at most the Stadtteile
that contain one of the 3 single-edition Gebiete, where M could be overstated by 1. Suggest adding `n_editions >= 2` to the
mix queries, or changing the wording to "other areas with a trajectory".

Verdict: PASS

---

## Addendum 2026-12-02 — final confirm on 64978460e (status-class wording + F5)

**Wording.** The "better/worse" text has been replaced with "a higher-status class (a lower number) / a lower-status
class (a higher number)". This still settles the direction question for the 1 = least deprived … 4 = most deprived scale.
Each phrase now gives the direction and the number, so a reader can't take "higher" to mean more deprived. It also matches
the rule: improving means status_index_last < status_index_first. Area profiles say "moved to a higher-/lower-status
class". The HH district and Stadtteil takeaways use the neutral "moved to a different status class", and n_trending
counts improving + declining, so the text and the count agree. The built 4002 page has the new legend. The only
remaining "better/worse" hits are in other, already-existing caveat text on the page (stage descriptions, the POI note that over-representation "doesn't mean an area is better or worse", mapping-completeness note),
not in this feature's text.

**F5 (n_editions >= 2) is applied, and the counts are correct.** Checked against `data/serving/*.parquet` (read-only):
- Gebiet 4002 (Stadtteil 02104): 8 Gebiete, 4001 is "Too few readings" (n=1) → 7 usable, 6 others. Of those, 4004,
  4006, 4007 and 4010 have "Stayed at middle or high status" (4008 fell, 4009 low). The page shows "4 of 6 other". OK.
- Gebiet 1008 (Stadtteil 02101): 4 Gebiete, 1005 is "Too few readings" → others 1009 and 1010, both "Stayed at middle
  or high status". The page shows "2 of 2 other". OK. (Before F5 this would have read "2 of 3", so the fix matters.)

Verdict: PASS
