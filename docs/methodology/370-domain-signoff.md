# #370 / ADR-0027 — gentrification-domain-expert sign-off (R4 combined session, domain lens)

Verdict: PASS

Scope: process-only change. No theory claim, indicator meaning, public wording, or ethics framing is
altered. R4 use is legitimate here.

## Reasoning
- **Theory fidelity and public framing.** R4's eligible examples (wording, label, erratum, divergence
  note) are where the domain lens matters most; R4 keeps a separate domain verdict and reasoning
  section, so framing review is not absorbed into the geo lens. Acceptable.
- **Sonnet/medium default, Opus via R6.** Adequate for wording and divergence notes. The risk is in
  ethics/displacement framing and in cross-city claims, where nuance is costly when wrong. See D1.
- **R5 (all findings in one pass)** suits wording review and directly addresses #376-type ping-pong.
- **"Sign-offs are not status files"** is preserved: decision record item 3 states it explicitly, and
  the `handoff:` commit rule does not touch `docs/methodology/*-signoff.md` or `docs/epic-*/`.
  Removing `docs/handoff/**` (including archives) does not delete any sign-off file.
- **Independence.** A single session writing both lenses risks the second lens anchoring on the first.
  Mitigated by narrow scope and auto-revert on conflict; see D2.

## Findings ID list (non-blocking; apply in the same ticket if cheap, else follow-up)
- **D1 (R6 triggers).** In CLAUDE.md, replace "for example a pre-registration, a new indicator or method, or a statistical subtlety."
  with "for example a pre-registration, a new indicator or method, a statistical subtlety, or public ethics/displacement framing or a new-city theory claim."
- **D2 (lens order).** Append to R4: "The combined session writes each lens's findings before reading the other lens's verdict; each file states that it was produced under R4."
- **D3 (exclusion list).** Concur with G1; a public-facing ethics statement change should also be added to the R4 exclusions: "...or new or changed ethics/limitations statements on the public methodology page."
