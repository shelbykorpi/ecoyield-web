"use client";

import { motion } from "framer-motion";
import { Activity, Brain, Sliders, ShieldCheck } from "lucide-react";

const pillars = [
  {
    icon: Activity,
    title: "Sense",
    description:
      "On-site sensors stream real-time data — climate, air quality, energy, water, animal welfare — into a unified facility model.",
  },
  {
    icon: Brain,
    title: "Predict",
    description:
      "AI models forecast disease, mortality, equipment failure, and performance deviations before they cost money.",
  },
  {
    icon: Sliders,
    title: "Optimize",
    description:
      "Autonomous controls adjust ventilation, feed, lighting, and energy use continuously — no manual intervention required.",
  },
  {
    icon: ShieldCheck,
    title: "Verify",
    description:
      "Every event written to a blockchain-anchored ledger. Tamper-proof audit trails for compliance, certification, and ESG.",
  },
];

export default function PillarsSection() {
  return (
    <section className="relative w-full py-24 bg-brand-navy/95">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-sage to-brand-blue">
              Built as an operating system
            </span>
          </h2>
          <p className="text-brand-cream/60 text-lg">
            Not a dashboard. Not a tool. A continuous loop of sensing, prediction,
            control, and verification — running across every facility, every
            second.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative p-6 rounded-xl bg-gradient-to-b from-brand-charcoal/20 to-transparent border border-brand-sage/20 hover:border-brand-sage/50 transition-all duration-300"
            >
              <div className="mb-4 p-3 inline-block rounded-lg bg-brand-sage/10 group-hover:bg-brand-sage/20 transition-colors">
                <p.icon className="w-6 h-6 text-brand-sage" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-semibold text-brand-sage mb-2">{p.title}</h3>
              <p className="text-brand-cream/60 text-sm leading-relaxed">{p.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
