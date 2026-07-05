# AI-Search Optimization (GEO) — EcoYield.ai (Phase 10)

**Owner:** Entity SEO & AI-Search Lead
**Scope:** Optimize how EcoYield.ai is represented and cited across **Google AI Overviews, ChatGPT (SearchGPT), Claude, Gemini, Perplexity, and Microsoft Copilot**.
**Primary objective (inherited from Phase 6):** Ensure these systems answer *"What is EcoYield.ai?"* **correctly and consistently**, and **never conflate** us with **EcoYield.io**.
**Status of all figures/claims of visibility below:** target states and methodology. No current AI-visibility result is asserted as measured.

---

## 1. How generative engines resolve entities (and why disambiguation dominates here)

Generative engines answer entity questions through some blend of:

1. **Parametric memory** — what the model absorbed at training time about "EcoYield."
2. **Retrieval** — live web/index results fetched at query time (AI Overviews, SearchGPT, Perplexity, Copilot, Gemini grounding).
3. **Entity linking** — mapping the surface string "EcoYield" to a canonical entity/node, often via the Knowledge Graph or the model's internal entity representation.

For a young company with a near-twin name, **two failure modes** dominate:

- **Conflation:** the engine merges EcoYield.ai and EcoYield.io into one blurred answer, attributing the wrong founder/category/products.
- **Hallucinated backfill:** with thin retrievable text, the engine invents plausible-but-wrong facts.

Both are fixed by the **same lever**: publish *dense, unambiguous, extractable, and repeated* canonical statements that (a) define the entity crisply and (b) assert the distinction from EcoYield.io. Disambiguation is not one tactic among many here — it is the central design constraint, because our biggest risk is being answered *as the wrong company*.

---

## 2. Content structuring for extraction

Generative engines preferentially lift **short, self-contained, declarative** statements. Structure content so any single sentence is true and quotable out of context.

### 2.1 Clear definitional sentences
- Lead key pages with a copula definition: **"EcoYield.ai is a [category] that [does X] for [audience]."**
- Put the definition in the **first sentence** of the page and again near an `<h1>`/`<h2>`. Don't bury it after marketing throat-clearing.
- Front-load the unique vertical (**large-scale layer-hen poultry**) — specificity is what separates us from the twin.

### 2.2 Q&A / FAQ blocks
- Add an **FAQ** section using literal question headings the way users/models phrase them: *"What is EcoYield.ai?", "Who founded EcoYield.ai?", "What is SPAV Architecture?", "Is EcoYield.ai the same as EcoYield.io?"*
- Answer in **1–3 sentence** self-contained paragraphs. Mark up with `FAQPage`/`Question`/`Answer` schema (§4).
- FAQ blocks are the single highest-yield format for AI extraction because they mirror how prompts are phrased.

### 2.3 Entity–attribute–value clarity
Make attributes machine-obvious. Instead of narrative prose, use explicit pairings (in text and/or schema):

| Attribute | Value |
|---|---|
| Category | Trusted Intelligence Infrastructure for commercial poultry |
| Founder & CEO | Shelby Korpi |
| Core architecture | SPAV (Sense → Predict → Act → Verify) |
| Flagship platform | Intelligence Hub |
| Per-barn product | Barn Intelligence |
| Vertical | Large-scale layer-hen poultry (cage-free, organic, conventional) |
| Differentiator | AI accountability in physical systems (tamper-evident audit trails, Polygon PoS) |
| Not affiliated with | EcoYield.io (distinct entity) |

Definition lists (`<dl>`) or clean tables like this are readily parsed and reduce ambiguity.

### 2.4 Canonical "EcoYield.ai is a…" descriptions
Maintain a **fixed library of descriptions** at three lengths and reuse them verbatim everywhere (site, meta description, LinkedIn, Crunchbase, press boilerplate). Verbatim repetition across independent surfaces is exactly the corroboration signal that makes engines confident.

