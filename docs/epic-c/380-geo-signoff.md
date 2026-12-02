# #380 geo-data-scientist sign-off: round `dynamism_score_improved` to 9 decimals

- **Date:** 2026-12-02. **Branch/commit:** `feat/380-dynamism-rounding` @ `80faf2bee`.
- **Scope:** `int_poi_status_dynamism_improved.sql`, `int_poi_status_dynamism_improved_pre2021.sql`
  (`dynamism_score_improved = round(z, 9)`). Evidence note: `docs/epic-c/380-rounding-note.md`.
- **Precedent:** `docs/epic-c/363-geo-tolerance-note.md` §7 (same treatment of `status_score_improved`).

## Independent verification

I re-ran the checks read-only with in-memory DuckDB over the before/after1/after2 parquet snapshots.
I did not open the warehouse. Partition = `city_code x snapshot_year` (or `period_yyyymm` for the mart).

| Check | imp 2021 | imp pre2021 | GI improved |
|---|---|---|---|
| Distinct values before | 9,502 | 4,360 | 3,180 |
| Gaps < 1e-12 (noise ties); max gap | 74; 2.4e-15 | 124; 7.2e-16 | 67; 2.4e-15 |
| Gaps in [1e-12, 1e-9) | 0 | 0 | 0 |
| Smallest genuine gap | 1.87e-8 | 1.67e-6 | 1.56e-6 |
| Distinct after `round(,9)` | 9,428 | 4,236 | 3,113 |
| After != round(before) | 0 | 0 | 0 |
| Rank inversions (pairwise) | 0 | 0 | 0 |
| Build 1 vs build 2 differing rows | 0 / 10,191 | 0 / 5,566 | 0 / 3,411 |
| Closest value to a half-step | 1.9e-14 | 1.7e-13 | 3.4e-13 |

Non-NULL `dynamism_class` / `status_class` in the improved rows: 0. Every claim in the note reproduces.

## Judgement

- **Is 9 decimals right?** Yes. There is a clean empty band between the noise (<= 2.4e-15) and
  genuine separation (>= 1.87e-8). 1e-9 sits about 6 orders above the noise and at least 18x below
  the smallest real gap. Rounding merges exactly the noise-split ties and preserves all strict
  orderings, so Spearman average ranks and any future rank consumer agree. A z-score resolved to
  1e-9 has no substantive meaning lost.
- **Residual half-step exposure:** acceptable. The worst case is a single 1e-9 flip on a handful
  of values. That cannot create or break a tie, because genuine gaps are >= 1.87e-8, and there is
  no class cut on this column (the improved-variant classes are NULL by construction). The exposure
  is the same one already accepted for `status_score_improved` in #363.
- **Note for later:** the margin of 1.87e-8 in lor_2021 is about 19 rounding steps. That is enough
  now. If a future variant adds class cuts or ranks this column, or the gap ever falls below
  about 1e-8, re-run this tie-margin check (the #363 §7 procedure).

Verdict: PASS
