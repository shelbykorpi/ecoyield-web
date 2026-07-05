# Knowledge Graph Strategy — EcoYield.ai (Phase 6)

**Owner:** Entity SEO & AI-Search Lead
**Objective (P0):** Get Google (and the broader entity web) to recognize **EcoYield.ai** as a **distinct, canonical company entity** — and to *prevent conflation* with the unrelated **EcoYield.io**.
**Status of all figures below:** target states, readiness assessments, and estimates. Nothing here asserts a currently measured Knowledge Panel status or ranking.

---

## 0. Why this phase exists

EcoYield.ai is an early-stage infrastructure company. In the entity graph, it is a *new node* competing for recognition against a lexically near-identical existing entity (EcoYield.io). Left unmanaged, Google's Knowledge Graph and downstream AI assistants will tend to **merge** the two — attributing the wrong founder, category, funding, or product to us, or refusing to distinguish them at all.

The entire strategy reduces to two moves:

1. **Establish a strong, self-consistent entity home** so Google can mint a stable machine identifier for EcoYield.ai.
2. **Emit unambiguous disambiguation signals** at every corroborating surface so that identifier never collapses into EcoYield.io's.

---

## 1. Entity home & canonical `@id` strategy

The **entity home** is the single authoritative URL Google should treat as the definitive source of truth about the EcoYield.ai organization. For us that is the homepage: **https://ecoyield.ai/**.

### Canonical URL rules
- Pick **one** canonical host and enforce it site-wide: `https://ecoyield.ai/` (HTTPS, non-`www` — or `www`, but choose one and 301 the other permanently).
- Every page emits a self-referential `<link rel="canonical">`.
- The homepage is the canonical entity home; the `/about` (or `/company`) page is the canonical **founder/leadership** surface.

### Organization `@id` strategy
Use a **stable, fragment-based `@id`** that never changes, and reference it from every other schema block so all structured data resolves to the *same* node.

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://ecoyield.ai/#organization",
  "name": "EcoYield.ai",
  "alternateName": "EcoYield AI",
  "url": "https://ecoyield.ai/",
  "logo": "https://ecoyield.ai/logo.png",
  "description": "EcoYield.ai builds Trusted Intelligence Infrastructure for commercial and large-scale poultry operations.",
  "disambiguatingDescription": "EcoYield.ai is an AI infrastructure company for large-scale layer-hen poultry. It is a distinct entity and is not affiliated with EcoYield.io.",
  "foundingDate": "2024",
  "founder": { "@id": "https://ecoyield.ai/#shelby-korpi" },
  "sameAs": [
    "https://x.com/ecoyieldai",
    "https://www.linkedin.com/company/ecoyield-ai"
  ],
  "knowsAbout": [
    "AI accountability in physical systems",
    "Autonomous environmental controls for poultry",
    "Edge sensor mesh",
    "On-device inference",
    "Poultry welfare compliance"
  ]
}
```

Key rules:
- `@id` = `https://ecoyield.ai/#organization` **forever**. Do not regenerate it per deploy or per page.
- Every other block (`WebSite`, `WebPage`, `Product`, `SoftwareApplication`, `Person`) references the org by `@id`, never by re-declaring a fresh inline Organization.
- Add a `WebSite` node with `@id` `https://ecoyield.ai/#website` and `publisher: { "@id": "https://ecoyield.ai/#organization" }`.

---

## 2. `sameAs` consistency across profiles

`sameAs` is the primary machine signal that "this profile = this entity." Google corroborates the entity by triangulating identical name + URL + description across the properties you claim.

### Canonical `sameAs` set (must be byte-consistent everywhere)
| Profile | URL | Notes |
|---|---|---|
| X / Twitter | https://x.com/ecoyieldai | Bio must say "for commercial poultry" + link to ecoyield.ai |
| LinkedIn (company) | https://www.linkedin.com/company/ecoyield-ai | Website field = https://ecoyield.ai |
| Crunchbase | *(to be claimed)* | See §6 |
| GitHub org *(if public)* | *(to be claimed)* | Optional but strong for infra companies |
| Wikidata | *(readiness only — see §5)* | Do **not** self-create prematurely |

### Consistency rules
- The **same logo** (same file, same crop) on every profile — visual consistency reinforces the entity match.
- The **same one-line description** everywhere (see canonical descriptions in the AI-search doc).
- Every profile links **out** to `https://ecoyield.ai`, and the site's structured data links **back** via `sameAs`. Bidirectionality is what makes the claim trustworthy.
- Never list a profile in `sameAs` that you do not actually control — a broken/wrong link weakens the whole set.

---

## 3. Founder as a linked `Person` entity (Shelby Korpi)

Shelby Korpi should become her own recognized entity, **linked to** the org via `founder`/`worksFor`. This both strengthens the org node and provides a *unique disambiguation signal* (EcoYield.io has a different founder).

