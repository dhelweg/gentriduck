# ADR-0027: Agentic coding cost profile by subscription tier

- **Status:** Accepted on 2026-12-02. The maintainer chose option **(a)**: everything including R4, the combined geo+domain pass, as an R-C1 clarification. The active tier is **T1 (Pro)**. See *Decision record* at the end.
- **Date:** 2026-12-02
- **Issue:** #370
- **Related:** ADR-0009 (Superpowers), ADR-0011 (develop/main and methodology gate R-C1), CLAUDE.md golden rule 3 (coder↔reviewer).
- **Baseline:** the #370 step-1 measurement (`docs/infra/370-cost-baseline.md`). It covers 2026-10-27 to 2026-12-02, 96 subagent runs and tickets #351–#383.

## 1. Context

On the current plan the setup hits usage limits far too often. The measurement found:

- **Capacity:** one 5-hour window is about 12M IET (input-equivalent tokens, defined in the baseline report). There were 22 limit hits in 37 days (20 five-hour, 2 weekly), about 108 h of five-hour stalls. 21 of the 22 hits landed inside a running subagent.
- **Who spends it:** implementers 51%, the PM 19%, sign-offs 16%, reviewers 13%.
- **Models:** 84 of 96 runs ran on Opus, although 5 roles say Sonnet in their frontmatter. The PM overrode the model on each spawn.
- **Re-checks:** 56% of ticket IET is spent after the first pass, and 77% for sign-offs. #371 took 73 turns; #376 took 12 runs for a wording change.
- **Build waits:**
  - Prompt-cache expiry during build waits costs 66M IET, 23% of the total. Full dbt builds take 13 min and web builds 25 min, against a 5-minute cache TTL.
  - Polling the builds cost a further 15M IET.
  - 7 full rebuilds ran after Markdown-only fixes, plus 9 after no detected change.
- **PM session:** a single PM context of 280k median, with a 1-hour cache TTL and 3 compactions in 37 days.
- **Handoff folder:** `docs/handoff/` holds 271 live files (about 243k tokens), and QA-9 archiving has lapsed. The devmode loop itself is unmeasured: no transcripts are on this machine.

### Plan facts (checked 2026-12-02)

| Fact | Source |
|---|---|
| Pro, Max and Ultra all have a weekly limit. Pro and Max also have a 5-hour session limit; verified Ultra accounts do not. | support.claude.com/en/articles/11145838 |
| Max and Ultra have a **separate weekly Fable limit**. | same |
| Claude and Claude Code share the same limits, including in IDEs. | same |
| Max offers "5x" and a higher ("20x") tier. | Search snippet of support.claude.com/en/articles/11014257. The fetch returned 404, so this is **unverified**. |
| `/code-review ultra` is a research preview. Pro, Max and Ultra each get 3 one-time free runs. After that it costs about $5–25 per review in usage credits, **outside** plan usage. It takes 5–15 min, has a 500-file / 8,000-line cap, and is unavailable under ZDR. | code.claude.com/docs/en/ultrareview |
| Team/Enterprise **premium seats** include Claude Code. Admins can enable extra usage at API rates, with per-user caps. | anthropic.com/news/claude-code-on-team-and-enterprise |

**Not verifiable from official pages today:**

- exact token or message allowances per tier;
- prices;
- Fable availability on Team seats;
- Opus vs Sonnet weighting against limits.

The tier sizes below are therefore expressed as **multiples of the measured 12M-IET window**, not as vendor numbers. Re-check them with `/usage` after the first week.

**Usage credits are paid and opt-in.** Under golden rule 1 they are a maintainer spending choice, never a default dependency. Paid ultrareview runs fall under the same rule.

## 2. Decision

1. **The model and effort map lives in the frontmatter, and spawns honour it.** The PM must not pass a per-spawn `model` override unless the escalation rule in section 4 applies. Implementers and the DE reviewer run Sonnet. Opus is reserved for the two methodology signers, the architect, and escalations.
2. **Adopt the gate-preserving review-cost rules in section 4.** They change *how much context* a re-check reads. They do not change *who* must pass.
3. **Build discipline:**
   - No agent waits on a full build inside a live context.
   - Long builds run detached via one script and write a result file. The agent hands back and the PM resumes it, or spawns a fresh small-context agent, on completion.
   - Full builds are reserved for the first pass and the final pre-integration check.
   - Fixes that touch text only get no rebuild.
