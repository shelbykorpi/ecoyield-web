# Performance & Growth Dashboard — SPEC (Phase 11)

**Owner:** Entity SEO & AI-Search Lead
**Nature of this document:** a **specification** for the SEO/growth dashboard — metric definitions, sources, cadence, targets, and layout.
**Important:** Every number, target, and threshold below is a **placeholder / target to be populated once tracking is live.** Nothing here is measured live data. Fields marked *TBD* are calibrated after a baseline period.

---

## 1. North-star framing — enterprise authority, not vanity traffic

EcoYield.ai sells **infrastructure to large-scale poultry enterprises** via 90-day pilots. Success is **not** raw traffic — a consumer-blog KPI set would mislead. The north star is:

> **Recognized, uncontested entity authority that converts a small, high-intent enterprise audience.**

Concretely, we optimize for:
- **Entity correctness & distinctness** — AI/search answer *"What is EcoYield.ai?"* right and never conflate with EcoYield.io.
- **Qualified enterprise reach** — impressions/clicks on high-intent, industry-specific queries (poultry autonomy, barn intelligence, AI accountability), not broad volume.
- **Authority signals** — quality backlinks from ag/trade/tech sources, branded search growth, and share of correct AI citations.
- **Pipeline proxy** — pilot inquiries / demo requests attributable to organic + AI search.

Vanity metrics (total sessions, generic keyword volume) are **secondary/context only** and explicitly deprioritized in targets.

---

## 2. Metric catalog

Each metric: **definition | source/tool | cadence | target/threshold | owner.** Targets are placeholders pending baseline.

### 2.1 Acquisition & visibility

| Metric | Definition | Source/Tool | Cadence | Target / Threshold *(placeholder)* | Owner |
|---|---|---|---|---|---|
| Organic traffic | Sessions/users from organic search | GA4 (Organic Search channel) | Weekly | Steady MoM growth in *qualified* segment; TBD baseline | SEO Lead |
| Impressions | Times site appeared in Google results | Google Search Console (GSC) | Weekly | ↑ on target query set; TBD | SEO Lead |
| Clicks | Clicks from Google results | GSC | Weekly | ↑ with maintained CTR; TBD | SEO Lead |
| CTR | Clicks ÷ impressions | GSC | Weekly | ≥ position-adjusted benchmark; watch drops | SEO Lead |
| Branded search volume | Impressions/clicks on "EcoYield.ai", "Shelby Korpi", product names | GSC (query filter) | Monthly | Sustained ↑ (authority proxy) | SEO Lead |
| Keyword rankings | Avg/target-keyword position | GSC (position) + Ahrefs/Semrush | Weekly | Top 10 for priority enterprise terms; TBD list | SEO Lead |

### 2.2 Authority & off-site

| Metric | Definition | Source/Tool | Cadence | Target / Threshold *(placeholder)* | Owner |
|---|---|---|---|---|---|
| Backlinks | Count of referring external links | Ahrefs / Semrush | Monthly | Net-new **quality** links (ag/trade/tech); reject spam | SEO Lead |
| Referring domains | Unique linking domains | Ahrefs / Semrush | Monthly | Steady ↑ in relevant domains; TBD | SEO Lead |
| Domain authority / rating | Third-party authority score (DR/DA) | Ahrefs (DR) / Moz (DA) | Monthly | Directional ↑; **not** a Google metric — trend only | SEO Lead |

### 2.3 Technical health & Core Web Vitals

