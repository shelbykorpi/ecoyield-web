"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <div className="container mx-auto px-4">
      <div className="flex flex-col items-center justify-center min-h-screen max-w-5xl mx-auto text-center pt-24 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-flex items-center px-4 py-2 rounded-full bg-brand-sage/10 text-brand-sage text-xs mb-8 border border-brand-sage/20 tracking-widest font-medium uppercase">
            THE KEY TO TRUSTED, INTELLIGENT, ACCOUNTABLE INFRASTRUCTURE
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="text-3xl md:text-5xl lg:text-7xl font-bold mb-8 tracking-tight px-4"
        >
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-cream via-brand-sage to-brand-cream">
            Autonomous poultry operations,
          </span>
          <br />
          <span className="text-brand-cream/90">verified end to end.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-base md:text-lg text-brand-cream/60 mb-10 max-w-2xl px-4 leading-relaxed"
        >
          EcoYield.ai senses every facility, predicts every risk, optimizes every
          input, and writes every audit trail to an immutable ledger. One system
          of record for the modern poultry farm.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link
            href="/pilot"
            className="group px-8 py-4 bg-brand-blue text-brand-cream rounded-lg hover:bg-brand-sage transition-all duration-300 font-medium tracking-wide flex items-center justify-center gap-2"
          >
            Apply to Pilot
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/platform"
            className="px-8 py-4 border border-brand-sage/30 text-brand-sage rounded-lg hover:bg-brand-sage/10 transition-all duration-300 font-medium tracking-wide"
          >
            Explore Platform
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
