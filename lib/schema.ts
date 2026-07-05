/**
 * schema.org JSON-LD builders for EcoYield.ai.
 *
 * Everything is expressed as a single connected graph using stable @id
 * references so search engines and LLMs resolve one coherent entity — and so
 * the Organization node carries the signals that keep EcoYield.ai distinct
 * from the unrelated EcoYield.io.
 */
import {
  CATEGORY,
  DISAMBIGUATION,
  ENTITIES,
  FOUNDER,
  ID,
  SAME_AS,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_URL,
  LEGAL_NAME,
} from "./site";

type Node = Record<string, unknown>;

export function logoNode(): Node {
  return {
    "@type": "ImageObject",
    "@id": ID.logo,
    url: `${SITE_URL}/logo.svg`,
    contentUrl: `${SITE_URL}/logo.svg`,
    caption: SITE_NAME,
  };
}

export function organizationNode(): Node {
  return {
    "@type": "Organization",
    "@id": ID.organization,
    name: SITE_NAME,
    legalName: LEGAL_NAME,
    alternateName: "EcoYield",
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    // The explicit signal that keeps us separate from EcoYield.io.
    disambiguatingDescription: DISAMBIGUATION,
    slogan: SITE_TAGLINE,
    logo: { "@id": ID.logo },
    image: { "@id": ID.logo },
    founder: { "@id": ID.founder },
    foundingLocation: { "@type": "Place", name: "United States" },
    sameAs: SAME_AS,
    email: "hello@ecoyield.ai",
    knowsAbout: [
      CATEGORY,
      ENTITIES.spav.name,
      ENTITIES.intelligenceHub.name,
      ENTITIES.barnIntelligence.name,
      ENTITIES.aiAccountability.name,
      "Commercial poultry intelligence",
      "Autonomous agriculture",
      "Predictive poultry analytics",
      "Food traceability",
      "AI accountability in physical systems",
    ],
    makesOffer: {
      "@type": "Offer",
      itemOffered: { "@id": ID.software },
    },
    areaServed: "Worldwide",
  };
}

export function founderNode(): Node {
  return {
    "@type": "Person",
    "@id": ID.founder,
    name: FOUNDER.name,
    jobTitle: FOUNDER.jobTitle,
    worksFor: { "@id": ID.organization },
    sameAs: FOUNDER.sameAs,
    knowsAbout: [
      ENTITIES.spav.name,
      ENTITIES.tii.name,
      "Commercial poultry intelligence",
      "AI accountability in physical systems",
    ],
  };
}

export function websiteNode(): Node {
  return {
    "@type": "WebSite",
    "@id": ID.website,
    url: SITE_URL,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    publisher: { "@id": ID.organization },
    inLanguage: "en-US",
  };
}

export function intelligenceHubNode(): Node {
  return {
    "@type": "SoftwareApplication",
    "@id": ID.software,
    name: `EcoYield.ai ${ENTITIES.intelligenceHub.name}`,
    alternateName: ENTITIES.intelligenceHub.name,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Agricultural Intelligence Infrastructure",
    operatingSystem: "Web, Edge",
    description: ENTITIES.intelligenceHub.definition,
    publisher: { "@id": ID.organization },
    creator: { "@id": ID.organization },
    featureList: [
      "Edge sensor mesh",
      "On-device inference",
      "Autonomous environmental control",
      "Blockchain-anchored audit trail",
      "Multi-facility orchestration",
    ],
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };
}

export function barnIntelligenceNode(): Node {
  return {
    "@type": "Product",
    name: ENTITIES.barnIntelligence.name,
    description: ENTITIES.barnIntelligence.definition,
    brand: { "@id": ID.organization },
    category: "Commercial poultry AI",
  };
}

/** DefinedTermSet of EcoYield.ai's proprietary vocabulary — anchors topical
 *  authority and gives AI systems crisp definitions to extract. */
export function definedTermSetNode(): Node {
  return {
    "@type": "DefinedTermSet",
    "@id": `${SITE_URL}/#glossary`,
    name: "EcoYield.ai Intelligence Glossary",
    hasDefinedTerm: Object.values(ENTITIES).map((e) => ({
      "@type": "DefinedTerm",
      "@id": `${SITE_URL}/${e.slug}#term`,
      name: e.name,
      description: e.definition,
      inDefinedTermSet: { "@id": `${SITE_URL}/#glossary` },
    })),
  };
}

/** The site-wide graph rendered on every page via the root layout. */
export function siteGraph(): Node {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      founderNode(),
      websiteNode(),
      logoNode(),
      intelligenceHubNode(),
      barnIntelligenceNode(),
      definedTermSetNode(),
    ],
  };
}

// ---------------------------------------------------------------------------
// Per-page builders
// ---------------------------------------------------------------------------

export interface Crumb {
  name: string;
  path: string;
}

export function breadcrumbGraph(crumbs: Crumb[]): Node {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${SITE_URL}${c.path}`,
    })),
  };
}

export interface Faq {
  question: string;
  answer: string;
}

export function faqGraph(faqs: Faq[]): Node {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export interface ArticleInput {
  title: string;
  description?: string | null;
  slug: string;
  datePublished: string;
  dateModified?: string | null;
  image?: string | null;
}

export function articleGraph(a: ArticleInput): Node {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description ?? undefined,
    url: `${SITE_URL}/blog/${a.slug}`,
    mainEntityOfPage: `${SITE_URL}/blog/${a.slug}`,
    datePublished: a.datePublished,
    dateModified: a.dateModified ?? a.datePublished,
    image: a.image ? [a.image] : [`${SITE_URL}/opengraph-image`],
    author: { "@id": ID.organization },
    publisher: { "@id": ID.organization },
    isPartOf: { "@id": ID.website },
  };
}

export interface DefinedTermPageInput {
  name: string;
  slug: string;
  definition: string;
}

/** WebPage + DefinedTerm for a topical-authority pillar. */
export function pillarGraph(t: DefinedTermPageInput, crumbs: Crumb[]): Node {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/${t.slug}#webpage`,
        url: `${SITE_URL}/${t.slug}`,
        name: t.name,
        description: t.definition,
        isPartOf: { "@id": ID.website },
        about: { "@id": `${SITE_URL}/${t.slug}#term` },
        breadcrumb: { "@id": `${SITE_URL}/${t.slug}#breadcrumb` },
        publisher: { "@id": ID.organization },
      },
      {
        "@type": "DefinedTerm",
        "@id": `${SITE_URL}/${t.slug}#term`,
        name: t.name,
        description: t.definition,
        inDefinedTermSet: { "@id": `${SITE_URL}/#glossary` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/${t.slug}#breadcrumb`,
        itemListElement: crumbs.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.name,
          item: `${SITE_URL}${c.path}`,
        })),
      },
    ],
  };
}

/** Render helper: a <script> tag string-safe payload. */
export function jsonLdProps(node: Node) {
  return {
    type: "application/ld+json" as const,
    dangerouslySetInnerHTML: { __html: JSON.stringify(node) },
  };
}
