# #370 step 1: where the tokens go

Generated 2026-12-02T15:38Z by `measure.py` + `report.py` (stdlib only, read-only). Raw data: `370-measurement.json`.

**Scope of the data.** All local transcripts for this repo: one long PM session (`0119692c…`, VS Code, 2026-10-27 → 2026-12-02, Opus 5.5 at effort high) and its **96 subagent runs** (tickets #351–#383), plus two small unrelated main sessions. No devmode (Linux host) transcripts exist on this machine; see *Data gaps*.

**Unit.** Besides raw counts, tokens are weighted into **input-equivalent tokens (IET)** = input + 5×output + 0.1×cache-read + 1.25×cache-write(5 min) + 2×cache-write(1 h). These are the API list-price ratios. IET tracks the usage limit closely: in the 5 hours before each of the 20 five-hour-limit hits, the project used a median of **11.8M IET** (range 9.4M–20.7M). **One 5-hour window is about 12M IET** on the current plan; the 7 days before the 2026-11-07 weekly-limit hit used 140M IET.

## Headline numbers

- Total: **284M IET** (1.51B raw tokens, 94% of them cache reads) across 96 agent runs + the PM session.
- Implementers use **51%** of IET, the PM 19%, sign-offs 16%, reviewers 13% and the architect 0.1%.
- **56%** of the agent IET on tickets is spent *after* the first pass (re-check spawns plus PM-driven continuation turns).
- Composition of IET: cache reads 50%, cache writes 39% (5 min 30%, 1 h 8%), output 11%, uncached input ~0%. **77%** of subagent cache-write cost (66M IET, 23% of the total) comes from 227 API calls made after a gap of more than 5 minutes, when the prompt cache had expired. Most of these gaps were build waits.
- Models: 84 of 96 runs ran on Opus, 12 on Sonnet, although the frontmatter defaults to Sonnet for 5 roles. The PM ran on Opus at effort high.
- Usage limits: **22 limit hits** in 37 days (20 five-hour, 2 weekly). 21 of them hit inside a running subagent. The median stall until the next API call was 3.77 h.
- Builds: full `poe build` median **13.3 min** (48 runs, 10.0 h); `npm run build` median **25.1 min** (67 runs, 21.4 h). Agents made 375 build-wait polling calls costing 15.2M IET (6.7% of subagent IET).
- `docs/handoff/`: **271 live files** (948 KiB, about 243k tokens if read in full). 260 of them are from Aug 2026 and 244 contain no-op markers. It is still bloated.

## 1. Tokens by role

| role | runs | turns | input | output | cache read | cache write 5m | cache write 1h | IET | share | agent types |
|---|---|---|---|---|---|---|---|---|---|---|
| implementer | 29 | 72 | 8,034 | 3.43M | 806M | 38.5M | 0.0M | 145.9M | 51.4% | web-engineer×10, data-engineer×19 |
| reviewer | 33 | 52 | 3,662 | 1.19M | 173M | 10.1M | 0.0M | 35.9M | 12.7% | data-engineer-reviewer×17, web-engineer-reviewer×16 |
| signoff | 30 | 109 | 2,388 | 1.23M | 147M | 20.2M | 0.0M | 46.1M | 16.2% | gentrification-domain-expert×15, geo-data-scientist×15 |
| architect | 4 | 4 | 32 | 0.01M | 0M | 0.1M | 0.0M | 0.2M | 0.1% | system-architect×4 |
| pm/main | 1 | – | 2,588 | 0.60M | 291M | 0.4M | 11.3M | 55.3M | 19.5% | – |
| other-main-sessions | 2 | – | 84 | 0.01M | 2M | 0.0M | 0.2M | 0.6M | 0.2% | – |

*Turns* = the initial prompt plus every PM `SendMessage` that reopened a finished agent. The PM row is the main session. `other` (general-purpose) is empty because the only general-purpose run is this measurement, which is excluded.

| agent type | runs | turns | IET | median IET/run | median peak ctx | max peak ctx | Opus/Sonnet runs | effort |
|---|---|---|---|---|---|---|---|---|
| data-engineer | 19 | 49 | 94.9M | 4.40M | 237k | 717k | 15/4 | high |
| web-engineer | 10 | 23 | 51.0M | 2.94M | 228k | 451k | 8/2 | high |
| gentrification-domain-expert | 15 | 54 | 29.8M | 0.47M | 98k | 545k | 15/0 | high |
| data-engineer-reviewer | 17 | 28 | 18.6M | 1.01M | 120k | 356k | 11/6 | high |
| web-engineer-reviewer | 16 | 24 | 17.3M | 0.69M | 102k | 282k | 16/0 | high |
| geo-data-scientist | 15 | 55 | 16.3M | 0.14M | 40k | 363k | 15/0 | low |
| system-architect | 4 | 4 | 0.2M | 0.05M | 21k | 23k | 4/0 | low |

The task-notification `subagent_tokens` value is the agent's **final context size**, not its consumption. For example, #354 phase A reported 412k tokens but processed 47M raw tokens (9.6M IET), because every one of its API calls re-reads the whole context. The issue's "300–450k tokens each" therefore understates the real cost by roughly 10–100×.

## 2. Per-ticket totals

| ticket | type | runs | turns | first/re-check turns | agent IET | re-check share | PM IET on branch | full builds | build min | build polls | agent active h |
|---|---|---|---|---|---|---|---|---|---|---|---|
| #351 | web-only | 2 | 4 | 2/2 | 14.6M | 47% | 0.4M | 10 | 124 | 12 | 4.41 |
| #352 | dbt+web | 3 | 5 | 3/2 | 7.6M | 34% | 0.6M | 8 | 115 | 3 | 3.88 |
| #353 | methodology | 3 | 5 | 3/2 | 16.9M | 20% | 1.5M | 6 | 121 | 21 | 5.59 |
| #354 | methodology | 11 | 36 | 7/29 | 33.2M | 60% | 3.1M | 10 | 197 | 15 | 10.42 |
| #355 | dbt+web | 4 | 8 | 4/4 | 12.0M | 40% | 4.1M | 3 | 76 | 19 | 3.48 |
| #357 | dbt | 2 | 2 | 2/0 | 3.5M | 0% | 0.6M | 3 | 58 | 8 | 1.39 |
| #358 | dbt+web | 5 | 9 | 4/5 | 15.1M | 40% | 4.5M | 5 | 104 | 23 | 4.78 |
| #360 | methodology | 4 | 8 | 4/4 | 10.1M | 38% | 1.4M | 4 | 47 | 1 | 2.57 |
| #361 | web-only | 2 | 7 | 2/5 | 4.1M | 76% | 0.0M | 3 | 27 | 3 | 0.76 |
| #363 | dbt | 3 | 8 | 3/5 | 6.7M | 59% | 5.9M | 5 | 73 | 8 | 3.08 |
| #368 | web-only | 2 | 4 | 2/2 | 4.1M | 40% | 1.3M | 3 | 80 | 3 | 2.47 |
| #369 | dbt | 2 | 4 | 2/2 | 3.3M | 36% | 0.0M | 2 | 27 | 2 | 1.12 |
| #371 | methodology | 10 | 73 | 7/66 | 63.0M | 79% | 5.2M | 14 | 174 | 29 | 12.51 |
| #372 | dbt | 1 | 1 | 1/0 | 1.0M | 0% | 0.0M | 0 | 0 | 0 | 0.2 |
| #373 | web-only | 2 | 3 | 2/1 | 1.7M | 3% | 0.5M | 3 | 52 | 11 | 2.0 |
| #374 | methodology | 7 | 18 | 6/12 | 10.4M | 87% | 2.2M | 6 | 117 | 79 | 4.37 |
| #375 | methodology | 7 | 8 | 5/3 | 3.0M | 24% | 0.5M | 4 | 53 | 11 | 1.63 |
| #376 | methodology | 12 | 15 | 5/10 | 9.7M | 68% | 1.1M | 9 | 213 | 73 | 4.95 |
| #379 | methodology | 4 | 4 | 4/0 | 1.3M | 0% | 0.4M | 4 | 16 | 18 | 1.07 |
| #380 | methodology | 4 | 4 | 4/0 | 1.0M | 0% | 0.3M | 3 | 31 | 17 | 0.91 |
| #381 | dbt | 2 | 5 | 1/4 | 4.6M | 94% | 4.8M | 4 | 69 | 19 | 2.58 |
| #383 | methodology | 2 | 4 | 2/2 | 1.1M | 28% | 0.4M | 0 | 0 | 0 | 0.22 |

*Type* is inferred from the roles involved: methodology = a geo-DS or domain run; dbt = data-engineer only; dbt+web = both pairs; web-only = the web pair only. #381 changed `analysis/*.py` (methodology-bearing under R-C1) but had no sign-off run in this window, so it is classed as dbt. *Re-check* = any turn after the first turn of the first run of that agent type on the ticket. *PM IET on branch* counts only main-session tokens spent while the PM's checkout was on that ticket's branch, so it is a lower bound (7.4M IET was spent on `develop` and cannot be attributed). In the build lists below, *turn* is the turn index within a run, so 0 is the run's first turn: a re-spawned reviewer's turn 0 is still a re-check.

**#376 (2 FAIL wording rounds):** 12 spawned runs, 15 turns (5 first-pass, 10 re-check), 9.7M agent IET, 68% of it after the first pass.

| run | agent | turns | IET | peak ctx | model |
|---|---|---|---|---|---|
| #376 trajectory label wording | gentrification-domain-expert | 1 | 0.47M | 115k | opus-5-5 |
| #376 implement trajectory labels | data-engineer | 4 | 6.79M | 200k | sonnet-5-5 |
| #376 domain verbatim check | gentrification-domain-expert | 1 | 0.37M | 82k | opus-5-5 |
| #376 web review | web-engineer-reviewer | 1 | 0.71M | 113k | opus-5-5 |
| #376 DE review | data-engineer-reviewer | 1 | 0.28M | 67k | sonnet-5-5 |
| #376 geo-DS co-sign | geo-data-scientist | 1 | 0.10M | 39k | opus-5-5 |
| #376 domain re-check | gentrification-domain-expert | 1 | 0.22M | 56k | opus-5-5 |
| #376 web re-review | web-engineer-reviewer | 1 | 0.39M | 76k | opus-5-5 |
| #376 DE re-review | data-engineer-reviewer | 1 | 0.14M | 36k | sonnet-5-5 |
| #376 geo-DS re-check | geo-data-scientist | 1 | 0.07M | 28k | opus-5-5 |
| #376 geo final confirm | geo-data-scientist | 1 | 0.06M | 23k | opus-5-5 |
| #376 domain final re-check | gentrification-domain-expert | 1 | 0.11M | 38k | opus-5-5 |

**#354 (the issue cites ~15 runs):** 11 spawned runs, 36 turns (7 first-pass, 29 re-check), 33.2M agent IET, 60% of it after the first pass.

| run | agent | turns | IET | peak ctx | model |
|---|---|---|---|---|---|
| Pre-register #354/#355 hypothesis suite | geo-data-scientist | 2 | 1.57M | 230k | opus-5-5 |
| Domain read of #354/#355 pre-registration | gentrification-domain-expert | 3 | 2.21M | 245k | opus-5-5 |
| #354 phase A data prerequisites | data-engineer | 2 | 9.58M | 411k | opus-5-5 |
| Review #354 phase A | data-engineer-reviewer | 1 | 1.29M | 156k | opus-5-5 |
| Architect check: HH annex as source | system-architect | 1 | 0.05M | 23k | opus-5-5 |
| #354 phase B hypothesis suite | data-engineer | 3 | 6.09M | 445k | opus-5-5 |
| Review #354 phase B suite | data-engineer-reviewer | 2 | 1.83M | 270k | opus-5-5 |
| Domain sign-off #354 | gentrification-domain-expert | 11 | 5.84M | 402k | opus-5-5 |
| Geo-DS sign-off #354 | geo-data-scientist | 7 | 1.19M | 124k | opus-5-5 |
| #354 phase C thesis-recheck page | web-engineer | 2 | 2.85M | 215k | opus-5-5 |
| Web review #354 phase C | web-engineer-reviewer | 2 | 0.66M | 91k | opus-5-5 |

**#371 (the largest ticket):** 10 spawned runs, 73 turns (7 first-pass, 66 re-check), 63.0M agent IET, 79% of it after the first pass.

| run | agent | turns | IET | peak ctx | model |
|---|---|---|---|---|---|
| Architect: ADR-0014 amendment HH indicators | system-architect | 1 | 0.05M | 21k | opus-5-5 |
| #371 pre-registration draft (geo-DS) | geo-data-scientist | 6 | 1.38M | 181k | opus-5-5 |
| #371 data: HH annex + BER age bands | data-engineer | 3 | 11.34M | 552k | opus-5-5 |
| #371 data phase DE review | data-engineer-reviewer | 2 | 1.48M | 197k | opus-5-5 |
| #371 prereg amendment: crosswalk/P | geo-data-scientist | 27 | 10.34M | 363k | opus-5-5 |
| #371 Amendment 4 domain ratification | gentrification-domain-expert | 24 | 16.07M | 545k | opus-5-5 |
| #371 matched panel implementation | data-engineer | 4 | 13.80M | 717k | opus-5-5 |
| #371 matched panel DE review | data-engineer-reviewer | 2 | 3.00M | 356k | opus-5-5 |
| #371 like-for-like page build | web-engineer | 3 | 4.41M | 301k | opus-5-5 |
| #371 page web review | web-engineer-reviewer | 1 | 1.14M | 142k | opus-5-5 |

## 3. Builds vs reasoning

| step | calls | timed | median min | p90 min | max min | total h | by role |
|---|---|---|---|---|---|---|---|
| dbt_build | 48 | 48 | 13.3 | 18.0 | 21.8 | 10.0 | pm/main 3, reviewer 14, implementer 31 |
| web_build | 67 | 61 | 25.1 | 27.2 | 50.4 | 21.4 | pm/main 3, implementer 50, reviewer 14 |
| web_sources | 34 | 34 | 0.4 | 0.7 | 14.1 | 0.4 | implementer 17, reviewer 17 |
| dbt_build_select | 24 | 24 | 0.2 | 1.8 | 3.1 | 0.2 | implementer 23, reviewer 1 |
| analysis | 59 | 59 | 1.6 | 5.8 | 9.4 | 2.5 | reviewer 7, implementer 47, signoff 5 |
| release_deploy | 18 | 17 | 0.1 | 16.9 | 38.5 | 1.4 | pm/main 11, implementer 6, reviewer 1 |
| dbt_test | 2 | 2 | 0.2 | 0.2 | 0.2 | 0.0 | implementer 2 |
| build_wait_poll | 375 | 372 | 2.8 | 15.4 | 50.2 | 36.8 | implementer 287, reviewer 84, signoff 4 |

Durations run from the tool call to its result, or for background runs to the task-notification. Active agent time (gaps between API calls capped at 45 min) totals 74.4 h. Build and poll calls cover 32.5 h of it (~44%). That figure double-counts where a poll overlaps a background build, so treat it as an upper bound. Build waits cost tokens in two ways: **375 polling calls** (15.2M IET), and **cache expiry**. After a wait of more than 5 minutes the next call re-writes the whole context: 227 calls, 66.2M IET. At most 2 heavy builds ran concurrently (1.3 h of overlap).

**Heavy builds in re-check turns, by what the fix changed** (Edit/Write paths and the agent's own commits in that turn; for reviewers, the implementer's changes since the previous review):

| fix touched | heavy builds | build minutes |
|---|---|---|
| unknown | 9 | 197.8 |
| code | 24 | 311.2 |
| page_text_md | 8 | 134.2 |

| ticket | agent | turn | builds | min | files changed |
|---|---|---|---|---|---|
| #371 | web-engineer | 2 | web_build+web_build | 25.7 | web/pages/berlin-vs-hamburg.md |
| #374 | web-engineer-reviewer | 0 | web_build | 26.4 | web/pages/hamburg/area/[code].md, web/pages/hamburg/area/district/[code].md, web/pages/hamburg/area/subarea_l1/[code].md |
| #358 | web-engineer | 1 | web_build | 25.9 | docs/methodology/index-definition.md, web/pages/berlin/area-detail.md, web/pages/berlin/area/[code].md |
| #375 | data-engineer | 1 | web_build | 0.0 | web/pages/thesis-recheck.md |
| #363 | data-engineer | 1 | dbt_build | 6.6 | docs/adr/0017-poi-offering-advantage-revival.md, web/pages/methodology-oa-modes.md |
| #354 | web-engineer | 1 | web_build | 25.1 | web/README.md, web/pages/index.md, web/pages/takeaways.md |
| #376 | data-engineer | 2 | web_build | 24.5 | web/pages/hamburg/area/district/[code].md, web/pages/hamburg/area/subarea_l1/[code].md |

`page_text_md` means only `web/pages/*.md` changed. These files can contain Evidence queries, so some builds were justified; pure wording fixes were not. `unknown` means the agent made no edits or commits in that turn: a rebuild to re-verify, or edits made via Bash scripts.

## 4. Rate-limit events

| time (UTC) | kind | hit in | IET in preceding window | stall until next call (h) |
|---|---|---|---|---|
| 2026-10-27 11:13 | session | web-engineer | 11.8M | 1.63 |
| 2026-10-27 16:08 | session | data-engineer | 9.4M | 3.1 |
| 2026-10-27 22:19 | session | web-engineer | 10.9M | 1.86 |
| 2026-10-28 02:37 | session | gentrification-domain-expert | 12.5M | 2.97 |
| 2026-10-28 07:33 | weekly | data-engineer | 50.9M | 56.85 |
| 2026-10-30 18:20 | session | data-engineer | 11.7M | 15.16 |
| 2026-10-31 11:23 | session | data-engineer | 9.4M | 21.88 |
| 2026-11-01 10:44 | 5-hour | web-engineer | 10.6M | 3.65 |
| 2026-11-01 18:17 | 5-hour | data-engineer-reviewer | 12.3M | 1.19 |
| 2026-11-01 18:21 | 5-hour | web-engineer-reviewer | 12.3M | 1.12 |
| 2026-11-01 20:03 | 5-hour | gentrification-domain-expert | 20.7M | 10.18 |
| 2026-11-02 08:08 | 5-hour | gentrification-domain-expert | 12.6M | 12.24 |
| 2026-11-04 23:42 | 5-hour | gentrification-domain-expert | 13.5M | 6.24 |
| 2026-11-05 06:59 | 5-hour | data-engineer-reviewer | 12.5M | 3.88 |
| 2026-11-05 11:47 | 5-hour | geo-data-scientist | 15.0M | 4.04 |
| 2026-11-06 00:46 | 5-hour | web-engineer-reviewer | 11.2M | 6.11 |
| 2026-11-06 09:16 | 5-hour | web-engineer | 12.3M | 6.95 |
| 2026-11-07 03:22 | 5-hour | data-engineer | 11.1M | 0.0 |
| 2026-11-07 13:34 | weekly | PM | 139.9M | 377.73 |
| 2026-11-23 09:41 | 5-hour | gentrification-domain-expert | 11.7M | 0.0 |
| 2026-11-23 15:56 | 5-hour | data-engineer | 10.8M | 3.24 |
| 2026-12-02 09:45 | 5-hour | data-engineer | 11.4M | 2.56 |

The raw API-error entries number 48; parent and child transcripts log the same hit, so the table de-duplicates per minute. Of the 22 distinct hits, 20 were five-hour limits ("session" is the older wording; `rateLimitType=five_hour`) and 2 were weekly. The five-hour stalls add up to 108 h. The weekly stalls (57 h and 378 h) also include time when the maintainer simply did not resume, so they are an upper bound. Other API errors: none apart from one 401 (OAuth expiry) in an unrelated session.

## 5. Devmode loop and handoff bloat

| metric | value |
|---|---|
| live files in docs/handoff/ | 271 (948 KiB ≈ 243k tokens) |
| live files by month | 2026-07: 7, 2026-08: 260, 2026-11: 1, other: 3 |
| archived digests | 13 (478 KiB) |
| live files with no-op markers ("nothing changed", "unchanged from session", "confirmation pass", …) | 244 |
| handoff files per day (median / max) | 5.5 / 50 |
| commits touching docs/handoff by month | 2026-06: 40, 2026-07: 139, 2026-08: 496, 2026-10: 3, 2026-11: 6 |
| state.json | session 547, dated 2026-08-28 (stale; it says "unchanged from session 546") |

The QA-9 policy (archive by day, skip no-op handoffs) has not been applied since July: 260 August files are still live. **The devmode loop's own token cost cannot be measured here**, because no devmode transcripts are on this machine. The proxies are 547 PM sessions by 2026-08-28, up to 50 handoff files per day, 496 handoff commits in August, and the devmode script's own record of "18 days / 303 restarts" during the OAuth outage (#324). Since late October the PM has run interactively in VS Code, with no `/loop` re-scans.

## 6. Baseline expected cost per ticket type

| type | n | tickets | agent IET median (range) | incl. PM-branch IET | ≈ 5-h windows (median) | runs | turns | full builds | agent active h |
|---|---|---|---|---|---|---|---|---|---|
| dbt | 5 | #357, #363, #369, #372, #381 | 3.5M (1.0M–6.7M) | 4.1M (1.0M–12.5M) | 0.35 | 2 (1–3) | 4 (1–8) | 3 (0–5) | 1.39 (0.2–3.08) |
| dbt+web | 3 | #352, #355, #358 | 12.0M (7.6M–15.1M) | 16.1M (8.1M–19.7M) | 1.37 | 4 (3–5) | 8 (5–9) | 5 (3–8) | 3.88 (3.48–4.78) |
| methodology | 10 | #353, #354, #360, #371, #374, #375, #376, #379, #380, #383 | 9.9M (1.0M–63.0M) | 11.2M (1.4M–68.2M) | 0.95 | 6 (2–12) | 8 (4–73) | 5 (0–14) | 3.47 (0.22–12.51) |
| web-only | 4 | #351, #361, #368, #373 | 4.1M (1.7M–14.6M) | 4.7M (2.1M–15.1M) | 0.40 | 2 (2–2) | 4 (3–7) | 3 (3–10) | 2.24 (0.76–4.41) |

The samples are small (n = 3–10), so treat these as order-of-magnitude figures. #383 is still in progress and #372 was a read-only investigation. Methodology tickets fall into two groups. Small sign-off-gated fixes (#375, #379, #380, #383) cost 1.4–3.5M IET including the PM, about 0.1–0.3 windows. Substantive methodology work (#353, #360, #374, #376, #354, #371) cost 11–68M, about 1–6 windows. Without #371, the median is 10.8M.

## Top 5 cost drivers

1. **Long-lived implementer contexts re-read on every call.** Implementers use 51% of all IET. A data-engineer run has a median 4.4M IET, ~150 tool calls and a median peak context of 237k (max 717k); a web-engineer run has 2.9M IET and a 228k context. Cache reads are 94% of all raw tokens and half of all IET. Large tool outputs (median ~280k characters of tool results per implementer run) push the context up quickly.
2. **Prompt-cache expiry during build waits.** Full builds take 13 min (dbt) and 25 min (web), well beyond the 5-minute cache TTL. 227 subagent calls after a gap of more than 5 minutes re-wrote the whole context, costing 66.2M IET (23% of the total, 77% of all subagent cache-write cost). On top of that come 375 polling calls (15.2M IET). 48 full dbt builds and 67 web builds ran, 31 h in total.
3. **Re-check and continuation turns.** 56% of the ticket agent IET comes after the first pass. Sign-offs are worst: 77% of sign-off IET is in continuation turns. On #371 the geo-DS pre-registration amendment took 27 turns (10.3M IET) and the domain ratification 24 turns (16.1M IET), so the two sign-off agents cost more than the implementation. #376 needed 12 runs for a label-wording change, 10 of its 15 turns were re-checks (68% of its IET), and the implementer's three re-check turns ran 4 web builds and 1 dbt build (~2 h of build time).
4. **Opus everywhere, and an Opus/high PM with a huge context.** 84 of 96 runs ran on Opus, including the implementers and DE reviewers that the frontmatter sets to Sonnet. The PM alone used 55.3M IET (19%). Its median context per call was 280k (p90 597k), with only 3 compactions in 37 days. It writes its cache with the **1-hour TTL** (11.3M tokens at 2× price), and 84% of its cache-write cost followed idle gaps. It sent 172 SendMessages and spawned 97 agents.
5. **Full rebuilds for text-only fixes, and the resulting limit stalls.** 7 re-check turns ran full builds (134 min) after fixes that touched only Markdown (for example the #374 web re-review: 26 min after a page-wording fix; #376 implementer turn 2: 25 min). Another 9 re-check builds (198 min) followed no detected change. With about 12M IET per 5-hour window, a methodology ticket at the median uses ~1.0 windows. 21 of the 22 limit hits landed mid-agent, adding 108 h of five-hour stalls and then a cache re-write on resume.

## Data gaps and caveats

- **Devmode loop:** no transcripts from the Linux automation host are on this machine, so re-scan and "nothing changed" cycle costs cannot be measured. Only the handoff-file and git proxies are available. The last devmode state is session 547 (2026-08-28).
- **Window:** only 2026-10-27 → 2026-12-02 (one PM session, 96 subagent runs excluding this one). Nothing earlier than #351 can be attributed.
- **Tokens:** usage was de-duplicated per API message id (streamed blocks repeat it), and all four fields were present on every message. 23 `<synthetic>` error messages carry no usage and were excluded. The 5m/1h cache-write split comes from `usage.cache_creation`. IET is a relative weight, not dollars, and it does not price Opus and Sonnet differently (only 12 runs used Sonnet). The `cost-state` records in the transcript are session-cumulative across resumes and could not be reconciled to a window, so no USD figures are given.
- **Model attribution:** this is exact per API message (`message.model`). Effort comes from the `effort` field: geo-DS and architect ran at low, everything else at high. The PM's model choices were per-spawn overrides, not frontmatter.
- **Ticket attribution:** from the agent description (first `#NNN`). Two runs had no ticket number (ADR-0012 architect, geo-DS O8). PM tokens are attributed only by the `gitBranch` field, so they are a lower bound.
- **Turn and re-check split:** a new turn is a PM `SendMessage` arriving after the agent had handed back. Mid-run steering messages are not counted as turns.
- **Builds:** detected from Bash command text. Builds started inside scripts (`nohup … &`) or by the pre-push hook are missed or untimed, so some web builds are untimed. "Text-only" classification uses Edit/Write paths and commits made in the turn; edits made with `sed`/Python heredocs are invisible unless committed.
- **Stalls:** the time from a limit hit to the next successful API call anywhere. This includes maintainer response time.
