"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function BeforeAfterSection() {
  return (
    <section className="relative w-full py-24 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-sage to-brand-blue">
              From clutter to clarity
            </span>
          </h2>
          <p className="text-brand-cream/60 text-lg">
            Replace the racks of legacy controllers, the binder of compliance
            paperwork, and the spreadsheets nobody updates — with one system of
            record running every facility.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto rounded-2xl overflow-hidden border border-brand-sage/20 shadow-2xl shadow-brand-navy/20"
        >
          <Image
            src="/before-after.png"
            alt="EcoYield.ai dashboard replacing legacy farm control infrastructure"
            width={1536}
            height={1024}
            priority
            className="w-full h-auto"
          />
        </motion.div>
      </div>
    </section>
  );
}
