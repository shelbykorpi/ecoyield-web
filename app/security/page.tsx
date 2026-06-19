import type { Metadata } from "next";
import { Lock, Database, ShieldCheck, KeyRound, Globe, FileCheck2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Security & Compliance",
  description:
    "How EcoYield.ai handles your data: edge-first architecture, encryption in transit and at rest, blockchain-anchored audit trails on Polygon, and built-in support for USDA, FSMA, and welfare certifications.",
};

const principles = [
  {
    icon: Database,
    title: "Edge-first data residency",
    body:
      "Sensor data lives on infrastructure you control. Aggregated insights and cryptographic anchors flow to our cloud. You can export everything at any time, and you can disconnect us without losing a byte.",
  },
  {
    icon: Lock,
    title: "Encryption everywhere",
    body:
      "TLS 1.3 in transit. AES-256 at rest. Per-tenant key rotation. No multi-tenant raw data lakes. We never see plaintext sensor or production data we don't need to operate the system.",
  },
  {
    icon: ShieldCheck,
    title: "Tamper-evident audit trail",
    body:
      "Every operational event is hashed and anchored to Polygon PoS. The data itself stays in your control — only cryptographic proofs go on-chain. Auditors verify integrity without ever accessing raw production data.",
  },
  {
    icon: KeyRound,
    title: "Human-in-the-loop by default",
    body:
      "Agents issue recommendations; humans execute. Critical alerts halt the autonomous loop and require explicit confirmation before any further action. Hardware actuation is a Phase 2 add-on, gated and independently validated before activation.",
  },
  {
    icon: Globe,
    title: "Regulatory readiness",
    body:
      "Built for USDA reporting, FSMA recordkeeping, and welfare certifications (Animal Welfare Approved, Certified Humane, USDA Organic). Records are inspector-ready: timestamped, immutable, queryable.",
  },
  {
    icon: FileCheck2,
    title: "Public-chain transparency",
    body:
      "Polygon PoS gives us $0.01-class transaction costs, ~5-second finality, and a public verifiability story that regulators and investors can independently audit. Hyperledger and other private chains were evaluated and rejected for lacking that public verifiability.",
  },
];

export default function SecurityPage() {
  return (
    <main className="relative bg-brand-navy">
      <Navbar />

      <section className="pt-32 pb-12">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-sage/10 text-brand-sage text-sm mb-6 border border-brand-sage/20">
            Security & Compliance
          </span>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-sage to-brand-blue">
              Trust the data, prove the data
            </span>
          </h1>
          <p className="text-brand-cream/60 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            EcoYield is built to pass an audit. Edge-first storage, end-to-end
            encryption, and blockchain-anchored records mean inspectors,
            certifiers, and regulators get cryptographic proof — not a
            spreadsheet.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {principles.map((p) => (
              <div
                key={p.title}
                className="p-6 rounded-xl bg-gradient-to-b from-brand-charcoal/15 to-transparent border border-brand-charcoal/40 hover:border-brand-sage/40 transition-colors"
              >
                <div className="mb-4 p-3 inline-block rounded-lg bg-brand-sage/10">
                  <p.icon className="w-6 h-6 text-brand-sage" strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-semibold text-brand-cream mb-2">{p.title}</h3>
                <p className="text-brand-cream/55 text-sm leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-brand-navy/95 border-y border-brand-charcoal/40">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-brand-cream">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-sage to-brand-blue">
              Why Polygon PoS, not a private chain?
            </span>
          </h2>
          <div className="space-y-4 text-brand-cream/70 leading-relaxed">
            <p>
              We evaluated four chains for the audit-trail layer: Hyperledger
              Fabric (private, permissioned), Polygon PoS, Ethereum mainnet, and
              an Avalanche subnet. Polygon won on three axes:
            </p>
            <ul className="space-y-3 pl-6 list-disc marker:text-brand-sage">
              <li>
                <strong className="text-brand-cream">Cost:</strong> ~$0.01 per
                transaction. We log roughly 11,500 events per day across an
                eight-barn pilot. That&apos;s $115/day at scale — economically
                sustainable; private chains would either need self-hosted
                infrastructure or shared validator costs that defeat the purpose.
              </li>
              <li>
                <strong className="text-brand-cream">Public verifiability:</strong>{" "}
                Regulators, certifiers, and investors can independently verify
                an audit trail without us providing access. With a private
                chain, &quot;trust me bro&quot; is the only option.
              </li>
              <li>
                <strong className="text-brand-cream">EVM compatibility:</strong>{" "}
                Solidity contracts, web3.py tooling, off-the-shelf wallets and
                explorers. We don&apos;t build infrastructure that isn&apos;t
                farm-specific.
              </li>
            </ul>
            <p className="pt-3">
              The decision is documented and reviewed quarterly. If Polygon&apos;s
              performance or governance changes materially, we&apos;ll migrate.
              Customer data portability is a first-class concern — by design.
            </p>
          </div>
        </div>
      </section>

      <CTASection
        title="Need a security review?"
        subtitle="Happy to walk through the architecture with your security or compliance team. We've done it for USDA inspectors, AWA auditors, and IT due diligence."
        buttonText="Request a review"
        buttonHref="/contact"
      />
      <Footer />
    </main>
  );
}
