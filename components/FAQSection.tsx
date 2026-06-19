"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface FAQ {
  question: string;
  answer: string;
}

const faqs: FAQ[] = [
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

function FAQItem({ faq, index }: { faq: FAQ; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="border border-brand-charcoal/40 rounded-lg overflow-hidden bg-brand-charcoal/40"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-brand-charcoal/10 transition-colors"
      >
        <span className="text-brand-cream/90 font-medium pr-4">{faq.question}</span>
        <ChevronDown
          className={`w-5 h-5 text-brand-sage flex-shrink-0 transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="p-5 pt-0 text-brand-cream/60 leading-relaxed">
              {faq.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQSection() {
  return (
    <section className="relative w-full py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-12">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-sage to-brand-blue">
              Frequently asked questions
            </span>
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <FAQItem key={faq.question} faq={faq} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
