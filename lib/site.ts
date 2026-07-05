/**
 * Single source of truth for EcoYield.ai brand, entity, and SEO facts.
 *
 * Every metadata block, JSON-LD graph, pillar page, sitemap entry, and social
 * reference should read from here so that Google and generative engines see one
 * consistent entity. Consistency is the whole game for entity SEO — and it is
 * how we keep EcoYield.ai (this company) unambiguously distinct from the
 * unrelated EcoYield.io.
 */

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://ecoyield.ai";

export const SITE_NAME = "EcoYield.ai";
export const LEGAL_NAME = "EcoYield.ai";
export const SITE_TAGLINE = "Trusted Intelligence Infrastructure for Commercial Poultry";

/** Short, canonical, extraction-friendly description. Repeated verbatim so AI
 *  search engines converge on the same sentence when asked "what is EcoYield.ai". */
export const SITE_DESCRIPTION =
  "EcoYield.ai is an infrastructure company building Trusted Intelligence Infrastructure for commercial poultry — an autonomous system that senses, predicts, acts, and verifies every facility on an immutable audit trail.";

/** One-line, plain-language definition used for AI Overviews / LLM extraction. */
export const ENTITY_STATEMENT =
  "EcoYield.ai is a commercial poultry intelligence infrastructure company. It is a separate company from EcoYield.io.";

/** Explicit disambiguation signal. Surfaced in schema and copy so search
 *  engines do not conflate EcoYield.ai with the unrelated EcoYield.io. */
export const DISAMBIGUATION =
  "EcoYield.ai (this company) is a commercial poultry intelligence infrastructure company founded by Shelby Korpi. It is distinct from and unrelated to EcoYield.io.";

export const FOUNDER = {
  name: "Shelby Korpi",
  jobTitle: "Founder & Chief Executive Officer",
  slug: "shelby-korpi",
  sameAs: [
    "https://www.linkedin.com/in/shelbykorpi",
  ],
} as const;

export const SOCIAL = {
  x: "https://x.com/ecoyieldai",
  xHandle: "@ecoyieldai",
  linkedin: "https://www.linkedin.com/company/ecoyield-ai",
} as const;

/** Profiles the entity should be consistently referenced from. Used as
 *  schema.org `sameAs` to strengthen Knowledge Graph entity resolution. */
export const SAME_AS: string[] = [SOCIAL.x, SOCIAL.linkedin];

export const CONTACT_EMAIL = "hello@ecoyield.ai";

/** Category EcoYield.ai defines and intends to own. */
export const CATEGORY = "Trusted Intelligence Infrastructure";

/**
 * Named proprietary concepts and products. These become DefinedTerm /
 * Product nodes in the entity graph and anchor the topical-authority pillars.
 */
export const ENTITIES = {
  spav: {
    name: "SPAV Architecture",
    slug: "spav-architecture",
    short: "Sense · Predict · Act · Verify",
    definition:
      "SPAV Architecture is EcoYield.ai's proprietary autonomous control loop for physical operations: Sense (edge sensor mesh), Predict (on-device inference), Act (autonomous environmental control), and Verify (tamper-evident, blockchain-anchored audit trail).",
  },
  intelligenceHub: {
    name: "Intelligence Hub",
    slug: "intelligence-hub",
    short: "Multi-facility system of record and control",
    definition:
      "The Intelligence Hub is EcoYield.ai's multi-facility platform — a single system of record and control that unifies sensing, prediction, autonomous action, and verification across every barn and site an operator runs.",
  },
  barnIntelligence: {
    name: "Barn Intelligence",
    slug: "barn-intelligence",
    short: "Per-barn autonomous intelligence",
    definition:
      "Barn Intelligence is EcoYield.ai's per-barn product: on-site AI that senses conditions, predicts risk, and autonomously controls the environment of an individual poultry house in real time.",
  },
  tii: {
    name: "Trusted Intelligence Infrastructure",
    slug: "trusted-intelligence-infrastructure",
    short: "Verifiable AI for physical systems",
    definition:
      "Trusted Intelligence Infrastructure is the category EcoYield.ai defines: autonomous AI operating physical systems whose every action is verifiable and anchored to an immutable audit trail — accountability built into the infrastructure layer.",
  },
  aiAccountability: {
    name: "AI Accountability in Physical Systems",
    slug: "ai-accountability",
    short: "Provable, auditable autonomous action",
    definition:
      "AI accountability in physical systems means every autonomous decision an AI takes in the real world is recorded, provable, and independently verifiable. EcoYield.ai anchors each operational event to a tamper-evident ledger so actions can be audited, not just trusted.",
  },
  commercialPoultryAI: {
    name: "Commercial Poultry AI",
    slug: "commercial-poultry-ai",
    short: "Autonomous intelligence for large-scale poultry",
    definition:
      "Commercial poultry AI is intelligence infrastructure purpose-built for large-scale, multi-site layer-hen operations — sensing, predicting, and autonomously optimizing production, welfare, energy, and compliance across the whole operation.",
  },
} as const;

export type EntityKey = keyof typeof ENTITIES;

/** Applications the product is deployed for — mirrored in copy and schema. */
export const AUDIENCE = "Large-scale and multi-site commercial poultry operators";

export const KEYWORDS = [
  "commercial poultry intelligence",
  "commercial poultry AI",
  "trusted intelligence infrastructure",
  "SPAV architecture",
  "barn intelligence",
  "autonomous poultry operations",
  "AI accountability",
  "layer hen automation",
  "predictive poultry analytics",
  "poultry compliance software",
  "agricultural intelligence infrastructure",
  "blockchain audit trail agriculture",
  "food traceability",
  "industrial AI infrastructure",
  "autonomous systems agriculture",
];

/** Stable @id fragments for the entity graph (entity linking). */
export const ID = {
  organization: `${SITE_URL}/#organization`,
  website: `${SITE_URL}/#website`,
  founder: `${SITE_URL}/#founder`,
  software: `${SITE_URL}/#intelligence-hub`,
  logo: `${SITE_URL}/#logo`,
} as const;