| Metric | Definition | Source/Tool | Cadence | Target / Threshold | Owner |
|---|---|---|---|---|---|
| LCP (Largest Contentful Paint) | Load perf of main content | CrUX / PageSpeed Insights; GSC CWV report | Monthly | **"Good" ≤ 2.5 s** (75th pct) | Eng + SEO |
| INP (Interaction to Next Paint) | Responsiveness (replaced FID) | CrUX / PSI; GSC CWV | Monthly | **"Good" ≤ 200 ms** (75th pct) | Eng + SEO |
| CLS (Cumulative Layout Shift) | Visual stability | CrUX / PSI; GSC CWV | Monthly | **"Good" ≤ 0.1** (75th pct) | Eng + SEO |
| Technical-SEO score | Composite: indexation, crawl errors, sitemap, canonicals, structured-data validity, mobile usability, HTTPS | Ahrefs/Semrush Site Audit + GSC Coverage + Rich Results Test | Monthly | ≥ 90/100 (tool composite); 0 critical errors | Eng + SEO |

### 2.4 Entity & AI-search (the differentiators)

| Metric | Definition | Source/Tool | Cadence | Target / Threshold *(placeholder)* | Owner |
|---|---|---|---|---|---|
| Knowledge Graph progress | Whether Google recognizes EcoYield.ai as a distinct entity (Knowledge Panel presence; correct sameAs; entity resolution in results) | Manual (brand SERP inspection), GSC, Wikidata status | Monthly | Distinct panel/entity established; **no** conflation with EcoYield.io | SEO Lead |
| AI-search visibility | Correctness & presence of EcoYield.ai in generative answers | Manual prompt audit (see ai-search-optimization.md §6) across AI Overviews, ChatGPT, Claude, Gemini, Perplexity, Copilot | Monthly | ↑ share of **correct** answers | SEO Lead |
| **AI conflation rate** *(key)* | Share of AI answers that mix in/confuse EcoYield.io | Manual prompt audit | Monthly | **→ 0%** | SEO Lead |
| Entity-consistency score | % of checklist signals in target state (knowledge-graph-strategy.md §8) | Manual checklist review | Monthly | 100% of P0 signals | SEO Lead |

### 2.5 Content & competitive

| Metric | Definition | Source/Tool | Cadence | Target / Threshold *(placeholder)* | Owner |
|---|---|---|---|---|---|
| Content performance | Per-page organic clicks, impressions, avg position, engagement, conversions | GSC (page) + GA4 (landing page + events) | Monthly | Each pillar page ranks + converts; prune/upgrade underperformers | SEO Lead |
| Conversion (pilot inquiries) | Demo/pilot requests attributable to organic + AI search | GA4 (key events) + CRM | Monthly | ↑ qualified inquiries; TBD baseline | SEO Lead + Growth |
| Competitor comparison | Relative visibility/authority vs comparable AgTech/AI-infra players | Ahrefs/Semrush (share of voice, keyword gap, DR) | Quarterly | Close gaps on priority terms; context not vanity | SEO Lead |

> **Guardrail:** competitor comparison uses *comparable AgTech/AI-infra companies*, and does **not** assert facts about EcoYield.io beyond distinctness. Do not benchmark against EcoYield.io as if it were a competitor in our category.

---

## 3. Proposed dashboard layout

A single-page dashboard, ordered by strategic priority (authority/entity first, vanity last).

```
┌───────────────────────────────────────────────────────────────┐
│ HEADER: EcoYield.ai Growth Dashboard   [date range] [live/target]│
├───────────────────────────────────────────────────────────────┤
│ ROW 0 — NORTH STAR (hero band)                                 │
│  • Entity distinctness status   • AI conflation rate (→0%)     │
│  • Correct AI-answer share      • Qualified pilot inquiries    │
├──────────────────────────────┬────────────────────────────────┤
│ ROW 1 — ENTITY & AI SEARCH   │ ROW 2 — AUTHORITY              │
│  • KG progress / panel status│  • Referring domains (quality) │
│  • AI visibility by engine   │  • Net-new backlinks           │
│  • Entity-consistency %      │  • DR/DA trend                 │
│  • Conflation-rate trend     │  • Branded search trend        │
├──────────────────────────────┴────────────────────────────────┤
│ ROW 3 — SEARCH PERFORMANCE (GSC/GA4)                           │
│  • Impressions ▸ Clicks ▸ CTR ▸ Avg position (trendlines)     │
│  • Priority keyword ranking table                              │
│  • Organic traffic (qualified segment)                         │
├──────────────────────────────┬────────────────────────────────┤
│ ROW 4 — CONTENT PERFORMANCE  │ ROW 5 — TECHNICAL HEALTH       │
│  • Top pages (clicks/pos/cvr)│  • CWV: LCP / INP / CLS gauges │
│  • Pillar-page scorecard     │  • Tech-SEO score + error count│
├──────────────────────────────┴────────────────────────────────┤
│ ROW 6 — COMPETITIVE (quarterly)                                │
│  • Share of voice ▸ keyword gap ▸ authority vs comparables    │
└───────────────────────────────────────────────────────────────┘
```

