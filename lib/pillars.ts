import { ENTITIES, type EntityKey } from "./site";

export interface PillarSection {
  heading: string;
  body: string[];
  bullets?: string[];
}

export interface PillarLink {
  label: string;
  href: string;
  blurb: string;
}

export interface Pillar {
  slug: string;
  entityKey: EntityKey;
  /** The h1. */
  title: string;
  /** Small badge above the h1. */
  eyebrow: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  /** Extraction-friendly one-liner rendered as the lead definition. */
  definition: string;
  intro: string[];
  sections: PillarSection[];
  faqs: { question: string; answer: string }[];
  related: PillarLink[];
  cta: { title: string; subtitle: string };
}

const PILOT_CTA = {
  title: "See it running in your barns",
  subtitle:
    "We deploy a 90-day pilot at one of your facilities — sensing, prediction, autonomous control, and a verifiable audit trail from day one.",
};

export const PILLARS: Record<string, Pillar> = {
  "spav-architecture": {
    slug: "spav-architecture",
    entityKey: "spav",
    title: "SPAV Architecture",
    eyebrow: "Proprietary architecture",
    metaTitle: "SPAV Architecture — Sense, Predict, Act, Verify | EcoYield.ai",
    metaDescription:
      "SPAV Architecture is EcoYield.ai's proprietary autonomous control loop for physical operations: Sense, Predict, Act, and Verify — with every action anchored to a tamper-evident audit trail.",
    keywords: [
      "SPAV architecture",
      "sense predict act verify",
      "autonomous control loop",
      "verifiable autonomous systems",
      "closed-loop AI control",
    ],
    definition: ENTITIES.spav.definition,
    intro: [
      "Most agricultural software stops at insight: it senses conditions and shows you a dashboard. SPAV Architecture closes the loop. It is the design pattern behind every EcoYield.ai deployment — a continuous cycle that senses the physical world, predicts what happens next, acts on that prediction, and then verifies that the action was correct and recorded.",
      "The four stages are not four products bolted together. They are one loop running continuously at the edge, so a barn can respond to a rising ammonia trend in seconds and prove, afterward, exactly what it did and why.",
    ],
    sections: [
      {
        heading: "Sense — a unified model of the facility",
        body: [
          "An edge sensor mesh streams climate, air quality, energy, water, production, and welfare signals into a single facility model. EcoYield.ai integrates existing hardware where it can, so operators are not forced into a rip-and-replace.",
        ],
        bullets: [
          "Temperature, humidity, CO₂, and ammonia",
          "Electricity, gas, and water consumption",
          "Egg counts, feed, and bird weights",
          "Activity, sound, and lighting as welfare proxies",
        ],
      },
      {
        heading: "Predict — on-device inference",
        body: [
          "Models run on-device so critical control decisions never depend on a round trip to the cloud. The system forecasts disease risk, mortality, equipment failure, and performance deviation before they become losses — the difference between reacting to a problem and preventing it.",
        ],
      },
      {
        heading: "Act — autonomous environmental control",
        body: [
          "This is the stage most platforms skip. SPAV acts. It integrates directly with ventilation, lighting, feed, and heating systems and adjusts them continuously. The AI does not merely recommend a setpoint change and wait for a human — it makes the change and keeps the facility inside its optimal envelope around the clock.",
        ],
      },
      {
        heading: "Verify — a tamper-evident record of every action",
        body: [
          "Every action the system takes is hashed and anchored to an immutable ledger. Verify is what turns autonomy into accountability: an operator, auditor, or certifier can prove what the system did, when, and on what evidence — without trusting a vendor's word for it. This is the foundation of Trusted Intelligence Infrastructure.",
        ],
      },
    ],
    faqs: [
      {
        question: "What does SPAV stand for?",
        answer:
          "SPAV stands for Sense, Predict, Act, Verify — the four stages of EcoYield.ai's autonomous control loop for physical operations.",
      },
      {
        question: "How is SPAV different from a dashboard or analytics tool?",
        answer:
          "Analytics tools stop at Sense and Predict — they surface data and recommendations. SPAV also Acts (autonomous control) and Verifies (a tamper-evident audit trail), closing the loop from measurement to accountable action.",
      },
      {
        question: "Does SPAV require replacing existing sensors and controls?",
        answer:
          "No. SPAV integrates with existing hardware where possible and layers autonomous control and verification on top, rather than requiring a full rip-and-replace.",
      },
    ],
    related: [
      {
        label: "Intelligence Hub",
        href: "/intelligence-hub",
        blurb: "The platform that runs SPAV across every barn and site.",
      },
      {
        label: "Barn Intelligence",
        href: "/barn-intelligence",
        blurb: "SPAV running autonomously inside a single poultry house.",
      },
      {
        label: "AI Accountability",
        href: "/ai-accountability",
        blurb: "The Verify stage, and why provable action matters.",
      },
    ],
    cta: PILOT_CTA,
  },

  "trusted-intelligence-infrastructure": {
    slug: "trusted-intelligence-infrastructure",
    entityKey: "tii",
    title: "Trusted Intelligence Infrastructure",
    eyebrow: "The category",
    metaTitle:
      "Trusted Intelligence Infrastructure — Verifiable AI for Physical Systems | EcoYield.ai",
    metaDescription:
      "Trusted Intelligence Infrastructure is the category EcoYield.ai defines: autonomous AI operating physical systems whose every action is verifiable and anchored to an immutable audit trail.",
    keywords: [
      "trusted intelligence infrastructure",
      "verifiable AI",
      "AI infrastructure",
      "accountable autonomous systems",
      "trusted autonomous systems",
    ],
    definition: ENTITIES.tii.definition,
    intro: [
      "As AI moves from screens into the physical world — running barns, plants, and grids — a new requirement appears that software never had to answer: how do you prove what the machine did? Trusted Intelligence Infrastructure is EcoYield.ai's answer, and the category it is built to define.",
      "It is infrastructure, not an app. The unit of value is not a prediction or a dashboard; it is an autonomous system whose actions are accountable by construction.",
    ],
    sections: [
      {
        heading: "Why 'infrastructure', not 'software'",
        body: [
          "Software advises. Infrastructure operates. EcoYield.ai sits underneath a poultry operation the way a power or network layer sits underneath a building — always on, load-bearing, and expected to be correct. That framing sets the bar: uptime, verifiability, and independence from any single vendor's goodwill.",
        ],
      },
      {
        heading: "Why 'trusted' has to be provable",
        body: [
          "Trust that cannot be checked is just branding. In Trusted Intelligence Infrastructure, every autonomous action is anchored to a tamper-evident ledger, so trust is a property you can audit rather than a claim you have to accept. Certifiers, auditors, and buyers verify the record directly.",
        ],
      },
      {
        heading: "The long-term category",
        body: [
          "Commercial poultry is where EcoYield.ai proves the model, but the category is broader: any physical system where autonomous AI takes consequential action and someone downstream needs to prove it was done right. Trusted Intelligence Infrastructure is the layer that makes that possible.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is Trusted Intelligence Infrastructure?",
        answer:
          "It is the category EcoYield.ai defines: autonomous AI that operates physical systems and whose every action is verifiable and anchored to an immutable audit trail, making accountability part of the infrastructure itself.",
      },
      {
        question: "How is it different from AI software?",
        answer:
          "AI software typically advises a human. Trusted Intelligence Infrastructure operates the system directly and records every action in a tamper-evident way, so it is load-bearing and auditable rather than advisory.",
      },
    ],
    related: [
      {
        label: "SPAV Architecture",
        href: "/spav-architecture",
        blurb: "The Sense-Predict-Act-Verify loop that implements the category.",
      },
      {
        label: "AI Accountability",
        href: "/ai-accountability",
        blurb: "How every autonomous action becomes provable.",
      },
      {
        label: "Commercial Poultry AI",
        href: "/commercial-poultry-ai",
        blurb: "The first industry where EcoYield.ai proves the model.",
      },
    ],
    cta: PILOT_CTA,
  },

  "commercial-poultry-ai": {
    slug: "commercial-poultry-ai",
    entityKey: "commercialPoultryAI",
    title: "Commercial Poultry AI",
    eyebrow: "Industry",
    metaTitle:
      "Commercial Poultry AI — Autonomous Intelligence for Large-Scale Layer Operations | EcoYield.ai",
    metaDescription:
      "Commercial poultry AI from EcoYield.ai: autonomous, verifiable intelligence for large-scale, multi-site layer-hen operations — production, welfare, energy, and compliance in one system.",
    keywords: [
      "commercial poultry AI",
      "poultry intelligence",
      "layer hen automation",
      "large-scale poultry software",
      "poultry farm AI",
    ],
    definition: ENTITIES.commercialPoultryAI.definition,
    intro: [
      "Large-scale poultry is one of the most data-rich industries in agriculture and one of the least automated. Operators run millions of birds across dozens of barns on rising energy costs and tightening compliance mandates, coordinated by a patchwork of point tools that do not talk to each other.",
      "Commercial poultry AI, done properly, is not another dashboard on that pile. It is the intelligence layer that senses, predicts, and autonomously optimizes the whole operation — and proves what it did.",
    ],
    sections: [
      {
        heading: "Built for scale, not a single shed",
        body: [
          "EcoYield.ai is designed for operators running multiple barns and multiple sites: cage-free layer facilities, organic and pasture-raised operations, conventional layer-hen barns, and multi-site enterprise deployments. Standards set once roll out everywhere; performance is benchmarked across the whole estate.",
        ],
      },
      {
        heading: "The four problems it solves at once",
        body: ["One system, one loop, four outcomes that usually need four vendors:"],
        bullets: [
          "Production — catch performance deviations before they cost money",
          "Welfare — detect deviations pre-symptomatically, on live data",
          "Energy — cut consumption with autonomous ventilation and lighting control",
          "Compliance — generate tamper-proof evidence continuously, not quarterly",
        ],
      },
      {
        heading: "Autonomy that earns trust",
        body: [
          "Because it runs on SPAV Architecture, the system does not just advise operators — it acts, and it verifies. That is what makes autonomy acceptable at commercial scale: every action is recorded and provable, so operators can hand over routine control without handing over accountability.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is commercial poultry AI?",
        answer:
          "Commercial poultry AI is intelligence infrastructure purpose-built for large-scale, multi-site layer-hen operations — sensing conditions, predicting risk, and autonomously optimizing production, welfare, energy, and compliance across the whole operation.",
      },
      {
        question: "Who is EcoYield.ai's commercial poultry AI for?",
        answer:
          "Large-scale and multi-site operators — cage-free, organic and pasture-raised, and conventional layer-hen facilities — that want a unified system of record and control rather than a stack of disconnected point tools.",
      },
    ],
    related: [
      {
        label: "Barn Intelligence",
        href: "/barn-intelligence",
        blurb: "The per-barn product at the edge of the operation.",
      },
      {
        label: "Intelligence Hub",
        href: "/intelligence-hub",
        blurb: "Orchestrate every barn and site from one platform.",
      },
      {
        label: "SPAV Architecture",
        href: "/spav-architecture",
        blurb: "The autonomous loop underneath it all.",
      },
    ],
    cta: PILOT_CTA,
  },

  "barn-intelligence": {
    slug: "barn-intelligence",
    entityKey: "barnIntelligence",
    title: "Barn Intelligence",
    eyebrow: "Product",
    metaTitle:
      "Barn Intelligence — Per-Barn Autonomous AI for Poultry Houses | EcoYield.ai",
    metaDescription:
      "Barn Intelligence is EcoYield.ai's per-barn product: on-site AI that senses conditions, predicts risk, and autonomously controls the environment of an individual poultry house in real time.",
    keywords: [
      "barn intelligence",
      "poultry house automation",
      "autonomous barn control",
      "edge AI poultry",
      "smart poultry barn",
    ],
    definition: ENTITIES.barnIntelligence.definition,
    intro: [
      "Barn Intelligence is where EcoYield.ai meets the physical world. It is the per-barn product: an on-site intelligence unit that runs the full Sense-Predict-Act-Verify loop inside a single poultry house, in real time, even when connectivity to the wider network drops.",
    ],
    sections: [
      {
        heading: "The edge unit for one house",
        body: [
          "Each barn gets its own intelligence. Sensors feed a live model of the house; on-device inference forecasts risk; autonomous controls hold the environment inside its optimal envelope. Because inference runs locally, the barn stays protected during outages — no cloud dependency for the control loop that matters most.",
        ],
      },
      {
        heading: "Pre-symptomatic detection",
        body: [
          "Barn Intelligence watches for the early signatures of disease, mortality risk, and equipment failure — the deviations that show up in the data before they show up in the birds. Catching them early is the difference between an adjustment and a loss.",
        ],
      },
      {
        heading: "Rolls up to the Intelligence Hub",
        body: [
          "Every barn unit reports into the Intelligence Hub, so an operator sees the whole estate, benchmarks houses against each other, and rolls out a proven setting across every site at once. Barn Intelligence is the leaf; the Intelligence Hub is the canopy.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is Barn Intelligence?",
        answer:
          "Barn Intelligence is EcoYield.ai's per-barn product — on-site AI that senses conditions, predicts risk, and autonomously controls the environment of an individual poultry house in real time.",
      },
      {
        question: "Does Barn Intelligence keep working if the internet goes down?",
        answer:
          "Yes. Inference and the core control loop run on-device at the edge, so a barn keeps sensing, predicting, and acting even without a connection to the cloud.",
      },
    ],
    related: [
      {
        label: "Intelligence Hub",
        href: "/intelligence-hub",
        blurb: "Where every barn rolls up into one system of record.",
      },
      {
        label: "SPAV Architecture",
        href: "/spav-architecture",
        blurb: "The loop each barn unit runs.",
      },
      {
        label: "Commercial Poultry AI",
        href: "/commercial-poultry-ai",
        blurb: "How barns add up to an autonomous operation.",
      },
    ],
    cta: PILOT_CTA,
  },

  "intelligence-hub": {
    slug: "intelligence-hub",
    entityKey: "intelligenceHub",
    title: "Intelligence Hub",
    eyebrow: "Platform",
    metaTitle:
      "Intelligence Hub — Multi-Facility System of Record and Control | EcoYield.ai",
    metaDescription:
      "The Intelligence Hub is EcoYield.ai's platform — a single system of record and control unifying sensing, prediction, autonomous action, and verification across every barn and site.",
    keywords: [
      "intelligence hub",
      "multi-facility orchestration",
      "poultry system of record",
      "farm operating system",
      "multi-site agriculture platform",
    ],
    definition: ENTITIES.intelligenceHub.definition,
    intro: [
      "The Intelligence Hub is the platform layer of EcoYield.ai. If Barn Intelligence is the intelligence inside one house, the Intelligence Hub is the intelligence across the entire operation — a single system of record and control for every barn and every site.",
    ],
    sections: [
      {
        heading: "One system of record",
        body: [
          "Every event — environmental, operational, financial — lands in one queryable timeline. The Hub replaces the spreadsheets and disconnected point tools with a single source of truth an operator can actually run the business on.",
        ],
      },
      {
        heading: "Multi-facility orchestration",
        body: [
          "Compare and benchmark barns and sites from one place, then standardize: take the settings that work in your best-performing house and roll them out across the estate in one move. Consistency at scale is the whole point.",
        ],
      },
      {
        heading: "Verification built in",
        body: [
          "Because the Hub sits on top of SPAV, the audit trail is not a separate reporting exercise. Compliance evidence for USDA, FSMA, and welfare certifications is generated continuously and anchored cryptographically — always current, never a quarterly scramble.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the EcoYield.ai Intelligence Hub?",
        answer:
          "The Intelligence Hub is EcoYield.ai's multi-facility platform — a single system of record and control that unifies sensing, prediction, autonomous action, and verification across every barn and site an operator runs.",
      },
      {
        question: "How does the Intelligence Hub relate to Barn Intelligence?",
        answer:
          "Barn Intelligence runs the autonomous loop inside a single house; the Intelligence Hub aggregates every barn into one platform for benchmarking, standardization, and estate-wide control.",
      },
    ],
    related: [
      {
        label: "Barn Intelligence",
        href: "/barn-intelligence",
        blurb: "The per-barn units the Hub orchestrates.",
      },
      {
        label: "SPAV Architecture",
        href: "/spav-architecture",
        blurb: "The loop the Hub runs at scale.",
      },
      {
        label: "Trusted Intelligence Infrastructure",
        href: "/trusted-intelligence-infrastructure",
        blurb: "The category the platform is built to define.",
      },
    ],
    cta: PILOT_CTA,
  },

  "ai-accountability": {
    slug: "ai-accountability",
    entityKey: "aiAccountability",
    title: "AI Accountability in Physical Systems",
    eyebrow: "Principle",
    metaTitle:
      "AI Accountability in Physical Systems — Provable Autonomous Action | EcoYield.ai",
    metaDescription:
      "AI accountability means every autonomous decision an AI takes in the real world is recorded, provable, and independently verifiable. EcoYield.ai anchors each action to a tamper-evident ledger.",
    keywords: [
      "AI accountability",
      "AI accountability in physical systems",
      "verifiable AI decisions",
      "auditable AI",
      "provable autonomous action",
    ],
    definition: ENTITIES.aiAccountability.definition,
    intro: [
      "When an AI recommends a movie, a mistake is cheap. When an AI runs the ventilation in a barn full of live animals, it is not. As autonomous systems take consequential action in the physical world, the question stops being 'is the model accurate?' and becomes 'can you prove what it did?'",
      "AI accountability in physical systems is EcoYield.ai's answer to that question, and the reason Verify is a first-class stage of SPAV rather than an afterthought.",
    ],
    sections: [
      {
        heading: "Trust you can audit, not just accept",
        body: [
          "Accountability requires an independent record. EcoYield.ai hashes every operational event — every environmental adjustment, feeding cycle, and control decision — and anchors the proof to a public, tamper-evident ledger (Polygon PoS). The raw data stays under the operator's control; only cryptographic proofs go on-chain.",
        ],
      },
      {
        heading: "Why certifiers and auditors care",
        body: [
          "An auditor can verify the integrity of the record without ever touching the operator's raw production data. That is what makes compliance continuous instead of periodic: the evidence is generated as the system runs, and its integrity is provable by anyone with the proof.",
        ],
      },
      {
        heading: "Accountability as a competitive advantage",
        body: [
          "For enterprise buyers and investors, provable autonomy lowers risk. It is easier to hand routine control to a system that records and proves every action than to one that asks to be trusted. Accountability is not a constraint on autonomy here — it is what makes autonomy adoptable.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is AI accountability in physical systems?",
        answer:
          "It means every autonomous decision an AI takes in the real world is recorded, provable, and independently verifiable. EcoYield.ai anchors each operational event to a tamper-evident ledger so actions can be audited rather than merely trusted.",
      },
      {
        question: "Does the raw operational data go on a public blockchain?",
        answer:
          "No. Only cryptographic proofs are anchored on-chain (Polygon PoS). The raw data stays under the operator's control, and auditors verify integrity from the proofs without accessing it.",
      },
    ],
    related: [
      {
        label: "SPAV Architecture",
        href: "/spav-architecture",
        blurb: "Where Verify lives in the autonomous loop.",
      },
      {
        label: "Trusted Intelligence Infrastructure",
        href: "/trusted-intelligence-infrastructure",
        blurb: "The category accountability makes possible.",
      },
      {
        label: "Security & Compliance",
        href: "/security",
        blurb: "How the audit trail and data residency work in practice.",
      },
    ],
    cta: PILOT_CTA,
  },
};

export const PILLAR_SLUGS = Object.keys(PILLARS);

export function getPillar(slug: string): Pillar | undefined {
  return PILLARS[slug];
}
