"use client";

import { motion } from "framer-motion";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

const stats = [
  {
    value: 1.09,
    decimals: 2,
    prefix: "$",
    suffix: "M",
    label: "Annual value generated at our pilot facility",
  },
  {
    value: 4.4,
    decimals: 1,
    suffix: "x",
    label: "ROI multiple at Tier 1 pricing",
  },
  {
    value: 3.88,
    decimals: 2,
    prefix: "+",
    suffix: "σ",
    label: "Pre-symptomatic detection threshold",
  },
  {
    value: 7,
    label: "AI agents in the daily decision crew",
  },
];

export default function StatsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section ref={ref} className="relative w-full py-20 bg-black border-y border-eco-900/40">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <p className="text-eco-300/80 text-sm tracking-widest font-medium uppercase mb-2">
            Pilot Performance
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-white">
            Real numbers from a live deployment
          </h2>
          <p className="text-white/50 mt-2 text-sm">
            One operator. Eight barns. One million layer hens. Live since March 2026.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold text-eco-400 mb-2 tabular-nums">
                {s.prefix}
                {inView ? (
                  <CountUp end={s.value} decimals={s.decimals ?? 0} duration={2} />
                ) : (
                  0
                )}
                {s.suffix}
              </div>
              <div className="text-white/50 text-sm md:text-base px-2">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