**Widget conventions:**
- Each tile shows **current vs target** and a **trend sparkline**; color by status (on-track / watch / off-track).
- Tiles reading manual-audit data are badged **"manual"** and stamped with the audit date.
- A visible **"TARGET / PLACEHOLDER"** banner until real tracking data backfills each widget.

---

## 4. Data sources summary

| Tool | Provides | Integration status |
|---|---|---|
| **Google Analytics 4** | Traffic, channels, engagement, conversions/key events | **Already wired** — `components/GoogleAnalytics.tsx`, `lib/gtag.ts`, loaded in `app/layout.tsx` |
| **Google Search Console** | Impressions, clicks, CTR, position, coverage, CWV report | To verify/connect property; link to GA4 |
| **Ahrefs or Semrush** | Backlinks, referring domains, DR/DA, rankings, site audit, competitive SoV | To procure (choose one) |
| **CrUX / PageSpeed Insights** | Field Core Web Vitals (LCP/INP/CLS) | Public; automate PSI API pulls |
| **Manual AI-audit log** | AI visibility, conflation rate (§2.4) | Spreadsheet/Airtable per ai-search-optimization.md §6 |
| **CRM** | Pilot inquiry attribution | Connect key-event → CRM |

---

## 5. Implementation notes

**Already in place**
- GA4 is instrumented via the `GoogleAnalytics` component (`components/GoogleAnalytics.tsx`), the `gtag` helper (`lib/gtag.ts`), and inclusion in `app/layout.tsx`. Client-side pageview/event plumbing exists.

**To add (in priority order)**
1. **Define GA4 key events** for growth: `pilot_inquiry`/`demo_request`, `contact_submit`, outbound clicks to LinkedIn/X, doc/resource downloads. Mark the primary one as a **conversion**.
2. **Connect & verify Google Search Console**, then **link GSC ↔ GA4** so Search queries appear in GA4 and the CWV/coverage reports are available.
3. **Automate CWV pulls** via the PSI/CrUX API for LCP/INP/CLS at the 75th percentile (field data, not lab only).
4. **Stand up the AI-audit log** (Airtable/Sheet) using the prompt set and schema in ai-search-optimization.md §6; feed the conflation-rate and correct-answer widgets.
5. **Procure Ahrefs or Semrush** (one) for backlinks, rankings, site audit, and share-of-voice; schedule the monthly site audit.
6. **Assemble the dashboard** — Looker Studio is the natural fit (native GA4 + GSC connectors; manual metrics via a Sheet/Airtable source). Alternative: GA4 exploration + a lightweight internal page.
7. **Backfill targets** — after ~30–60 days of live data, replace every *TBD/placeholder* target with a calibrated threshold; only then treat the dashboard as reporting reality.

**Cadence roll-up**
- **Weekly:** GSC acquisition (impressions/clicks/CTR/position), rankings, organic traffic.
- **Monthly:** authority, CWV, technical-SEO, entity/AI-search audits, content performance, conversions.
- **Quarterly:** competitive comparison + strategy review against the north star.

---

*This is a spec. All targets and thresholds are placeholders to be populated once tracking is fully live; no widget here reflects measured performance yet.*
