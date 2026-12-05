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

## Validation

After deploy, re-run **Validate fix** on the Not found (404) report. Google may keep the old chunk URLs listed until crawl confirms they stay excluded—that is normal.

Do **not** create a Vercel project or marketing page for `mta-sts.*`.
