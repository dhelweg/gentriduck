# #405 domain re-check: dominant_cuisine withdrawal (R1, F3-F5 only)

Verdict: PASS

Scope: findings F3 (F3a, F3b, F3c), F4 and F5 of `docs/epic-c/398-design-consult.md`, diff
`1d0191e97..8a19a7aaa`. Checked from the diff and `data/build-results/32fb795a198a-dbt.json`
(exit 0). The DuckDB file was not opened.

## Domain rationale

- F3a: the cuisine CTEs and the four columns are gone from `mart_area_amenities`, and `schema.yml`
  has no cuisine entry. `gastro_poi_count` is kept as specified. Met.
- F3b: the web source has an explicit 14-column list with no cuisine column. Met.
- F3c: all five area pages lost the cuisine columns and the `{#if}` sentence. Binding condition (5)
  now reads "withdrawn by #398 domain F3". No public explanation of the removal was added, which
  D5d requires. The Hamburg overview row no longer promises a cuisine line. Met.
- F4: the guard scans all 20 marts, self-checks for undeclared marts, and matches the pattern I
  specified. It failed on the old mart and passes now. The D5d bullets are in both review skills.
  Met.
- F5: the internal record is in `I20-poi-curation-rules.md` §2 and `I20-domain-signoff.md`, with the
  text I specified. Met.

## F1 ruling (reviewer's pattern-breadth finding)

Ruling: option (a). Keep the strict pattern and do not narrow it.

- The guard exists to fail closed on nationality-coded labels. A narrowed `arab(ic|ian|s)?` would
  miss other forms, such as "Arabisch" or "Arabe" in a free-text or OSM value.
- A false positive costs one allowlist line and a deliberate look. A false negative costs a
  nationality label on a public page.
- `ethnic` and `arab\w*` can hit street names ("Arabellastraße") if an area or address mart is ever
  added. Today none is.

Required text change (finding F1, low severity, non-blocking, can ride on the next touch of the
test). Add to the test header, after the "Word boundaries ..." line:

> "Known false positives: street or place names such as 'Arabellastraße' or 'Arabische Straße' also
> match `arab\w*`. This is deliberate (fail closed). A mart that legitimately carries such names
> needs a per-mart allowlist entry here that cites a domain sign-off, never a narrowed pattern."

## Remaining build-output hits

- "migrant-heavy population" (`web/pages/methodology.md` line 97): acceptable for this ticket. It is
  a descriptive baseline-covariate phrase, not a cuisine label. It is the type of wording OA-D0 asks
  us to watch, though, so I am flagging it. Follow-up F6 (low, separate ticket, domain copy check):
  replace it with "a young, highly mobile population with a high share of residents without German
  citizenship", or whichever EWR indicator the sentence relies on.
- "Turkish" in the `methodology-oa-modes` example list (line 568): acceptable. The row says the
  computation is internal study only and never shown, and the anti-stigma note follows. The word
  names the withheld category and does not state a finding. No follow-up needed. If the page is
  next edited, "(Asian, German, Greek, ...)" could be shortened to "(national or regional cuisine
  categories)".
- The "arabic" SVG attribute and the binary byte hit are unrelated to area labels. No action.

## Optional

Mark Hamburg header condition (1) "most common cuisine, never dominant" as moot, since nothing is
rendered. Suggested text: "(1) moot after #398 F3: no cuisine wording is rendered." This is
recommended and not required. Do it when the file is next touched, not as a blocker.

## Findings ID list

- F1 (low, non-blocking): add the false-positive note to the test header (text above).
- F6 (low, separate ticket): reword "migrant-heavy population" in `methodology.md`.
- F7 (optional): mark Hamburg header condition (1) moot.

No blocking findings.

```json
{ "verdict": "pass", "domain_rationale": "Cuisine labels fully withdrawn from mart, source, pages; guard and internal record in place per spec.", "theory_risks": ["street-name false positives in guard if an address mart is added", "migrant-heavy wording in methodology.md"], "recommendations": ["F1", "F6", "F7"] }
```
