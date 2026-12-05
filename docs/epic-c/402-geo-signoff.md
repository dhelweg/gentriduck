# #402 geo sign-off (geo-data-scientist lens)

Produced under ADR-0027 R4 (combined geo + domain session, written before the domain file; D2).
Reviewed: `git diff origin/develop..b397896a7`

Verdict: PASS

## Rationale
- R4 eligibility holds. The diff is 3 added lines in `docs/methodology/index-definition.md` (one file).
  `web/pages/methodology.md` is untouched, so there is no public-page or ethics/limitations change.
  No weight, normalisation, spatial method, rounding/tie/ranking policy, leakage guard or metric changed,
  and no published value can move. Not a pre-registration or new indicator.
- Fidelity: the text is verbatim the F7 replacement in `337-domain-signoff.md`. Placement at the head
  of §9, before the numbering note and the Stage bullets, is right: it governs everything below it.
- D3 consistency: the note agrees with §2.4 and the D3 table row (C5-corrected `share_yoy_change`,
  node-only). "Total mapped amenity density" is correct in the sense that all 13 domains are counted
  (§2.4: car parks, schools, playgrounds are over half the redraws). It is slightly loose, because D3 is
  a z-scored change in a PLR *share*, not a density. G1 sharpens this without changing F7's meaning.
- Sufficiency: the head-of-section note is enough for a PASS. The Stage bullets still say "commercial
  succession is now underway". They are theory narrative, and the note qualifies them.

## Findings (non-blocking; apply at the maintainer's choice, text-only, lint only)
- **G1 (precision).** Replace the note with: "D3 measures the relative change in a PLR's share of all
  mapped POI nodes (C5-corrected `share_yoy_change`, §2.4), that is, total amenity density across all 13
  domains, not one business type replacing another. It is a proxy for, not a measurement of, commercial
  succession." Keeping the verbatim F7 text is also acceptable.

## Findings ID list
G1 (non-blocking)