```json
{
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://ecoyield.ai/#shelby-korpi",
  "name": "Shelby Korpi",
  "jobTitle": "Founder & CEO",
  "worksFor": { "@id": "https://ecoyield.ai/#organization" },
  "url": "https://ecoyield.ai/about",
  "sameAs": [
    "https://www.linkedin.com/in/<shelby-korpi-handle>"
  ]
}
```

Rules:
- Person `@id` is stable and referenced by the Organization's `founder`.
- The `/about` page should contain a prose bio ("Shelby Korpi is the founder and CEO of EcoYield.ai…") so the structured claim is corroborated by on-page text.
- Shelby's personal LinkedIn `Experience` entry must point to the **EcoYield.ai** company page (not a stray text field) so LinkedIn's own graph links Person→Organization correctly.
- Keep the founder attribution *identical* across site, LinkedIn, and Crunchbase. A mismatched founder is one of the fastest ways Google mis-merges two entities.

---

## 4. Disambiguation playbook — EcoYield.ai vs EcoYield.io

> **Guardrail:** Never assert facts about EcoYield.io beyond "it is a separate, distinct, unaffiliated entity." Do not describe its products, funding, or people.

The goal is to make the two entities **maximally separable** on every axis Google uses to cluster entities.

| Disambiguation axis | Action |
|---|---|
| **Distinct `@id`** | Our node is `https://ecoyield.ai/#organization`, anchored to the `.ai` domain. Never reference or borrow any `.io` URL. |
| **`disambiguatingDescription`** | Ship the schema.org `disambiguatingDescription` property (shown above) that explicitly names the distinction and non-affiliation. |
| **Unique founder signal** | Shelby Korpi as linked Person — a founder name that does not overlap with the other entity. |
| **Unique product/category vocabulary** | Consistently repeat our proprietary named entities: **SPAV Architecture**, **Intelligence Hub**, **Barn Intelligence**, **AI accountability in physical systems**, **Trusted Intelligence Infrastructure**. These terms are unique to us and act as fingerprints. |
| **Unique industry vertical** | Always bind the entity to **commercial / large-scale layer-hen poultry**. Vertical specificity is a strong declustering signal. |
| **Consistent NAP** | Name = "EcoYield.ai" (with the `.ai`), Address (if any), Phone — identical wherever it appears. Prefer writing the brand as **EcoYield.ai** (not bare "EcoYield") in headings, `<title>`, and first sentence of key pages, so the domain suffix is part of the entity string. |
| **Domain as identity** | Use `ecoyield.ai` in email, social handles, and citations. Avoid contexts where the brand appears as ambiguous bare "EcoYield." |
| **On-page explicit statement** | Include a short, factual line on the About/FAQ page: *"EcoYield.ai is a distinct company and is not affiliated with EcoYield.io."* This gives AI crawlers an extractable disambiguation sentence (see AI-search doc). |

**Do / Don't:**
- ✅ Do state non-affiliation factually, once, in schema and once in prose.
- ✅ Do lean on unique proprietary vocabulary and vertical.
- ❌ Don't repeatedly name the competitor across many pages (looks manipulative, and pumps *their* entity co-occurrence).
- ❌ Don't make any factual claim about EcoYield.io's business.

---

## 5. Google Business Profile — applicability

**Assessment: likely NOT applicable / low priority.** Google Business Profile (GBP) is designed for businesses with a physical storefront or a defined local service area. EcoYield.ai is a **software / infrastructure company** selling to enterprise poultry operators — not a walk-in local business.

Guidance:
- **Do not** create a GBP listing purely as an SEO tactic if there is no genuine physical business location that customers visit. A thin or ineligible GBP can be suspended and adds little entity value for a B2B infra company.
- **If** there is a real corporate HQ address you're willing to publish, a GBP as a "software company" category *can* provide one more corroborating NAP + `sameAs` signal — but treat it as optional, not core.
- The entity-recognition weight for us lives in structured data + authoritative profiles (LinkedIn, Crunchbase) + press, **not** in local-pack signals.

---

## 6. Wikipedia / Wikidata — readiness, not action

> **Guardrail:** This section describes *readiness*. Do **not** create a self-authored Wikipedia article or a promotional Wikidata item prematurely.

### Wikidata
- Wikidata is more attainable than Wikipedia and directly feeds the Knowledge Graph. An item can exist without meeting Wikipedia's notability bar, **but** it should be created from **verifiable, independently sourced statements**, ideally by a neutral editor, and must be strictly factual (no marketing language).
- **Readiness gate:** create/seed a Wikidata item only once there are ≥2 independent, citable sources (funding announcement, reputable trade press, conference listing). Each statement needs a reference.
- If created, it should carry: `instance of` → business/enterprise; `industry` → agricultural technology / poultry; `founded by` → Shelby Korpi; `official website` → ecoyield.ai; and an explicit distinction from EcoYield.io via a description field.