4. **Devmode is throttled to a tier cadence.** Handoffs are compacted by rule: no no-op files, and anything older than 7 days is archived into one digest.
5. **Each tier gets a profile** (section 3), selected by one variable, `GD_TIER`, in `ops/gentriduck-devmode.sh` and stated in CLAUDE.md.
6. **ADR-0009 (Superpowers) stays, trimmed.** Keep `verification-before-completion` and `systematic-debugging`, which are cheap and on demand. Make `brainstorming` and `writing-skills` opt-in per ticket, never auto-loaded in implementer or reviewer runs. Each loaded skill is resident context that is re-read on every call, and the 94% cache-read share makes resident context the dominant cost. Recording this as an ADR-0009 amendment is the maintainer's call.

## 3. Per-tier profiles

Effort uses `low`, `medium` and `high`. The baseline PM was Opus at `high`.

| | **T1 Pro (smallest)** | **T2 Max 5x** | **T3 Max 20x / Ultra (Fable + ultrareview)** | **T4 Team/Enterprise premium seats** |
|---|---|---|---|---|
| Assumed window | ≈ 1/5 of T2. Size by `/usage`, not by vendor figures. | ≈ the measured plan (12M IET per 5 h) | ≈ 4× T2, and no 5-h cap on verified Ultra | per seat ≈ T2. Extra usage is opt-in and paid. |
| PM | Sonnet, low. Interactive only. | Sonnet, medium | Sonnet, medium | Sonnet, medium (one PM seat) |
| data-engineer / web-engineer | Sonnet, medium | Sonnet, medium | Sonnet, high | Sonnet, high, each on its own seat/user |
| DE / web reviewer | Sonnet, low (diff-plus-summary) | Sonnet, medium | Sonnet, medium. The web reviewer moves Opus to Sonnet. | Sonnet, medium |
| geo-DS | Sonnet, medium. Opus only for pre-registration. | Opus, low | Opus, medium | Opus, low |
| domain expert | Sonnet, medium. Opus only for pre-registration. | Opus, medium (from high) | Opus or Fable, high. Fable draws on its own weekly pool. | Opus, medium |
| architect | Opus, low | Opus, low | Opus or Fable, low | Opus, low |
| Combined geo+domain pass (section 4, R4) | always, where allowed | default | optional | default |
| Parallel cap (subagents at once) | 1 | 2 (one build at a time) | 3 (max 2 heavy builds) | 1 per seat; at most 2 tickets in flight per human |
| Devmode cadence | **off**. Interactive sessions only, about 1 per day. | Board scan every 2 h in working hours, sleep at night; at most 1 ticket in flight | Scan every 60 min, 24/7; at most 2 tickets | Scan every 60 min in working hours; one devmode PM per org |
| `/code-review ultra` | not used | not used | free runs, then optional before the **weekly develop→main PR**. Maintainer-launched and paid; it never replaces de-review or the gate. | same as T3, under an admin spend cap |
| Expected throughput per week | web-only 2, dbt 2, dbt+web 0–1, methodology 1 small | web-only 6, dbt 6, dbt+web 2, methodology 2 (1 substantive) | web-only 15+, dbt 15+, dbt+web 6, methodology 5 (2 substantive). The binding constraint is human gates, not tokens. | about T2 × seats, minus gate latency |

The throughput figures are derived from the "after" budgets in section 5:

- **T2:** about 25 usable windows per week at about 300M IET per week. The weekly hit came at 140M IET in 7 days, so the weekly cap is the real bound at about 140M IET. With 30% headroom, about 100M IET per week is usable.
- **T1:** about 20M IET per week.
- **T3:** about 400M IET per week.

These are order-of-magnitude figures, given baseline n = 3–10 per type.

## 4. Gate-preserving review-cost rules (R-C1 and the coder↔reviewer rule unchanged)

**Invariants these rules never touch:**

