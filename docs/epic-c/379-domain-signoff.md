# #379 domain sign-off: dominance tie flag and the "Tied" leading-type label

- **Reviewer:** gentrification-domain-expert
- **Date:** 2026-12-02
- **Reviewed:** branch `feat/379-dominance-tie`:
  - 4d28ab0bb: `n_top_tied` / `is_top_tied` in `int_poi_within_group_dominance` and
    `mart_poi_dominance` (model comments and schema descriptions);
  - e8d6b1e7b: the reader-facing wording on the five Berlin area page types
    (`berlin/area/[code].md`, `bezirk`, `bzr`, `pgr`, `ortsteil`) and on
    `/methodology-oa-modes` (§5, Condition B.2 Alert).
  - Data: `data/serving/mart_poi_dominance.parquet` (read-only; the DuckDB file was not opened).
- **Scope:** domain validity, reader wording and public framing. Statistical soundness (the
  9-decimal rule, the tests) is the geo-DS's half.
- **Follows:** `docs/epic-c/363-domain-signoff.md` §4 and D4, which asked for this tie flag.

## 1. Is the bias real? (data check)

The figures quoted in the brief reproduce exactly. On the public Berlin cut (`lor_2021`,
`standard`, `is_public_safe`, not thin, snapshot years 2021–2026), **97 of 2,249 cells (4.3 %)
are tied**. Before #379 the page showed these labels for them:

| Previously named | Cells | Its offering tier |
|---|---|---|
| Cafe | 50 | 3 (highest) |
| Fast Food | 23 | 1 |
| Bar | 9 | 2 |
| Clothing | 8 | 2 |
| Food and Drink | 6 | 1 |
| Beauty | 1 | 2 |

So half of all tied public cells were shown with the top-tier gastronomy type. This confirms the
concern in #363 §4: the alphabetical pick was a systematic up-market reading, not random noise.
Gastronomy has the most ties (73 of 1,178 cells, 6.2 %), and gastronomy is the group that
H1a/H1b and the tier pairing are most sensitive to. Most ties are two-way (95 cells); two are
three-way even splits. Nine cells are 50/50 splits in a two-type group, with HHI 0.5. These can
rank high in the "top 15 by HHI" tables on the Bezirk/BZR/PGR/Ortsteil pages, so the label matters
where readers look first.

#379 fixes this at the root: a tied cell no longer names any type.

## 2. The label "Tied (no single leading type)": accurate, neutral, plain

- **Accurate.** `is_top_tied` is true when two or more children share the maximum share
  (`n_top_tied > 1`). That is exactly "no single type leads". The flag uses the same 9-decimal
  rounding as the tie-break, so it marks exactly the cells where `top_child` came from the
  alphabet rather than from a larger share.
- **Neutral.** No type is named, so the label carries no implied direction. The Café-first skew is
  gone.
- **Plain.** It is short and has no jargon. The bracket explains what "Tied" means right inside the
  "Leading type" column. It also matches the site's existing phrase for the MSS stage histogram,
  "no single stage holds a majority" (I21-f). The column title "Leading type" can stay.
- **It sits well with the other columns.** On a tied row, "Top-share" still shows the share each
  tied type holds (for example 50.0 % or 33.3 %), and "Types in this group here" still shows the
  group size. Together they read correctly as "two (or three) types each hold X %".

## 3. Removing the #363 disclosure is right

The removed sentence said the table "names the alphabetically first one". After #379 that is no
longer true, so keeping it would put a false statement on the pages. The meaning that D4 wanted
readers to get, "a tie means that no single type leads, not that the named type dominates", is now
in the cell itself, which is better than a paragraph above the table. No reader-facing tie-break
disclosure remains anywhere in `web/pages` or `docs/methodology`. The HTML comments that mention
the alphabetical label are invisible to readers and correctly record why `top_child` is kept.

## 4. The `/methodology-oa-modes` replacement sentence is accurate

> "Where two or more types have exactly the same top share, the area tables show
> **Tied (no single leading type)** instead of naming one of them."

This matches what the pages do. "Exactly the same" is correct for every published figure, for the
reason given in §5. It sits in the B.2 sign-blindness Alert, which is the right place, because a
tie is the case where no signed leading type can honestly be given. See O2 for an optional
clarifying clause.

## 5. Thin bases and 9-decimal equality: no reader-facing note is needed

- **Thin bases.** Ties are much more frequent in thin cells (in the latest year, 235 of 1,420 thin
  cells versus 26 of 406 shown cells). But thin cells are never shown in the tables. They are
  suppressed, and their count is disclosed ("too thinly observed to characterize…", OA-D0 B.4).
  So readers never see a thin tie, and no extra note is needed.
- **Equality at 9 decimals versus a near-tie at the 10th decimal.** This concern does not arise on
  any public page. The public tables read only `weight_variant = 'standard'`, where shares are
  whole-number counts divided by one group total. Two different counts differ by at least 1/G, so
  9-decimal rounding cannot merge them unless the group has more than 10⁹ places. Rounding also
  cannot split equal counts. So on public pages, "tied" means exactly "the same number of mapped
  places", and a "near-tie at the 10th decimal" cannot happen. Only the gaussian variant has
  fractional shares, and it is not shown publicly (52 of 4,321 non-thin gaussian cells are
  flagged). The model comment already calls the gaussian case "a practical assumption, not a
  guarantee", which is the right internal caveat.
