# Search Console “Not found (404)” on suncityvegas.com

Domain property: `sc-domain:suncityvegas.com` (covers apex + all subdomains).

## Expected exclusions (do not “fix” as marketing pages)

| URL pattern | Why it 404s / must not rank | Action |
|---|---|---|
| `https://mta-sts.suncityvegas.com/` | Email MTA-STS host (RFC 8461), not the realtor site | Worker `duffy-mta-sts` serves `200` + `X-Robots-Tag: noindex` on `/`; policy stays at `/.well-known/mta-sts.txt` |
| `https://www.suncityvegas.com/_next/static/chunks/*.js?dpl=…` | Stale Next.js/Vercel build hashes from prior deployments | Leave as 404. Live HTML references current hashes only. Headers send `X-Robots-Tag: noindex` on `/_next/static/*` |
| `https://www.suncityvegas.com/_next/static/chunks/*.css?dpl=…` | Same as above | Same |

## What to inspect instead

- `https://www.suncityvegas.com/`
- Money pages in the sitemap (`/homes-for-sale`, `/amenities`, etc.)

## Validation checklist (GSC — do this in the UI)

Property: `sc-domain:suncityvegas.com`

| # | Where | Click |
| --- | --- | --- |
| 1 | **Page indexing → Not found (404)** | **Validate fix** (restart if validation started before 2026-12-05) |
| 2 | **Enhancements → Review snippets** | **Validate fix** (0 affected since 2026-10-30; confirm stays clean) |
| 3 | **URL Inspection** | Test only `https://www.suncityvegas.com/` — Request indexing if “URL is on Google” is stale |

Expect after re-crawl:

- `mta-sts.suncityvegas.com/` leaves **Not found** → **Excluded by noindex** (live: `200` + `X-Robots-Tag`)
- `/_next/static/chunks/…?dpl=…` stay excluded 404s (old digests; healthy)
- Review snippets stays at **0** affected (do not re-add `ReviewJsonLd`)

Live checks (agent / ops):

```bash
curl -sI https://mta-sts.suncityvegas.com/ | grep -i 'HTTP\|x-robots'
curl -sI 'https://www.suncityvegas.com/_next/static/chunks/missing.css' | grep -i 'HTTP\|x-robots'
```

Do **not** create a Vercel project or marketing page for `mta-sts.*`.
