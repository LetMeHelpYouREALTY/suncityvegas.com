# Search Console — Review snippets (`suncityvegas.com`)

Export example: `suncityvegas.com-Review snippets-Issue-2026-12-05.xlsx`

## Issue text

> A nested `<parent_node>` object can't contain the `itemReviewed` field. Remove `itemReviewed` to avoid directional conflict.

## Status (as of export)

| Signal | Value |
| --- | --- |
| Affected items (chart) | Peaked at **10** (2026-10-04 → 10-26), then **5**, then **0** from **2026-10-30** onward |
| Example URLs table | Empty (no remaining URLs) |
| Code | No `itemReviewed` / no `ReviewJsonLd` |

## Root cause (fixed)

`components/ReviewJsonLd.tsx` emitted:

```json
{
  "@type": "RealEstateAgent",
  "review": [{ "@type": "Review", "itemReviewed": { "@id": ".../#agent" } }]
}
```

That is both **nested** (via `review`) and **pointing** (via `itemReviewed`) — Google’s directional conflict. Self-serving site reviews are also ineligible for review-snippet stars.

**Fix shipped:** removed `ReviewJsonLd` from homepage + testimonials (commit `55df351`). Visible testimonials stay; Google Reviews links remain the trust signal.

## Do / Don’t

- Do: keep GBP / “View Google Reviews” CTAs.
- Don’t: re-add nested `Review` + `itemReviewed` under LocalBusiness / RealEstateAgent.
- Don’t: invent AggregateRating from site testimonials.

## Validate in GSC

Enhancements → Review snippets → if a validation is open, run **Validate fix**. With 0 affected items since 2026-10-30, the report should stay clean after re-crawl.

```bash
pnpm run check:schema
```
