# Session handoff — 2026-11-23..12-02: release PR #384 bundle, #370 cost review

Previous note: `2026-11-23-crosswalk-fix-release.md`.

## Waiting on the maintainer
1. **Release PR #384** (develop → main), which is open. It carries #374, #373, #379, #376, #380, #375, #383, #386 and #388. Since #375 fixed two live-site errors, the fixes only go live with this merge.
   - On `/`, the inverted "low status class = less deprived" caveat is fixed.
   - On `/thesis-recheck`, the signed MSS Dynamik had been shown as "speed of change"; that is fixed.
   - **After the merge:**
     1. Pause any agent that is using the checkout.
     2. `git switch main && git pull --ff-only`
     3. `uv run poe build`
     4. `uv run poe release-deploy`
     5. Close the shipped issues.
2. **#370, ADR-0027 (Proposed).** This is the agentic cost profile by subscription tier. It lives on branch `feat/370-cost-profile` (pushed, **not** integrated). The baseline is `docs/infra/370-cost-baseline.md`.
   - The maintainer chooses: (a) apply everything incl. R4, a combined geo+domain session; (b) everything except R4; (c) read it first.
   - Nothing in `.claude/agents`, devmode or CLAUDE.md changes until then.
   - Remaining scope after approval: apply the change list, publish to `/how-its-organised` and `/timeline` (scope items 7–8), then measure the next comparable ticket.

## Done this stretch (all in develop, all dual-gated where methodology-bearing)

| Ticket | What |
|---|---|
| #374 | Hamburg Gebiet → Stadtteil by code prefix. Gebiet 106001 is a placeholder outside the city. |
| #373 | Markdown tables scroll at phone width. #378 (external PR) was used as input and is **not merged**; the maintainer decides. |
| #379 | Dominance ties now read "Tied (no single leading type)". |
| #376 | Readable status-trajectory labels, `TrajectoryLegend`, and a methodology section. The "N of M other" count is fixed. |
| #380 | `dynamism_score_improved` is rounded to 1e-9 and is now build-deterministic. |
| #375 | The thesis indices are the official MSS indices (higher = worse), not POI measures. Covers the B5 fix, the B6 erratum, schema text and 2 live-site fixes. |
| #383 | Divergence note: the 0.87 AUC is a Bezirksregionen result; the distance-weighting artefact explains about 0 of the uplift. |
| #386 + #388 | index-definition §1.4/§3.5/§5 now match the code. There is no status flip vs the thesis; the whitepaper is fixed too. |

## Open follow-ups filed this stretch
- **#385:** OA-modes doc staleness, Bezirk year default, tie naming, unused column.
- **#387:** #376 leftovers: "0 of 1 Gebiete" in the stage takeaway, "better" in thesis-recheck l.291, mobile chart titles cut off, Stadtteil 02118 empty chart.
- **#389:** maps label MSS Dynamik "Speed of change". The list now also covers hamburg/area l.292 and an optional diverging palette for thesis-recheck.
- **#390:** float drift between builds in the OA, dominance, price, demographics and change marts. There is one public 2dp flip (BER 04041136 / 2010 / Other).
- **#391:** sweep for the 0.87 misattribution: ADR-0010, A6, the PM-architect review, E2 script and findings.
- **#392:** erratum pointers in historical sign-offs for the withdrawn "inverse" claim.
- **Older:** #356, #362, #365, #366.

## Lessons (also in memory)
- Pre-push runs only pytest + dbt. Any `web/` edit needs a passing `npm run build` on the final commit before integrating.
- Wording rounds were the main cost on #376. A domain FAIL on "better/worse" came after a geo FAIL on "higher/lower". Ask both gates for the final wording in one round.
- The 5-hour limit hit twice on 2026-12-02. The #370 measurement shows one 5-hour window is about 12M IET.

🤖 Written by the PM session (Claude Code).