- **The real reader-side caveat is a narrow lead, not a near-tie.** A type can lead by a single
  place, for example 6 cafés against 5 fast-food outlets. The table already gives readers what
  they need to judge this: Top-share, the number of types, and the group's total count. The
  minimum-base rule removes the noisiest cells. A note is optional (O3), not required.

## 6. Ethics and framing

- **Net effect: positive.** #379 removes a systematic up-market labelling bias from a
  displacement-adjacent public surface. This is the kind of quiet framing skew that
  Lees/Slater/Wyly-style critiques of "gentrification indicators" warn about: a labelling rule that
  is technically neutral but in practice makes areas read as further up-market than the data show.
- **B.2 (sign-blind, never a bare figure) is honoured, not weakened.** A tied cell now shows HHI
  together with "Tied" instead of a signed type. That is not a "bare HHI". The label is an explicit
  statement that no single sign exists, and the "Dominance is sign-blind" Alert stands directly
  above every table. Showing one of the tied types, which is what happened before, was a *false*
  sign, and that is worse for B.2 than an honest "no single sign".
- **The tier is not leaked on tied rows.** The page SQL still selects `top_child_offering_tier`
  (the tier of the alphabetical pick), but no table displays it. Evidence's CSV download exports
  only the displayed columns (`dataSubset(data, $props.columns…)` in
  `@evidence-dev/core-components/…/_DataTable.svelte`), so the tier is not exported either. The
  raw source (`select *`) does carry `top_child` and the tier in the client bundle, but now with
  `is_top_tied` / `n_top_tied` and schema descriptions that say `top_child` is an arbitrary pick on
  tied rows. Machine readers have what they need. This meets the #363 §4 requirement that the tier
  "is not read on tied rows". O1 tidies this up.
- **No stigma vector.** The label names no type, cuisine or group. The cuisine-typed group is still
  excluded at the source layer (B.3), and #379 does not change that.

## 7. Recommendations (all non-blocking)

- **O1 (hygiene, web).** In the five page queries, either drop the unused `top_child_offering_tier`
  or null it on tied rows (`case when is_top_tied then null else top_child_offering_tier end`). A
  future column added to the table then cannot show a tied row's alphabetical-pick tier by
  accident.
- **O2 (optional wording, `/methodology-oa-modes`).** Add the reason to the replacement sentence:
  "…the area tables show **Tied (no single leading type)** instead of naming one of them, because
  no single type leads and naming one would suggest a direction the data do not show." The current
  sentence is accurate without this.
- **O3 (optional, follow-up).** Consider naming *all* tied types in a tied cell (for example
  "Tied: Cafe / Fast Food"). This would keep the B.2 signed co-presentation without favouring any
  type. A Café/Fast-Food tie and a Bar/Culture tie mean different things for the tier ladder, and
  the current label hides that difference. It would need a tied-children list in the mart (DE +
  geo-DS + domain). It is not required, because "Tied" is already neutral and correct.
- **Follow-up (pre-existing, not caused by #379; recommend that the PM files a ticket).** In
  `/methodology-oa-modes` §5:
  - The B.2 Alert says every dominance figure is paired with "the leading type's own name and its
    tier on the same causal-relevance ladder". The relocated area tables (#298) show the name but
    not the tier. Either show the tier (it is a methodology-bearing display change, so it goes
    through the gate) or reword the sentence to match what the tables show.
  - The B.3 Alert still says "The live table below enforces this…", but the live table moved to
    the area pages in #298.

  Both are public-text accuracy issues that predate this branch.

## 8. Domain sign-off record

```json
{
  "verdict": "pass",
  "domain_rationale": "#379 implements #363 D4's follow-up as specified. is_top_tied marks exactly the cells whose top_child came from the alphabetical tie-break (same 9-decimal rounding). On the public Berlin cut, 97 of 2,249 cells are tied, and 50 of them were previously shown as 'Cafe', the tier-3 type. This confirms the systematic up-market labelling bias, and #379 removes it at the root. 'Tied (no single leading type)' is accurate, neutral and plain, and reads correctly next to Top-share and the type count. Removing the alphabetical-pick disclosure is required, because it would now be false. The /methodology-oa-modes replacement sentence matches the pages. On the published standard variant, 9-decimal equality is exact count equality, so near-ties at the 10th decimal cannot reach readers. Thin ties are suppressed under B.4. B.2 is honoured: an explicit 'no single sign' is better than a false sign. The tier of the alphabetical pick is neither displayed nor exported in the table CSV.",
  "theory_risks": [
    "Tied cells carry no sign at all; a reader cannot tell a Cafe/Fast Food tie from a Bar/Culture tie (O3).",
    "Unused top_child_offering_tier remains in the page SQL on tied rows; harmless today, a latent display risk (O1).",
    "Pre-existing: the /methodology-oa-modes B.2 Alert claims tier co-presentation that the area tables do not show; the B.3 Alert points to a 'live table below' that moved in #298."
  ],
  "recommendations": [
    "O1: null or drop top_child_offering_tier on tied rows in the five page queries.",
    "O2 (optional): add 'because no single type leads…' to the oa-modes replacement sentence.",
    "O3 (optional follow-up): name all tied types in tied cells, via a tied-children list in the mart.",
    "Follow-up ticket: reconcile the oa-modes §5 B.2 tier claim and the stale B.3 'live table below' text with the relocated area tables."
  ]
}
```

Verdict: PASS