1. Every implementer change gets an independent reviewer `pass`.
2. Methodology-bearing work cannot reach `develop` without a geo-DS `Verdict: PASS` and a domain `Verdict: PASS` sign-off file (R-C1, ADR-0011).
3. The loop is capped at about 3 iterations, then escalates to the maintainer.
4. R-C2 citation checks still apply.

The rules only shrink the *input* to re-checks.

- **R1, fix-list re-checks.** A re-check is a **fresh spawn, not a `SendMessage` continuation**. Its input is:
  - the previous findings list (IDs);
  - the fix commit diff (`git diff <reviewed-sha>..HEAD`);
  - a 10-line implementer summary.

  The reviewer verifies each finding ID and scans the delta for regressions only. It does not reread the ticket history. It may widen scope only by naming a concrete risk in the delta. *Reason:* continuations re-read contexts of 200–550k on every call; a fresh re-check is about 30–60k.
- **R2, no rebuild for text-only fixes.** If the delta touches only prose, the re-check runs no full build. Prose means `docs/**/*.md`, `*.md` outside `web/pages`, and in `web/pages/*.md` only lines outside fenced `sql` / Evidence-component blocks. It runs `uv run poe lint`, plus `npm run sources` / `dbt build --select` only for touched models. The reviewer records "text-only delta, build skipped (R2)" in its verdict. Any delta in code, SQL blocks, seeds or YAML still requires the relevant build.
  - *Interaction with memory rule "web build before integrate":* a passing web build must exist **on the integrated SHA**. When R2 skips mid-loop builds, the PM runs **one** final web build before the develop merge. No more than one build per ticket is saved, but never the last one.
- **R3, diff-plus-summary first-pass reviews.** A first-pass reviewer gets:
  - the ticket acceptance criteria;
  - `git diff develop...HEAD --stat` plus the diff;
  - the implementer's test and build evidence: the result file from the detached build, with its SHA.

  It reruns builds only when evidence is missing, stale (SHA mismatch), or contradicts the diff. Reviewing someone else's run output for the same SHA is still independent verification; the reviewer can always rebuild if in doubt. A build-result file whose SHA differs from the reviewed HEAD is invalid, and the reviewer rebuilds (G3).
