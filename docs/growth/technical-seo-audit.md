# Technical SEO Audit & Fixes — EcoYield.ai

_Phase 1 deliverable. This documents the audit of the site as it stood, the fixes applied in this change set, and the expected SEO impact. Severity: **P0** (blocks indexing/ranking) → **P3** (polish)._

## The #1 issue — read this first

**CRITICAL / P0 — the entire site can sit behind an investor password.**
`middleware.ts` redirects every non-exempt route to `/investor-login` whenever the `INVESTOR_PASSWORD` env var is set. If that variable is set in production, **Googlebot and every AI crawler receive a redirect to a login page and can index nothing.** No amount of on-page SEO matters while that is true.

- This is a **business/config decision, not a code bug**, so it was intentionally **not** removed here.
- `robots.txt`, `sitemap.xml`, and static assets are already exempted in the middleware matcher, so those remain reachable — but the pages they point to are not.
- **Recommendation:** for the public marketing/SEO surface, run production with `INVESTOR_PASSWORD` **unset**, and gate only genuinely private routes (e.g. a `/investors` data room) behind auth. Do not attempt to "allow only Googlebot" — serving different content to crawlers than to users is cloaking and risks a manual penalty.

Everything below assumes the public pages are crawlable.

## Findings & fixes

| # | Issue | Area | Severity | Fix applied | Expected impact |
|---|-------|------|----------|-------------|-----------------|
| 1 | Whole site can be login-gated from crawlers | Indexing | **P0** | Documented above; middleware left intact by design. Recommendation issued. | Unblocks indexing of the entire site when actioned |
| 2 | Thin Organization schema; no founder, no product/entity, no disambiguation vs EcoYield.io | Structured data | **P0** | Rebuilt `components/JsonLd.tsx` on a connected `@graph` (`lib/schema.ts`): Organization + Person (founder) + WebSite + SoftwareApplication + Product + DefinedTermSet, linked by stable `@id`s, with `disambiguatingDescription`. | Entity recognition in Knowledge Graph; separation from EcoYield.io |
| 3 | `favicon.ico` referenced in metadata but **no file existed** (404) | Favicons | P1 | Added `app/icon.tsx` + `app/apple-icon.tsx` (generated via `next/og`); removed dead `/favicon.ico` reference. | Valid favicon across browsers/tabs/SERP |
| 4 | Org schema `logo` pointed at `/logo.png` which **did not exist** | Structured data | P1 | Added `public/logo.svg`; schema `ImageObject` now points to it. | Valid logo for Knowledge Panel/rich results |
| 5 | No Open Graph / Twitter image — links unfurled blank | OG / Twitter Cards | P1 | Added `app/opengraph-image.tsx` + `app/twitter-image.tsx` (1200×630, generated). | Rich social/AI-surface previews; higher CTR |
| 6 | Sitemap listed only 8 static routes; **blog posts absent**, no pillars | Sitemap | P1 | `app/sitemap.ts` now includes pillar pages + published blog posts from the DB (with build-time fallback), tuned priorities/changefreq. | Faster discovery/indexing of all content |
| 7 | `robots.ts` didn't disallow admin/login | Robots.txt | P2 | Disallow `/admin`, `/investor-login`, `/api/`; added `host`. | Keeps private/utility routes out of the index; saves crawl budget |
| 8 | No canonical URLs on any page | Canonicals | P1 | Added `alternates.canonical` to the root layout and every page (incl. blog posts). | Prevents duplicate-URL dilution; consolidates signals |
| 9 | No per-page breadcrumb/FAQ/Article structured data | Structured data | P2 | `BreadcrumbList` on pillars/platform/about; `FAQPage` on platform + pillars; `Article` on blog posts (`lib/schema.ts` + `components/SchemaScript.tsx`). | Breadcrumb & FAQ rich results; article eligibility |
| 10 | Generic, off-strategy keywords/description in root metadata | Metadata | P2 | Rewrote to the category positioning; centralized in `lib/site.ts`; added `robots.googleBot` (`max-image-preview:large`, `max-snippet:-1`), `publisher`, `creator`, `category`. | Correct topical framing; larger SERP snippets |
| 11 | Positioning drift ("smart farm OS") vs the intended category | On-page / entity | P2 | Aligned hero badge, footer, platform, and about copy to "Trusted Intelligence Infrastructure" / SPAV without inventing claims. | Consistent entity/category signal |
| 12 | Weak internal linking; no topical hubs | Internal linking | P1 | Added 6 pillar pages, an "Intelligence" footer column sitewide, cross-links between pillars, and an in-content link from the home pillars section. | Distributes authority; builds topical clusters |
| 13 | No topical-authority pages for core concepts | Content / topical authority | P1 | Created `/spav-architecture`, `/intelligence-hub`, `/barn-intelligence`, `/commercial-poultry-ai`, `/ai-accountability`, `/trusted-intelligence-infrastructure`. | Rankable entity pages; AI-answer sources |

## Areas audited and already healthy

- **Framework SEO**: Next.js App Router with the Metadata API and a correct `metadataBase` — titles/descriptions render server-side. `lang="en"` is set.
- **Core Web Vitals / performance**: static generation for marketing pages; `next/font` (Geist) self-hosts fonts (no layout shift, no third-party font requests); Tailwind keeps CSS lean. Main watch-item: the 2.3 MB `public/before-after.png` and blog `<img>` tags — see below.
- **Mobile**: responsive Tailwind layouts with a working mobile nav.
- **HTTPS / security headers**: platform-level (host) concern; see remaining work.

## Verified

- `npm run typecheck` — clean.
- `npm run build` — succeeds; all 6 pillar pages prerender; `sitemap.xml`, `robots.txt`, `icon`, `apple-icon`, `opengraph-image`, `twitter-image` all generate.
- Runtime smoke test: canonical tags present; full JSON-LD `@graph` (Organization/Person/WebSite/SoftwareApplication/Product/DefinedTerm/WebPage/BreadcrumbList/FAQPage) renders; founder and EcoYield.io disambiguation present.

## Remaining work (not in this change set)

| Item | Severity | Why it's deferred |
|------|----------|-------------------|
| Unset `INVESTOR_PASSWORD` for public pages (or split public vs. private) | **P0** | Deployment/business decision |
| Security headers (CSP, HSTS, X-Content-Type-Options, Referrer-Policy) via `next.config.ts` `headers()` or host | P2 | Low SEO weight, real trust weight; worth adding |
| Optimize `before-after.png` (2.3 MB) and switch blog `<img>` → `next/image` | P2 | Image weight hurts LCP; needs the image pipeline/loader decision |
| Google Search Console + Bing Webmaster verification; submit sitemap | P1 | Requires account access + DNS/meta token |
| Set `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_GA_ID` in prod | P1 | Env config |
| Populate `sameAs` with live Crunchbase/LinkedIn/X once confirmed | P2 | Needs verified profile URLs |
