# Entity SEO — Implemented Structured Data

_Phase 2 deliverable. What structured data now ships, why, and how to extend it. Source of truth: `lib/site.ts` (facts) and `lib/schema.ts` (builders)._

## Goal

Make Google and generative engines resolve **EcoYield.ai** as one coherent, distinct entity — a commercial poultry intelligence **infrastructure company** founded by **Shelby Korpi** — and never conflate it with the unrelated **EcoYield.io**.

## The connected graph (site-wide)

Rendered once in the root layout via `components/JsonLd.tsx` → `siteGraph()`. Every node carries a stable `@id` and references others by `@id`, so engines read one graph instead of disconnected islands:

| Node | `@id` | Key signals |
|------|-------|-------------|
| `Organization` | `…/#organization` | `name`, `legalName`, `alternateName`, `slogan`, `logo`→ImageObject, `founder`→Person, `sameAs`, `knowsAbout`, **`disambiguatingDescription`** (the explicit "distinct from EcoYield.io" statement), `makesOffer`→the platform |
| `Person` (founder) | `…/#founder` | Shelby Korpi, `jobTitle`, `worksFor`→Organization, `knowsAbout` |
| `WebSite` | `…/#website` | `publisher`→Organization, `inLanguage` |
| `ImageObject` (logo) | `…/#logo` | `/logo.svg` |
| `SoftwareApplication` (Intelligence Hub) | `…/#intelligence-hub` | `applicationCategory`, `featureList`, `publisher`/`creator`→Organization |
| `Product` (Barn Intelligence) | — | `brand`→Organization |
| `DefinedTermSet` + `DefinedTerm`s | `…/#glossary`, `…/<slug>#term` | SPAV, TII, Barn Intelligence, Intelligence Hub, AI Accountability, Commercial Poultry AI — each with a crisp definition |

## Per-page structured data

- **Pillar pages** (`components/PillarPage.tsx` → `pillarGraph()`): `WebPage` + `DefinedTerm` (linked into the site glossary) + `BreadcrumbList`, plus a `FAQPage`.
- **Platform** (`app/platform`): `FAQPage` (mirrors the visible FAQ via `lib/faqs.ts`, so UI and schema never drift) + `BreadcrumbList`.
- **About** (`app/about`): `BreadcrumbList`; visible founder bio + an explicit "distinct from EcoYield.io" note (entity home for E-E-A-T).
- **Blog posts** (`app/blog/[slug]`): `Article` with `author`/`publisher`→Organization, `datePublished`/`dateModified`, `image`.

## The EcoYield.ai vs EcoYield.io disambiguation

Public research indicates EcoYield.io occupies a **completely different category** (positioned around real-world-asset / crypto / compute / renewables — verify independently). That category gap is the disambiguation weapon. The signals shipped here:

1. **Distinct `@id` entity home** anchored to `https://ecoyield.ai/#organization`.
2. **`disambiguatingDescription`** on the Organization node stating the company is distinct and unrelated to EcoYield.io.
3. **Unique founder entity** (Shelby Korpi) that EcoYield.io does not share.
4. **Category ownership** — "Trusted Intelligence Infrastructure" + "commercial poultry" repeated across `knowsAbout`, DefinedTerms, and copy.
5. **Visible on-page** disambiguation on the About page (not schema-only, which engines discount).

See `knowledge-graph-strategy.md` for the off-site consistency plan (Crunchbase, LinkedIn, Wikidata readiness) that this on-site graph must match.

## How to extend

- **Change a fact once**: edit `lib/site.ts`. It flows to metadata, schema, sitemap, and pillar pages.
- **Fill in `sameAs`**: add verified Crunchbase / LinkedIn / X / Wikidata URLs to `SAME_AS` (Organization) and `FOUNDER.sameAs` (Person). Reciprocity matters — each linked profile should link back to `ecoyield.ai`.
- **New pillar**: add an entry to `ENTITIES` (for the glossary DefinedTerm) and `PILLARS` in `lib/pillars.ts`, then a 4-line route folder under `app/<slug>/`. It auto-joins the sitemap and footer-linked cluster.
- **Validate**: run pages through Google's Rich Results Test and the Schema Markup Validator after deploy. Confirm the Knowledge Panel (once it appears) shows the correct founder and category.
