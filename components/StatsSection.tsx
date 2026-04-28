"use client";

import { motion } from "framer-motion";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

const stats = [
  { value: 30, suffix: "%", label: "Energy reduction in pilot facilities" },
  { value: 24, suffix: "/7", label: "Autonomous operation, zero manual oversight" },
  { value: 100, suffix: "%", label: "Audit trail coverage on-chain" },
  { value: 15, suffix: "+", label: "Sensor classes integrated per facility" },
];

export default function StatsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section ref={ref} className="relative w-full py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold text-eco-400 mb-2">
                {inView ? <CountUp end={s.value} duration={2} /> : 0}
                <span>{s.suffix}</span>
              </div>
              <div className="text-white/50 text-sm md:text-base">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