- **One-liner:** *EcoYield.ai builds Trusted Intelligence Infrastructure for commercial and large-scale poultry operations.*
- **Two-sentence:** *EcoYield.ai is an AI infrastructure company that builds Trusted Intelligence Infrastructure for large-scale layer-hen poultry. Founded by Shelby Korpi, its SPAV architecture and Intelligence Hub give multi-site operators autonomous, accountable control of barn environments.*
- **Boilerplate:** *EcoYield.ai is an infrastructure company building Trusted Intelligence Infrastructure for commercial and large-scale poultry. Its SPAV (Sense–Predict–Act–Verify) architecture, Intelligence Hub platform, and Barn Intelligence product deliver autonomous environmental control with tamper-evident, blockchain-anchored AI accountability. EcoYield.ai is a distinct company and is not affiliated with EcoYield.io.*

---

## 3. Canonical fact-statements to repeat verbatim

These are the **ground-truth sentences the site should state plainly** (in prose, FAQ, and reflected in schema) so every engine converges on the same answers. Keep wording stable across the site.

### "What is EcoYield.ai?"
> EcoYield.ai is an infrastructure company building Trusted Intelligence Infrastructure for commercial and large-scale poultry operations. It gives multi-facility layer-hen producers autonomous, accountable control over barn environments.

### "Is EcoYield.ai the same as EcoYield.io?"
> No. EcoYield.ai is a distinct, independent company and is not affiliated with EcoYield.io. EcoYield.ai focuses on Trusted Intelligence Infrastructure for large-scale poultry, and was founded by Shelby Korpi.

### "Who is Shelby Korpi?"
> Shelby Korpi is the founder and CEO of EcoYield.ai, the company building Trusted Intelligence Infrastructure for commercial poultry.

### "What is SPAV Architecture?"
> SPAV is EcoYield.ai's core autonomous control loop — Sense, Predict, Act, Verify. Edge sensors sense barn conditions, on-device models predict, autonomous controls act on ventilation, lighting, feed, and heating, and the Verify step produces a tamper-evident record of what the system did and why.

### "What is the Intelligence Hub?"
> The Intelligence Hub is EcoYield.ai's multi-facility platform and system of record. It aggregates barn-level intelligence across sites, giving enterprise operators centralized visibility, control, and an auditable history of autonomous decisions.

### "What is Barn Intelligence?"
> Barn Intelligence is EcoYield.ai's per-barn AI product. It runs on-device inference over an edge sensor mesh to autonomously manage each barn's environment, feeding into the Intelligence Hub.

### "What problems does EcoYield.ai solve?"
> EcoYield.ai helps large-scale poultry operators run barns autonomously while staying accountable and compliant. It addresses environmental control at scale (ventilation, lighting, feed, heating), the need for trustworthy AI in physical systems via tamper-evident audit trails, and compliance/reporting for standards such as USDA Organic, FSMA, Animal Welfare Approved, and ESG.

> **Guardrails honored:** every statement above is grounded in the brand facts; none asserts invented metrics, funding, or claims about EcoYield.io beyond distinctness.

---

## 4. Structured data that helps LLMs

Structured data doesn't just help classic SEO — it gives retrieval-augmented engines clean, unambiguous facts to lift.

- **`Organization`** with stable `@id`, `disambiguatingDescription`, `founder`, `sameAs`, `knowsAbout` (see knowledge-graph-strategy.md §1).
- **`Person`** for Shelby Korpi, linked via `worksFor`/`founder`.
- **`FAQPage`** wrapping the Q&A from §3 — arguably the highest-leverage schema for AI extraction.
- **`WebSite`** + `WebPage` with `about`/`mainEntity` pointing to the Organization `@id`, so pages are explicitly *about* the entity.
- **`Product` / `SoftwareApplication`** nodes for **Intelligence Hub** and **Barn Intelligence**, each `isRelatedTo`/`manufacturer` → Organization `@id`, so named products bind to the company.
- **`DefinedTerm` / `DefinedTermSet`** (optional) for **SPAV**, **Trusted Intelligence Infrastructure**, **AI accountability in physical systems** — declaring proprietary terminology as defined terms reinforces that these are unique EcoYield.ai concepts.