- **R4, combined geo+domain pass.** When a ticket's methodology content is one coherent change, the PM spawns **one** sign-off session that runs the geo-DS and domain-expert prompts back to back. For example: a wording or label change, a divergence note, or an erratum. That session produces **two separate sign-off files, each with its own verdict and its own reasoning section**.
  - R4 is not allowed for pre-registrations, new indicators, weight or normalisation changes, new spatial methods, changes to rounding, tie or ranking policy that alter published values, changes to the leakage guard (R-C3) or to evaluation metrics/baselines, or new or changed ethics/limitations statements on the public methodology page. *(Amended by the #370 sign-offs, G1 and D3.)* Those keep two independent spawns, because independence matters most there.
  - If either lens finds `concerns`, or the two lenses conflict, the combined pass stops and the ticket returns to separate spawns.
  - R-C1 still sees two `Verdict: PASS` files.
  - If eligibility is in doubt, either signer may require separate spawns, and the PM must comply (G2).
  - The combined session writes each lens's findings before reading the other lens's verdict, and each file states that it was produced under R4 (D2).
  - Because R4 binds the gate, its adoption needs explicit maintainer OK as an R-C1 clarification.
- **R5, sign-off batching of rounds.** A sign-off FAIL must list **all** wording and textual findings in one pass, with suggested replacement text. Re-checks under R1 verify only those findings. This targets #376-type ping-pong: 3 domain rounds plus 3 geo rounds.
- **R6, escalation instead of upsizing.** A reviewer may request an Opus re-review only with a stated reason, such as a statistical subtlety or a cross-model check. The PM logs it in the ticket. This prevents silent Opus defaults.

## 5. Budget per ticket type (IET including PM; medians)

| type | baseline (n) | windows before | target after | windows after | main levers |
|---|---|---|---|---|---|
| web-only | 4.7M (4) | 0.40 | ~2.5M | 0.2 | Sonnet implementer/reviewer, detached build, R1–R3 |
| dbt | 4.1M (5) | 0.35 | ~2.3M | 0.2 | Sonnet honoured, `--select` builds, R1 |
| dbt+web | 16.1M (3) | 1.37 | ~8M | 0.7 | detached builds (cache), R1–R3, one final web build |
| methodology, small (erratum/wording) | 1.4–3.5M | 0.1–0.3 | ~1–2M | ≤0.15 | R4 + R5 |
| methodology, substantive | 11.2M (10; 68M max) | 0.95 | ~6M; hard stop at 20M | 0.5 | R1, R5, fresh-spawn sign-offs, 20M escalation trigger |

**Hard budget trigger.** When a ticket passes 2× its type target, the PM pauses and asks the maintainer to split or proceed. The PM tracks this via `/usage` deltas at handoff.

## 6. Change list (file → edit). All edits need maintainer OK.

| # | File | Edit |
|---|---|---|
| C1 | `.claude/agents/project-manager.md` | Add a "Cost rules" section with these points: (a) **never override `model`** on spawn except under R6; (b) re-checks are fresh spawns under R1–R3, not `SendMessage` continuations; (c) parallel cap per `GD_TIER`; (d) budget trigger from section 5; (e) `/compact` at every ticket boundary, and no 1-h-cache idling, so the PM should end the session or compact before long waits; (f) handoff compaction rule (C9). Fix `effort: normal`: it is not a valid level, so use `medium`. |
| C2 | `.claude/agents/data-engineer.md`, `web-engineer.md` | `effort: high` → `medium` for T1/T2; the T3 profile keeps `high`. Add a "Builds" section: start full builds only via `ops/build-detached.sh` (C7), hand back with "build running, result → <file>", and never poll in a loop. Cap tool output with `| tail -n 80` and `--quiet` flags, because median tool results run about 280k characters per run. |
| C3 | `.claude/agents/data-engineer-reviewer.md`, `web-engineer-reviewer.md` | Web reviewer `model: opus` → `sonnet`. Effort `high` → `medium`. Add R1–R3 and R6 verbatim, and the R2 verdict line. Mirror the changes in skills `de-review` / `we-review`. |
| C4 | `.claude/agents/geo-data-scientist.md`, `gentrification-domain-expert.md` | Domain `effort: high` → `medium`; geo stays `low`. Add R4 and R5. Require a sign-off file within 2 turns, or `concerns` with the full findings list. Require a "Findings ID list" section so R1 re-checks can target IDs. |
| C5 | `.claude/skills/de-implement`, `we-implement` | Handback template: summary of 10 lines or fewer, plus SHA, build-result file path, and changed-file classes (code / sql / text). This feeds R2 and R3. |
| C6 | `ops/gentriduck-devmode.sh` | Add `GD_TIER` (t1/t2/t3/t4) setting `MODEL`, `EFFORT`, the `/loop` interval, `QUIET_HOURS` and `MAX_IN_FLIGHT`. T1 refuses to start devmode, with a message to work interactively. The standing prompt adds: "If the board has nothing actionable, exit without writing a handoff; sleep until next scan." The watchdog idle threshold must exceed the scan interval. Restart backoff after a limit hit: sleep until the parsed reset time, not exponential, which prevents restart storms (303 restarts in #324). |
| C7 | `ops/build-detached.sh` (new; plain bash, also runs under WSL2/macOS) | Runs `uv run poe build` or `npm run build` with nohup, then writes `data/build-results/<sha>-<kind>.json` (exit code, duration, last 80 log lines). No new dependency. |
| C8 | `CLAUDE.md` | Add a "Cost profile (ADR-0027)" section with: the tier table pointer, R1–R5 one-liners, the statement that "R4 produces two sign-off files and does not relax R-C1", the parallel cap, and the build rule. Amend the Superpowers table: `brainstorming` and `writing-skills` are opt-in per ticket. |
| C9 | `docs/handoff/` + PM rule *(superseded by the decision record below)* | Write a handoff only on state change. Each day, files older than 7 days fold into `archive/<yyyy-mm>.md`. Execute one cleanup now: 260 August files become one digest. Keep `state.json` current or delete it; the stale session-547 file is misleading. |
| C10 | `ops/README.md` | Document `GD_TIER`, the cadence, and how to read `/usage`. |
| C11 | `docs/adr/0009-*.md` | Amendment note (append-only) recording the skill trimming in decision point 6. |

## 7. Consequences

- **Positive:**
  - Expected IET per ticket falls about 40–50%.
  - Limit stalls should fall from about 22 per 37 days to a handful.
  - The gate set is unchanged.
  - Throughput is bounded by human gates on T3, not tokens.
- **Negative:**
  - Sonnet implementers may need more fix rounds on hard dbt work. R6 escalation and the budget trigger cover that.
  - R2/R3 shift trust onto build-result files. Mitigation: SHA-pinned results, and reviewers may always rebuild.
  - R4 reduces independence on small methodology tickets. It is scoped narrowly and auto-reverts on conflict.
  - Detached builds add one more handback turn per build. That turn is cheap, because it starts from a fresh, small context.
- **Neutral:** ultrareview and usage credits stay optional and paid. They are never in the default path.

## 8. Measurement plan

1. Re-run the step-1 `measure.py` / `report.py` unchanged on the next comparable tickets: at least one dbt+web and one substantive methodology ticket, plus 2–3 small tickets.
2. Compare these figures against section 5:
   - IET per type including PM;
   - re-check share (target ≤35%, baseline 56%; sign-offs ≤45%, baseline 77%);
   - cache-write IET after >5-min gaps (target ≤8%, baseline 23%);
   - Opus share of runs (target matches frontmatter, baseline 84/96);
   - full builds per ticket (target ≤ first pass + 1 final);
   - Markdown-only rebuilds (target 0);
   - limit hits per week;
   - handoff live-file count (target 0; handoffs are git commits, see decision record).
3. Collect devmode transcripts from the Linux host for one week, which closes the data gap, and measure the scan-cycle cost.
4. Accept or revise after 2 weeks. If R4 or R2 shows a gate escape, meaning a post-integration methodology or build defect traceable to a skipped step, revert that rule first.

## Sources (checked 2026-12-02)

- https://support.claude.com/en/articles/11145838 (Claude Code usage limits per plan; Fable weekly limit; shared limits)
- https://support.claude.com/en/articles/11014257-about-claude-s-max-plan-usage (search snippet only, fetch 404; Max 5x/20x tiers)
- https://code.claude.com/docs/en/ultrareview (`/code-review ultra` pricing, free runs, limits)
- https://www.anthropic.com/news/claude-code-on-team-and-enterprise (premium seats, extra usage)

## Decision record (2026-12-02)

1. **Option (a) is approved.** That covers sections 2–6 including R4. R4 is an R-C1
   clarification: a combined session still writes two sign-off files with separate verdicts, and
   R-C1 is otherwise unchanged.
2. **The tier is T1 (Pro).**
   - The agent frontmatter carries the T1 column of section 3:
     - PM: Sonnet, low.
     - Implementers: Sonnet, medium.
     - DE and web reviewers: Sonnet, low.
     - Geo-DS and domain expert: Sonnet, medium, with Opus only via R6, for example for a
       pre-registration.
     - Architect: Opus, low.
   - `GD_TIER` defaults to `t1`, and devmode refuses to start on it.
   - One subagent runs at a time.
3. **C9 is replaced: no status files.** The maintainer asked for fewer status files, the
   existing ones cleaned up, and session state moved into git as commit messages.
   - `docs/handoff/` (273 files plus `state.json`, about 243k tokens) is deleted in one commit.
     The files remain in git history; find them with
     `git log --diff-filter=D -1 -- docs/handoff`.
   - From now on, integration merge commits carry the ticket summary.
   - Open state goes in an empty `handoff: <date> <line>` commit on `develop`, written only when
     the state changed. Resume with `git log origin/develop --grep='^handoff:' -1`.
   - The board and the open PRs stay the primary state.
   - Historical citations of individual handoff files, for example in the H-suite findings, stay
     as they are and resolve through history.
   - Methodology sign-off files are **not** status files. R-C1 needs them, and they stay.
4. **Measurement** runs on the next comparable tickets, per section 8.
