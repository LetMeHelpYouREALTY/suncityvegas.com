# GBP portfolio audit — Dr. Jan Duffy

**Date:** 2026-12-05 (America/Los_Angeles)  
**Source:** Businesses table provided in chat (Verified / Verification required)  
**Registry:** `content/registry/gbp-portfolio-2026-12-05.csv`

## C) Consistency & multi-location risk findings

### Blocking
| Issue | Why it matters | Action |
| --- | --- | --- |
| **Mesquite Estates — Verification required** | Unverified GBP will not perform; don’t build SEO around it yet | Complete Google verification before site push |
| **Centennial Hills — repo/project name ≠ public domain** | Public URL is **`centennialhillshomesforsale.com`**; live Vercel+Git are named **`centennialshillshomes.com`** (`prj_TLwp1Gex…`). Creating a second Vercel project from the domain-spelled GitHub sibling was a regression (orphan `prj_rgemWiZ…`). | Always resolve by **custom domain on Vercel**; never `create_project` when domains already map. CTA **(702) 903-1952**. Close wrong-repo PRs; delete orphan project (human). |
| **Sun City Summerlin GBP URL mismatch risk** | Live site uses `share.google/4rJ2ZUQZBJ9KM45Mh` / kgmid `/g/11krd1p4cz`; portfolio lists business.google.com `n/1631426758181403425` fid `8590508489507020882` | Confirm they are the **same** listing; if not, consolidate citations |

### High duplicate-content / Knowledge Graph confusion risk
| Cluster | Profiles | Risk | Fix |
| --- | --- | --- | --- |
| **89166 NW** | Skye Canyon, Providence, Arroyo at Skyeview | Near-identical “northwest Las Vegas master plan” copy | Separate H1, village names, amenity proofs, maps; never share paragraphs |
| **55+ Del Webb pair** | Sun City Summerlin (89134) + Del Webb North Ranch (89086) | Age-qualified language templates bleed | Different rec/golf facts, different ZIPs, different comps bands |
| **Summerlin vs Summerlin 55+** | Summerlin Real Estate (89135) vs Sun City Summerlin (89134) | Brand/name collision in SERPs | Explicit “all-ages Summerlin” vs “55+ Del Webb Sun City Summerlin” in every title/H1 |
| **89138 West** | Heritage Stonebridge, The Vistas, Open House Marketplace | Shared ZIP / West Summerlin language | Marketplace = service brand; others = community brands |
| **89101 Downtown** | Arts District Condos + Probate (4th St) | Same city block energy | Condo lifestyle vs probate process FAQs—don’t cross-link as if same product |

### Naming / NAP hygiene
- Keep **exact GBP business name** in Organization/LocalBusiness schema and visible brand chrome.
- **Street address** in schema + map must match that row’s street; sites may still put brokerage/license/street disclosure in **footer only** for UI.
- Confirm **one CTA phone per domain** in a phone registry; do not default every site to the same line without a tracking plan.
- Avoid “safe neighborhood / family-friendly / good schools” language on all profiles (Fair Housing).

### Recommended implement order (after Sun City pattern)
1. Centennial Hills (canonical domain decision first)  
2. Skye Canyon → Providence → Arroyo (89166 trio, one at a time)  
3. Summerlin (all-ages) — explicitly vs 55+  
4. Del Webb North Ranch 55+  
5. Henderson / MacDonald Highlands  
6. Probate Real Estate Sales (service niche)  
7. Remaining tier-2 geos  

## A) Registry usage
Fill `domain_placeholder` + `cta_phone_placeholder`, then mirror into each Vercel project:
- `SITE_HYPERLOCAL_AGENT_PROMPT` (shared)
- `NEXT_PUBLIC_SITE_DOMAIN`
- `NEXT_PUBLIC_HYPERLOCAL_PRIMARY_ENTITY` / `_ZIP` / `_NICHE`
- `NEXT_PUBLIC_HYPERLOCAL_CONFIG` (unique JSON proofs per row)

## B) Next site kickoff
**Centennial resolved (2026-12-05):**
- Canonical public domain: `https://www.centennialhillshomesforsale.com`
- Code + deploy: GitHub `LetMeHelpYouREALTY/centennialshillshomes.com` → Vercel `centennialshillshomes.com` (`prj_TLwp1GexGoCXJHUhc0HdMk4WyOrM`)
- Do **not** use sibling repo `centennialhillshomesforsale.com` for production work
- Skill: `vercel-existing-project-first` (user store)

Next geos after Centennial PR merges on the **live-linked** repo: Skye Canyon → Providence → Arroyo (89166 trio).
