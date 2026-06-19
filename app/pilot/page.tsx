import type { Metadata } from "next";
import { Calendar, CheckCircle2, Rocket, Zap } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Pilot Program",
  description:
    "Apply to deploy EcoYield.ai at one of your facilities. 90-day pilot program for large-scale poultry operators.",
};

const phases = [
  {
    icon: Calendar,
    phase: "Days 1–30",
    title: "Deploy & instrument",
    description:
      "We install (or integrate existing) sensors. Your facility data starts flowing into the EcoYield system of record. Baseline established.",
  },
  {
    icon: Zap,
    phase: "Days 31–60",
    title: "Predict & advise",
    description:
      "AI models calibrate to your operation. The system starts surfacing optimization opportunities and predictive alerts. You stay in the loop.",
  },
  {
    icon: Rocket,
    phase: "Days 61–90",
    title: "Operate autonomously",
    description:
      "Autonomous controls go live for selected systems (climate, lighting, feed). The AI runs the loop; you supervise outcomes.",
  },
];

const inclusions = [
  "Full sensor + edge compute deployment at one facility",
  "Integration with your existing control systems",
  "Dedicated implementation engineer",
  "Real-time dashboard and alerts for your team",
  "Blockchain-verified audit trail from day 1",
  "Quarterly business review and ROI report",
];

export default function PilotPage() {
  return (
    <main className="relative bg-brand-navy">
      <Navbar />

      <section className="pt-32 pb-12">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-sage/10 text-brand-sage text-sm mb-6 border border-brand-sage/20">
            90-Day Pilot Program
          </span>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-sage to-brand-blue">
              See it run at your facility
            </span>
          </h1>
          <p className="text-brand-cream/60 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            We deploy EcoYield at one of your facilities for 90 days. By the
            end, you&apos;ve seen the system operate autonomously, with
            measurable energy and operational gains. No long-term commitment to
            evaluate.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {phases.map((p) => (
              <div
                key={p.phase}
                className="p-6 rounded-xl bg-gradient-to-b from-brand-charcoal/20 to-transparent border border-brand-charcoal/40"
              >
                <div className="mb-4 p-3 inline-block rounded-lg bg-brand-sage/10">
                  <p.icon className="w-6 h-6 text-brand-sage" strokeWidth={1.5} />
                </div>
                <div className="text-brand-sage text-xs font-semibold tracking-widest mb-2">
                  {p.phase}
                </div>
                <h3 className="text-xl font-semibold text-brand-cream mb-2">{p.title}</h3>
                <p className="text-brand-cream/60 text-sm leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-brand-navy/95">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-sage to-brand-blue">
                  What&apos;s included
                </span>
              </h2>
              <ul className="space-y-3">
                {inclusions.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-brand-cream/70">
                    <CheckCircle2 className="w-5 h-5 text-brand-sage flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-8 rounded-2xl bg-gradient-to-br from-brand-charcoal/30 to-brand-navy border border-brand-sage/20">
              <h2 className="text-2xl md:text-3xl font-bold mb-2 text-brand-cream">
                Apply to pilot
              </h2>
              <p className="text-brand-cream/55 mb-6 text-sm">
                Tell us about your operation. We respond within 1 business day.
              </p>
              <ContactForm variant="pilot" />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
