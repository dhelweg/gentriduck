# #370 / ADR-0027 — geo-data-scientist sign-off (R4 combined session, geo lens)

Verdict: PASS

Scope: process-only change (model/effort map, R1–R6, detached builds, devmode cadence, retirement of
`docs/handoff/` for `handoff:` commits). No index, indicator, weight, normalisation, CRS, or spatial
aggregation is touched. R4 was used on this ticket legitimately: one coherent process change.

## Reasoning
- **R-C1 is intact.** CLAUDE.md §Cost profile states R4 still requires two `Verdict: PASS` files and
  that `concerns` or a conflict between lenses means separate spawns. The gate stays binding.
- **R2/R3 (trust in build-result files).** Acceptable because results are pinned to a SHA, reviewers
  may always rebuild, and R2 still requires builds for any SQL/seed/YAML delta. Residual risk: a stale
  or mis-attributed result file. See G3.
- **Sonnet/medium default, Opus via R6.** Acceptable for small sign-offs. Spatial-statistical
  subtleties (MAUP, CRS, leakage, completeness-bias correction) are named R6 triggers in CLAUDE.md
  ("statistical subtlety"). The signer's own judgment decides escalation, which is the right owner.
- **2-turn sign-off rule.** Acceptable because the alternative to a file is `concerns` with the full
  findings list, never a silent PASS. Time pressure therefore fails closed.
- **R4 exclusion list.** Incomplete (G1, G2). #390 showed that a rounding change alters published
  values while looking like a "small" fix, so it could have been classed as R4-eligible.

## Findings ID list (non-blocking; apply in the same ticket if cheap, else follow-up)
- **G1 (exclusion list).** In ADR-0027 §4 R4 and CLAUDE.md, replace
  "R4 never applies to pre-registrations, new indicators, weight or normalisation changes, or new spatial methods."
  with
  "R4 never applies to pre-registrations, new indicators, weight or normalisation changes, new spatial methods, changes to rounding, tie or ranking policy that alter published values, or changes to the leakage guard (R-C3) or evaluation metrics/baselines."
- **G2 (default when unsure).** Append to R4: "If eligibility is in doubt, either signer may require separate spawns; the PM must comply."
- **G3 (R3 provenance).** Append to R3: "A build-result file whose SHA differs from the reviewed HEAD is invalid; the reviewer rebuilds."
