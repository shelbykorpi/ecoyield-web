# EcoYield.ai — Marketing Website

Production marketing site for EcoYield.ai, the smart farm operating system for poultry.

## Stack

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS 3** with custom `eco-*` color scale
- **Framer Motion** for animation, **Lucide** + **react-icons** for icons
- **Notion API** integration (optional; gated on `NOTION_API_KEY`)
- ESLint with `next/core-web-vitals` + `next/typescript`

Stack mirrors `Powerclub-Global/powerclub-global-web` patterns.

## Pages

| Route | Purpose |
|---|---|
| `/` | Hero, pillars (Sense/Predict/Optimize/Verify), stats, CTA |
| `/platform` | Full product story, capabilities grid, FAQs |
| `/pilot` | 90-day pilot program with qualifying form |
| `/about` | Company story and mission |
| `/contact` | Email + general inquiry form |
| `/api/contact` | Lead webhook (POST → `PILOT_LEAD_WEBHOOK_URL`) |

## Local development

```bash
pnpm install   # or npm install
pnpm dev       # http://localhost:3000
```

## Environment variables

Copy `.env.example` to `.env.local` and fill in what you need. All are optional for local dev.

| Var | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL (defaults to https://ecoyield.ai) |
| `NEXT_PUBLIC_GA_TRACKING_ID` | Google Analytics ID (GA disabled if absent) |
| `NOTION_API_KEY` | Enables Notion-backed CMS (blog, etc.) |
| `NOTION_DATABASE_ID` | Source database for Notion CMS |
| `PILOT_LEAD_WEBHOOK_URL` | Where contact-form submissions are POSTed |

## Deploy

Built for Vercel.

```bash
vercel link    # one-time
vercel deploy  # preview
vercel --prod  # production
```

Migrating `ecoyield.ai` away from GoDaddy: add the domain in Vercel, then update GoDaddy DNS to point `@` and `www` at Vercel.

## SEO

- Per-page `Metadata` with title template, OG, and Twitter cards
- JSON-LD `Organization`, `WebSite`, and `SoftwareApplication` rendered in root layout
- Auto-generated sitemap (`/sitemap.xml`) and robots (`/robots.txt`)
