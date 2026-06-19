import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "About",
  description:
    "EcoYield.ai is modernizing poultry operations through autonomous AI, predictive intelligence, and blockchain-verified compliance.",
};

export default function AboutPage() {
  return (
    <main className="relative bg-brand-navy">
      <Navbar />

      <section className="pt-32 pb-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-8">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-sage to-brand-blue">
              We&apos;re building the operating system for poultry.
            </span>
          </h1>

          <div className="space-y-8 text-brand-cream/70 text-lg leading-relaxed">
            <p>
              Large-scale poultry is one of the most data-rich industries in
              agriculture — and one of the least automated. Operators face rising
              energy costs, tighter compliance mandates, and a patchwork of
              point-solutions that don&apos;t talk to each other.
            </p>
            <p>
              EcoYield.ai exists to change that. We&apos;re building a unified
              system of record and control — sensors, software, and verification
              in one platform. Our mission is to make poultry operations
              autonomous, efficient, and compliant by default.
            </p>

            <h2 className="text-2xl md:text-3xl font-bold text-brand-sage pt-4">
              Our mission
            </h2>
            <p>
              To enable poultry operations to operate autonomously, efficiently,
              and compliantly — using intelligence instead of manual
              intervention.
            </p>

            <h2 className="text-2xl md:text-3xl font-bold text-brand-sage pt-4">
              What we build
            </h2>
            <p>
              An end-to-end operating system for the modern farm. Autonomous
              environmental controls. Predictive AI for risk and performance.
              Blockchain-anchored audit trails for compliance and ESG. One
              continuous loop, not three disconnected products.
            </p>

            <h2 className="text-2xl md:text-3xl font-bold text-brand-sage pt-4">
              Looking ahead
            </h2>
            <p>
              We&apos;re currently in pilot deployment with leading operators
              across cage-free, organic, and layer-hen facilities. If you
              operate at scale and want to be early, we want to talk.
            </p>
          </div>
        </div>
      </section>

      <CTASection
        title="Operate at scale?"
        subtitle="We're working with the largest operators in the industry. Let's talk about your facilities."
        buttonText="Get in touch"
        buttonHref="/contact"
      />
      <Footer />
    </main>
  );
}
