import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import SchemaScript from "@/components/SchemaScript";
import { breadcrumbGraph } from "@/lib/schema";
import { FOUNDER } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "EcoYield.ai is an infrastructure company founded by Shelby Korpi, building Trusted Intelligence Infrastructure for commercial poultry. A separate company from EcoYield.io.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main className="relative bg-black">
      <SchemaScript
        data={breadcrumbGraph([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <Navbar />

      <section className="pt-32 pb-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-8">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-eco-300 to-eco-500">
              We&apos;re building the operating system for poultry.
            </span>
          </h1>

          <div className="space-y-8 text-white/70 text-lg leading-relaxed">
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

            <h2 className="text-2xl md:text-3xl font-bold text-eco-300 pt-4">
              Our mission
            </h2>
            <p>
              To enable poultry operations to operate autonomously, efficiently,
              and compliantly — using intelligence instead of manual
              intervention.
            </p>

            <h2 className="text-2xl md:text-3xl font-bold text-eco-300 pt-4">
              What we build
            </h2>
            <p>
              An end-to-end operating system for the modern farm. Autonomous
              environmental controls. Predictive AI for risk and performance.
              Blockchain-anchored audit trails for compliance and ESG. One
              continuous loop, not three disconnected products.
            </p>

            <h2 className="text-2xl md:text-3xl font-bold text-eco-300 pt-4">
              Founder
            </h2>
            <p>
              EcoYield.ai was founded by{" "}
              <span className="text-white font-medium">{FOUNDER.name}</span>,{" "}
              {FOUNDER.jobTitle}. The company exists to make autonomous
              intelligence in physical systems accountable by construction — the
              principle behind SPAV Architecture and the category we call Trusted
              Intelligence Infrastructure.
            </p>

            <h2 className="text-2xl md:text-3xl font-bold text-eco-300 pt-4">
              Looking ahead
            </h2>
            <p>
              We&apos;re currently in pilot deployment with leading operators
              across cage-free, organic, and layer-hen facilities. If you
              operate at scale and want to be early, we want to talk.
            </p>

            <div className="mt-6 rounded-xl border border-eco-900/40 bg-eco-900/10 p-5 text-base text-white/55">
              <span className="text-eco-300 font-semibold">
                A note on our name:
              </span>{" "}
              EcoYield.ai is a commercial poultry intelligence infrastructure
              company founded by Shelby Korpi. We are a distinct and unrelated
              company from EcoYield.io.
            </div>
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
