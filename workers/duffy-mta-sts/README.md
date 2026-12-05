# duffy-mta-sts

Cloudflare Worker that serves `https://mta-sts.<domain>/.well-known/mta-sts.txt` for Duffy portfolio zones (Email Routing / MTA-STS).

## Why `/` is not a 404 anymore

Google Search Console URL Inspection on `https://mta-sts.suncityvegas.com/` previously failed with **Not found (404)**. That hostname is **email infrastructure**, not a page that should rank. The Worker now returns:

- `200` + `X-Robots-Tag: noindex, nofollow` on `/`
- `robots.txt` with `Disallow: /`
- Unchanged STS policy at `/.well-known/mta-sts.txt` (`mode: testing` except the pilot host)

## GSC guidance

- Inspect **`https://www.suncityvegas.com/`**, not `mta-sts.*`
- Do not add `mta-sts.suncityvegas.com` as a Search Console property
- Optional: Removals → temporary for the mta-sts root if it appeared in coverage

## Deploy

Worker script name in the Cloudflare account: **`duffy-mta-sts`**. Custom domains are already attached per zone (including `mta-sts.suncityvegas.com`). Upload `worker.js` as the Worker module after edits; do not create a second MTA-STS project on Vercel.
