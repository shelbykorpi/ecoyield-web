import type { Metadata } from "next";
import { Cpu, Database, Lock, Network, Sparkles, Wifi } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PillarsSection from "@/components/PillarsSection";
import CTASection from "@/components/CTASection";
import FAQSection from "@/components/FAQSection";

export const metadata: Metadata = {
  title: "Platform",
  description:
    "EcoYield.ai is a unified operating system for large-scale poultry. Sensors, AI, autonomous controls, and blockchain verification — one platform.",
};

const capabilities = [
  {
    icon: Wifi,
    title: "Edge sensor mesh",
    description:
      "Climate, energy, water, welfare, and production sensors stream into a unified facility model. Works with existing hardware.",
  },
  {
    icon: Cpu,
    title: "On-device inference",
    description:
      "Models run on the edge for sub-second response times. No cloud dependency for critical control loops.",
  },
  {
    icon: Database,
    title: "System of record",
    description:
      "Every event — environmental, operational, financial — captured in one queryable timeline. Replace your spreadsheets.",
  },
  {
    icon: Network,
    title: "Multi-facility orchestration",
    description:
      "Compare, benchmark, and standardize across barns and sites from one dashboard. Roll out changes globally.",
  },
  {
    icon: Lock,
    title: "Blockchain audit trail",
    description:
      "Cryptographic anchoring of operational events. Tamper-proof records for certifications, audits, and ESG reporting.",
  },
  {
    icon: Sparkles,
    title: "Autonomous controls",
    description:
      "Direct integration with ventilation, lighting, feed, and heating systems. The AI doesn't recommend — it acts.",
  },
];

const operationTypes = [
  "Cage-free layer facilities",
  "Organic and pasture-raised operations",
  "Conventional layer-hen barns",
  "Multi-site enterprise deployments",
];

export default function PlatformPage() {
  return (
    <main className="relative bg-brand-navy">
      <Navbar />

      <section className="pt-32 pb-20">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-sage/10 text-brand-sage text-sm mb-6 border border-brand-sage/20">
            The Platform
          </span>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-sage to-brand-blue">
              A smart farm operating system for poultry
            </span>
          </h1>
          <p className="text-brand-cream/60 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            EcoYield.ai unifies sensing, prediction, control, and verification
            into one system. Built to manage and optimize large-scale poultry
            operations in real time.
          </p>
        </div>
      </section>

      <PillarsSection />

      <section className="py-24 bg-brand-navy/95">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-sage to-brand-blue">
                Core platform capabilities
              </span>
            </h2>
            <p className="text-brand-cream/60 text-lg max-w-2xl mx-auto">
              The infrastructure layer for autonomous farm operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((c) => (
              <div
                key={c.title}
                className="group p-6 rounded-xl bg-gradient-to-b from-brand-charcoal/15 to-transparent border border-brand-charcoal/40 hover:border-brand-sage/40 transition-all duration-300"
              >
                <div className="mb-4 p-3 inline-block rounded-lg bg-brand-sage/10 group-hover:bg-brand-sage/20 transition-colors">
                  <c.icon className="w-6 h-6 text-brand-sage" strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-semibold text-brand-cream mb-2">{c.title}</h3>
                <p className="text-brand-cream/55 text-sm leading-relaxed">{c.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-sage to-brand-blue">
              Designed for operations at scale
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {operationTypes.map((op) => (
              <div
                key={op}
                className="p-5 rounded-lg bg-brand-charcoal/20 border border-brand-charcoal/50 text-brand-cream/80"
              >
                {op}
              </div>
            ))}
          </div>
        </div>
      </section>

      <FAQSection />
      <CTASection />
      <Footer />
    </main>
  );
}
