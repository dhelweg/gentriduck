---
name: de-review
description: The independent review workflow for Gentriduck data-engineering work — read the diff, run the build/tests/lint, check correctness against the SPEC, and return a structured approve/changes verdict. Use to review a data-engineer's task before merge. The reviewer never edits.
---

# de-review — independent review workflow

You are reviewing in a **fresh context**. Verify; don't trust the coder's summary. **Never edit** —
report findings for the coder to fix.

1. **Read the SPEC** (issue acceptance criteria + non-goals) and the **diff**: `git diff main...HEAD`.
2. **Reproduce the gate yourself:** `uv run poe build`, `uv run poe test`, `uv run poe lint`. Don't
   accept "passes locally" — run it.
3. **Check:**
   - Correctness vs the SPEC; acceptance criteria actually demonstrable.
   - dbt tests present and *meaningful* (not just `not_null` on one column); mart contracts respected (ADR-0004).
   - `dim_city`/`dim_area` used — no Berlin hard-coding in shared models (ADR-0005).
   - No large/binary/secret files added; only small goldens committed.
   - For B: findings agree *directionally* with the paper (exact match not required); divergences documented.
   - Any new tool/library/source was cleared via an ADR.
   - **Grounding rule (R-C2):** For each new or changed methodology choice (indicator, weight,
     normalization, spatial method), verify a citation appears in the SQL/Python comment naming
     the thesis section, codebook entry, or literature source. Flag any uncited methodology change
     as `high` severity in the verdict.
   - **D5d standing check (#398 F4):** no published artefact carries a cuisine label. Confirm
     `transform/tests/test_no_area_level_cuisine_labels.sql` still passes and covers every
     serving export. Pattern: no column name matching `cuisine|kebab|doner|döner`, and no text
     value (lower-cased) matching `\b(turkish|arab\w*|kebab|d[öo]ner|migrant|ethnic)\b`. The only
     exception is the internal cuisine-map seed rationale column, which is not exported.
4. **Verdict (JSON):**
   ```json
   { "verdict": "approve" | "changes",
     "ran": ["poe build", "poe test", "poe lint"],
     "findings": [ {"severity": "high|med|low", "where": "path:line", "issue": "...", "fix": "..."} ] }
   ```
   Default to `changes` if acceptance can't be demonstrated. Loop with the coder until `approve`, then
   the PM merges (methodology sign-off first for methodical tasks).

## Cost rules (ADR-0027 R1–R3, R5, R6)
- **First pass (R3):** start from the acceptance criteria, the diff, and the implementer's
  build-result file for the same SHA. Rebuild if that evidence is missing, stale or contradictory,
  or whenever you are in doubt.
- **Re-check (R1):** verify the previous finding IDs against `git diff <reviewed-sha>..HEAD` and
  check the delta for regressions only.
- **Text-only delta (R2):** run lint and no full build. Record
  `text-only delta, build skipped (R2)`.
- **R5:** give every finding an ID, all in one pass.
- **R6:** ask the PM for an Opus re-review with a stated reason.