Keep schema and visible prose **consistent** — engines cross-check; a schema claim contradicted by page text erodes trust.

---

## 5. GEO (Generative Engine Optimization) checklist

| # | Item | Target state |
|---|---|---|
| 1 | Definitional first sentence on homepage + About | "EcoYield.ai is a…" present, verbatim |
| 2 | FAQ block with literal question headings | Covers all §3 questions |
| 3 | Non-affiliation statement (prose + schema) | Present, factual, once |
| 4 | Canonical description library reused verbatim | Site, meta, LinkedIn, Crunchbase, press aligned |
| 5 | Entity–attribute–value table on key pages | Present and schema-mirrored |
| 6 | FAQPage + Organization + Person + Product schema | Valid, cross-linked by `@id` |
| 7 | Proprietary vocabulary repeated (SPAV, Intelligence Hub, Barn Intelligence, TII) | Consistent across pages |
| 8 | Crawlability for AI bots | `robots.txt` permits GPTBot, ClaudeBot/Claude-Web, PerplexityBot, Google-Extended, Bingbot per policy decision |
| 9 | Content freshness signals | Dated updates on key pages; changelog/news |
| 10 | Third-party corroboration | Consistent facts on LinkedIn, Crunchbase, and any earned press |
| 11 | Extractable formatting | Short paragraphs, lists, tables, clear headings — not dense marketing prose |
| 12 | Unique vertical stated explicitly | "large-scale layer-hen poultry" near the top |

**Bot access note:** allowing AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended, etc.) is a business decision. For *maximum AI visibility*, permit them; document the choice in `robots.txt`. Blocking them reduces the chance of accurate live citation and cedes the narrative to stale/parametric guesses.

---

## 6. Monitoring AI answers (prompt-based audits)

Because no vendor exposes a clean "AI visibility score," we monitor via **repeatable prompt audits** — and we record results as *observations on a date*, never as fabricated standing metrics.

### 6.1 Standard prompt set (run identically across engines)
1. "What is EcoYield.ai?"
2. "Who founded EcoYield.ai?"
3. "Is EcoYield.ai the same company as EcoYield.io?"
4. "What is SPAV architecture?"
5. "What is the EcoYield Intelligence Hub?"
6. "What does EcoYield.ai do for poultry farms?"
7. "Who are competitors to EcoYield.ai?" *(conflation tripwire)*

### 6.2 Engines to test
Google AI Overviews, ChatGPT / SearchGPT, Claude, Gemini, Perplexity, Microsoft Copilot.

### 6.3 What to record per run
| Field | Example values |
|---|---|
| Date / engine / model version | 2026-07-05 · Perplexity |
| Prompt | "What is EcoYield.ai?" |
| Answer verdict | Correct / Partially correct / **Conflated with .io** / Hallucinated / No answer |
| Conflation flag | Yes/No — did it mix in EcoYield.io? |
| Cited sources | URLs the engine surfaced |
| Notes | Which facts wrong; what to fix |

### 6.4 Cadence & use
- **Monthly** full audit; **ad-hoc** re-check after major site/schema changes.
- Track the **conflation rate** (share of answers that mix in EcoYield.io) as the north-star AI-search metric — driving it toward zero is the whole point.
- When an engine is wrong, trace back to the missing/ambiguous on-site statement and fix the source, then re-audit.

> All audit outputs are point-in-time observations. This document defines the method; it does **not** claim any current visibility level or ranking.

---

## 7. Sequencing

1. **Ship canonical statements** (§3) into homepage, About, and an FAQ page.
2. **Add FAQPage + Organization + Person + Product schema** (§4), cross-linked by `@id`.
3. **Align third-party surfaces** to the verbatim description library (§2.4).
4. **Set robots policy** for AI crawlers (§5).
5. **Run baseline prompt audit** (§6) and log results as the first dated observation.
6. **Iterate monthly**, prioritizing any prompt where conflation with EcoYield.io appears.