### Wikipedia
- **Notability bar (WP:NCORP):** requires *significant, independent, reliable, secondary* coverage — multiple in-depth articles in reputable outlets **about** the company, not press releases, funding-round briefs, interviews, or the company's own material.
- **Current readiness: NOT met** for an early-stage, pilot-stage company (this is normal and expected).
- **Explicit warning:** Do **not** create a self-authored or contractor-authored article now. A premature, promotional, or COI-tagged article is likely to be deleted (AfD) and creates a lasting negative signal, plus poisons future attempts. Wait until independent coverage clearly clears WP:NCORP, then let an independent editor initiate via Articles for Creation.
- **Meanwhile:** build the *source base* (earn genuine press) so that notability becomes defensible later. This is the real work; the article is a lagging output.

---

## 7. Crunchbase / LinkedIn consistency checklist

| Field | Crunchbase | LinkedIn Company | Must match site? |
|---|---|---|---|
| Legal/brand name | EcoYield.ai | EcoYield.ai | ✅ Identical string |
| Website | https://ecoyield.ai | https://ecoyield.ai | ✅ |
| One-line description | Trusted Intelligence Infrastructure for commercial poultry | Same | ✅ Verbatim |
| Industry / category | AI / AgTech / Infrastructure (poultry) | Same tags | ✅ |
| Founded | 2024 | 2024 | ✅ |
| Founder | Shelby Korpi (linked person) | Shelby Korpi (linked to page) | ✅ |
| Logo | Canonical logo file | Same file | ✅ |
| HQ / location | Consistent NAP | Consistent NAP | ✅ |
| Social links | x.com/ecoyieldai, LinkedIn | x.com/ecoyieldai | ✅ |

Rules:
- Claim/verify ownership of each profile.
- No orphan/duplicate profiles — if a stray "EcoYield" page exists, claim, merge, or request removal.
- Every profile's website field points to the canonical `https://ecoyield.ai`.

---

## 8. Entity-consistency checklist (master)

| Signal | Current risk | Target state | Action |
|---|---|---|---|
| Canonical host (www vs non-www, http vs https) | Split signals dilute entity | One canonical HTTPS host, all others 301 | Enforce redirects; self-referential canonicals on every page |
| Organization `@id` | Absent/unstable → no minted node | Stable `https://ecoyield.ai/#organization` referenced everywhere | Add JSON-LD Organization to homepage; reuse `@id` across pages |
| `disambiguatingDescription` | Conflation with EcoYield.io | Explicit non-affiliation statement in schema + prose | Add property to Org schema; add one factual FAQ line |
| Founder as linked Person | Founder not attributed → weak/mis-merged | Shelby Korpi `Person` node linked via `founder`/`worksFor` | Add Person JSON-LD; align LinkedIn Experience |
| `sameAs` set | Inconsistent/partial profiles | Byte-consistent set across X, LinkedIn, Crunchbase | Audit each profile; fix links bidirectionally |
| NAP consistency | Bare "EcoYield" ambiguity | "EcoYield.ai" as canonical name string everywhere | Update titles, bios, citations |
| Unique vocabulary | Generic terms merge entities | Repeat SPAV / Intelligence Hub / Barn Intelligence / vertical | Bake proprietary terms into key pages + schema `knowsAbout` |
| Logo consistency | Different images per profile | One logo file everywhere | Replace mismatched logos |
| Crunchbase profile | Missing/unclaimed | Claimed, consistent, founder-linked | Claim + populate per §7 |
| LinkedIn company page | Present but may mismatch | Fully consistent with site + Crunchbase | Audit fields per §7 |
| Google Business Profile | Possible ineligible/thin listing | Only if real HQ; else intentionally none | Decide per §5; document decision |
| Wikidata item | Premature creation risk | Created only after ≥2 independent sources | Track source base; gate creation |
| Wikipedia article | Premature/promotional deletion risk | Not created until WP:NCORP clearly met | Build press base; defer to independent editor |
| Sitemap/robots | Crawl gaps | XML sitemap submitted, entity pages indexable | Submit in GSC; verify indexation of About page |

---

## 9. Sequenced rollout

1. **Week 1 — Structural:** canonical host + redirects, Organization + WebSite + Person JSON-LD with stable `@id`s, `disambiguatingDescription`.
2. **Week 1–2 — Profiles:** audit and align X, LinkedIn, Crunchbase to §7; fix logos and descriptions to verbatim.
3. **Week 2 — Corroboration:** About page prose bio + non-affiliation FAQ line; submit sitemap in GSC; confirm About page indexed.
4. **Ongoing — Authority:** earn independent press (feeds Wikidata/Wikipedia readiness). Re-audit the master checklist monthly.
5. **Gated — Encyclopedic:** seed Wikidata only after source threshold; defer Wikipedia to independent editor once WP:NCORP is defensible.

---

*All targets/thresholds above are planning goals, not measured live states. Populate with real data once GSC/entity monitoring is in place (see performance-dashboard.md).*
