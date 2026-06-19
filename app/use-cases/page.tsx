import type { Metadata } from "next";
import { AlertTriangle, Egg, Feather, Building2, Activity } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Use Cases",
  description:
    "How EcoYield.ai catches problems before they cost money — pre-symptomatic detection, autonomous controls, and blockchain-verified compliance across cage-free, organic, and conventional layer operations.",
};

const segments = [
  {
    icon: Egg,
    name: "Cage-free layer facilities",
    summary:
      "Maintain Animal Welfare Approved certifications with continuous, tamper-proof environmental records. Detect bird welfare deviations before they trigger an audit finding.",
    wins: [
      "30%+ energy reduction through autonomous ventilation control",
      "Daily compliance evidence anchored to blockchain — no spreadsheets",
      "Pre-symptomatic disease detection on live production data",
    ],
  },
  {
    icon: Feather,
    name: "Organic & pasture-raised",
    summary:
      "USDA Organic recordkeeping requires immutable input/output traceability. We turn that from a quarterly nightmare into a real-time stream.",
    wins: [
      "Feed sourcing and ingredient logs auto-anchored on Polygon",
      "Pasture rotation tracking and welfare attestations in one timeline",
      "Integration with existing organic certifier reporting flows",
    ],
  },
  {
    icon: Building2,
    name: "Conventional layer-hen barns",
    summary:
      "Standard-cage operations gain enterprise-grade telemetry and benchmarking across barns without rip-and-replace hardware costs.",
    wins: [
      "Works with existing climate controllers (no infrastructure swap)",
      "Multi-barn benchmarking and FCR optimization recommendations",
      "$1.09M average annual value generated per facility (pilot data)",
    ],
  },
  {
    icon: Activity,
    name: "Multi-site enterprise",
    summary:
      "Roll out standardized operations and compliance posture across dozens of facilities. One system of record, one audit trail, one ROI report.",
    wins: [
      "Centralized fleet view with per-site drill-down",
      "Unified compliance reporting for USDA, FSMA, and ESG mandates",
      "Standard playbooks deployable to new acquisitions on day one",
    ],
  },
];

export default function UseCasesPage() {
  return (
    <main className="relative bg-brand-navy">
      <Navbar />

      <section className="pt-32 pb-12">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-sage/10 text-brand-sage text-sm mb-6 border border-brand-sage/20">
            Use Cases
          </span>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-sage to-brand-blue">
              Built for the operators we work with
            </span>
          </h1>
          <p className="text-brand-cream/60 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Whatever your housing model — cage-free, organic, conventional, or
            multi-site enterprise — EcoYield deploys against your existing
            infrastructure and starts generating value within 30 days.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {segments.map((s) => (
              <div
                key={s.name}
                className="p-6 md:p-8 rounded-xl bg-gradient-to-b from-brand-charcoal/20 to-transparent border border-brand-charcoal/40 hover:border-brand-sage/40 transition-colors"
              >
                <div className="mb-4 p-3 inline-block rounded-lg bg-brand-sage/10">
                  <s.icon className="w-6 h-6 text-brand-sage" strokeWidth={1.5} />
                </div>
                <h2 className="text-xl md:text-2xl font-semibold text-brand-cream mb-3">{s.name}</h2>
                <p className="text-brand-cream/65 mb-5 leading-relaxed">{s.summary}</p>
                <ul className="space-y-2">
                  {s.wins.map((w) => (
                    <li key={w} className="flex items-start gap-2 text-sm text-brand-cream/55">
                      <span className="text-brand-sage mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-sage flex-shrink-0" />
                      <span>{w}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-brand-navy/95 border-y border-brand-charcoal/40">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="flex items-start gap-4 mb-6">
            <div className="p-3 rounded-lg bg-amber-500/10 flex-shrink-0">
              <AlertTriangle className="w-6 h-6 text-amber-400" strokeWidth={1.5} />
            </div>
            <div>
              <p className="text-amber-300 text-sm font-semibold tracking-widest uppercase mb-2">
                Pilot Story — March 2026
              </p>
              <h2 className="text-2xl md:text-4xl font-bold text-brand-cream mb-4">
                Pre-symptomatic detection at <span className="text-brand-sage">+3.88σ</span>
              </h2>
            </div>
          </div>

          <div className="space-y-5 text-brand-cream/70 leading-relaxed pl-0 md:pl-16">
            <p>
              At our pilot operator&apos;s 1M-bird Iowa layer-hen facility, two
              barns flagged on the same morning. Both went undetected by their
              legacy reactive-alert system.
            </p>
            <p>
              <strong className="text-brand-cream">Barn 2</strong> — a Dekalb White
              flock at week 83 — hit weekly mortality of 0.51% across three
              consecutive monitoring loops. Above baseline. Our LangGraph
              continuous-monitoring layer caught it.
            </p>
            <p>
              <strong className="text-brand-cream">Barn 3</strong> was the bigger
              find. Lohmann Selected Leghorn flock, week 29. Mortality came in
              at <strong className="text-brand-cream">0.198%</strong> — a number any
              fixed-threshold system would ignore. But the LSL week-29 baseline
              is 0.079% with σ=0.031, putting that reading at{" "}
              <strong className="text-brand-sage">+3.88 standard deviations</strong>{" "}
              above breed-and-age-specific baseline.
            </p>
            <p>
              Our CrewAI Avian Veterinarian agent caught it independently of
              LangGraph. The flock had 70 productive weeks ahead of it. Caught
              this early, before production had even dropped — that&apos;s where
              EcoYield&apos;s entire value thesis lives.
            </p>
            <p className="pt-2 text-brand-sage">
              The recommendation hit the operator&apos;s phone before he had his
              first cup of coffee.
            </p>
          </div>
        </div>
      </section>

      <CTASection
        title="See it run on your operation"
        subtitle="The fastest way to evaluate EcoYield is a 90-day pilot at one of your facilities. We handle the deployment."
        buttonText="Apply to Pilot"
        buttonHref="/pilot"
      />
      <Footer />
    </main>
  );
}
