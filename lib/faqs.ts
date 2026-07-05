export interface FAQ {
  question: string;
  answer: string;
}

/** Shared FAQ set rendered on the platform page (and mirrored into FAQPage
 *  structured data). Keep copy here so the visible UI and schema never drift. */
export const platformFaqs: FAQ[] = [
  {
    question: "Who is EcoYield.ai for?",
    answer:
      "Large-scale poultry operations — cage-free, organic, and conventional layer-hen facilities. We work best with operators running multiple barns who want a unified system of record.",
  },
  {
    question: "What sensors do you integrate?",
    answer:
      "Climate (temperature, humidity, CO2, ammonia), energy (electricity, gas, water), production (egg counts, feed, weights), and welfare (activity, sound, lighting). We work with existing hardware where possible — no rip-and-replace.",
  },
  {
    question: "How does the blockchain verification work?",
    answer:
      "Every operational event — environmental adjustment, feeding cycle, audit log — is hashed and anchored to a public ledger. The data itself stays in your control; only cryptographic proofs go on-chain. Auditors and certifiers can verify integrity without accessing raw data.",
  },
  {
    question: "What does the pilot program look like?",
    answer:
      "A 90-day deployment at one of your facilities. We install sensors (or integrate existing ones), deploy the agent stack, and instrument autonomous controls. By day 30 you're collecting data; by day 60 the AI is recommending optimizations; by day 90 the system is operating autonomously.",
  },
  {
    question: "Where is my data stored?",
    answer:
      "On infrastructure you control — typically a hybrid edge/cloud model. Sensor data lives on-prem; aggregated insights and ledger anchors live in our cloud. You can export everything at any time.",
  },
];
