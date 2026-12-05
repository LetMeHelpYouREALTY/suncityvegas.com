# Sun City Summerlin — Agent Instructions

## Production binding (hard rule)

| Role | Value |
| --- | --- |
| Public site | `https://www.suncityvegas.com` |
| GitHub (deploys) | `LetMeHelpYouREALTY/suncityvegas.com` |
| Vercel project | `suncityvegas.com` (`prj_qTuKTp4ETuSYkjYwAOFRmJmsHp6x`) |
| CTA phone | `(702) 718-0043` |
| Primary ZIP | `89134` |

Never create a second Vercel project for this domain. Resolve by **custom domain ownership** (`vercel-existing-project-first`).

## Search Console (`sc-domain:suncityvegas.com`)

Domain property covers **all** hostnames, including email infrastructure:

| URL | Expected | Action |
| --- | --- | --- |
| `mta-sts.suncityvegas.com/` | Email MTA-STS only | Cloudflare Worker `duffy-mta-sts` → `200` + `noindex` (not a site page) |
| `/_next/static/chunks/*?dpl=…` | Stale build hashes | Leave 404; headers `X-Robots-Tag: noindex` |
| `www.suncityvegas.com/` | Index | Primary URL to inspect / request indexing |

See `docs/GSC-404-EXCLUSIONS.md`. Do not build a marketing page on `mta-sts.*`.

## Stack

Next.js 15 App Router + TypeScript + Tailwind. Deploy by pushing **`main`** (Vercel Production). CTA stays `(702) 718-0043`.
