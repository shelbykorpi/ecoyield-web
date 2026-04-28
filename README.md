# EcoYield.ai — Marketing Website

Production marketing site for EcoYield.ai, the smart farm operating system for poultry.

## Stack

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS 3** with custom `eco-*` color scale + `@tailwindcss/typography`
- **Framer Motion** for animation, **Lucide** + **react-icons** for icons
- **better-sqlite3** + **bcryptjs** for the admin CMS (mirrors PCG `okb-web` pattern)
- **marked** for blog post markdown rendering
- ESLint with `next/core-web-vitals` + `next/typescript`

Stack mirrors `Powerclub-Global/okb-web` (admin pattern) and `Powerclub-Global/powerclub-global-web` (marketing pattern).

## Public pages

| Route | Purpose |
|---|---|
| `/` | Hero, stats, before/after, pillars, CTA |
| `/platform` | Full product story, capabilities grid, FAQs |
| `/use-cases` | Per-segment scenarios + +3.88σ pilot story |
| `/security` | Data residency, encryption, blockchain rationale |
| `/pilot` | 90-day pilot program with qualifying form |
| `/blog` | Published posts (rendered from SQLite) |
| `/blog/[slug]` | Individual post page |
| `/about` | Company story and mission |
| `/contact` | General inquiry form |

## Admin panel

| Route | Purpose |
|---|---|
| `/admin/login` | Sign-in page |
| `/admin` | Overview dashboard (counts) |
| `/admin/blog` | Post list |
| `/admin/blog/new` | Create post |
| `/admin/blog/[id]` | Edit / delete post |
| `/admin/submissions` | Pilot + general inquiry inbox, mark-as-read |
| `/admin/settings` | Update username, email, password |

Auth: HTTP-only cookie session (`ey_admin_session`), 7-day TTL, bcrypt-hashed passwords. Default account is seeded from env vars on first login attempt.

## API routes

Public:
- `POST /api/contact` — submit a contact / pilot inquiry
- `GET /api/blog` — list published posts
- `GET /api/blog/[slug]` — fetch a published post

Admin (cookie-gated):
- `POST /api/admin/login` / `POST /api/admin/logout` / `GET /api/admin/session`
- `GET /api/admin/overview`
- `GET|POST /api/admin/blog`, `GET|PUT|DELETE /api/admin/blog/[id]`
- `GET|PATCH /api/admin/submissions` (PATCH marks read)
- `PUT /api/admin/settings`

## Local development

```bash
npm install
npm run dev   # http://localhost:3000 (or 3001 if 3000 is taken)
```

Default admin credentials on first run:
- username `admin`
- password `ChangeMe123!`

Change them at `/admin/settings` immediately after first login.

## Environment variables

Copy `.env.example` to `.env.local` and fill in what you need.

| Var | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL (defaults to https://ecoyield.ai) |
| `NEXT_PUBLIC_GA_TRACKING_ID` | Google Analytics ID (GA disabled if absent) |
| `EY_ADMIN_USERNAME` / `EY_ADMIN_EMAIL` / `EY_ADMIN_PASSWORD` | Seed account on first login |
| `PILOT_LEAD_WEBHOOK_URL` | Optional webhook — leads also get forwarded here |

## Database

SQLite file at `data/ecoyield.db` (gitignored). Created automatically on first request. Tables: `ey_admin_users`, `ey_admin_sessions`, `ey_blog_posts`, `ey_contact_submissions`, `ey_settings`.

For Vercel deploy: `data/` is replaced by `/tmp/` (ephemeral). For production with persistence, swap to Vercel Postgres / Neon — `lib/db.ts` is the single integration point.

## Deploy

```bash
vercel link
vercel deploy        # preview
vercel --prod        # production
```

Migrating `ecoyield.ai` away from GoDaddy: add the domain in Vercel, then update GoDaddy DNS to point `@` and `www` at Vercel.

## SEO

- Per-page `Metadata` with title template + OG + Twitter cards
- JSON-LD `Organization`, `WebSite`, `SoftwareApplication` rendered in root layout
- Auto-generated `/sitemap.xml` and `/robots.txt`
- `/admin/*` routes carry `robots: { index: false, follow: false }` to prevent indexing
