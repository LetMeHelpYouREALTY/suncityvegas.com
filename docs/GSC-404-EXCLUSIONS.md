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

## Validation (what you do in GSC)

1. Open **Page indexing → Not found (404)** for `sc-domain:suncityvegas.com`.
2. Click **Validate fix** (or start a new validation if the prior one predates 2026-12-05).
3. Expect:
   - `mta-sts.suncityvegas.com/` to leave **Not found** and land under **Excluded by ‘noindex’ tag** (or similar) after Google re-fetches the `200` + `X-Robots-Tag` response.
   - The two `/_next/static/chunks/…?dpl=…` URLs to **stay** as excluded 404s forever (old deploy digests). That is healthy.
4. URL Inspection target for “is my site indexed?” → `https://www.suncityvegas.com/` only.

Live checks (agent / ops):

```bash
curl -sI https://mta-sts.suncityvegas.com/ | grep -i 'HTTP\|x-robots'
curl -sI 'https://www.suncityvegas.com/_next/static/chunks/missing.css' | grep -i 'HTTP\|x-robots'
```

Do **not** create a Vercel project or marketing page for `mta-sts.*`.
