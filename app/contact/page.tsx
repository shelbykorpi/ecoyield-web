import type { Metadata } from "next";
import { Mail, MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with the EcoYield.ai team. Pilot inquiries, partnerships, press.",
};

export default function ContactPage() {
  return (
    <main className="relative bg-brand-navy">
      <Navbar />

      <section className="pt-32 pb-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-sage to-brand-blue">
                Let&apos;s talk
              </span>
            </h1>
            <p className="text-brand-cream/60 text-lg max-w-2xl mx-auto">
              Pilot inquiries, partnerships, press, or just curious. We respond
              within 1 business day.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 space-y-4">
              <a
                href="mailto:hello@ecoyield.ai"
                className="block p-6 rounded-xl bg-brand-blue hover:bg-brand-sage transition-colors group"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-brand-navy/20">
                    <Mail className="w-6 h-6 text-brand-cream" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-brand-cream font-medium mb-1">Email us</h3>
                    <p className="text-brand-cream/90">hello@ecoyield.ai</p>
                    <p className="text-brand-cream/70 text-sm mt-2">
                      We&apos;re here to answer any questions you have.
                    </p>
                  </div>
                </div>
              </a>

              <div className="p-6 rounded-xl bg-brand-charcoal/40 border border-brand-charcoal/40">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-brand-sage/10">
                    <MessageCircle className="w-6 h-6 text-brand-sage" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-brand-sage font-medium mb-1">Quick response</h3>
                    <p className="text-brand-cream/60 text-sm">
                      We typically respond within 1 business day. For pilot
                      inquiries, please use the pilot application — it routes
                      to the right person faster.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="p-8 rounded-2xl bg-gradient-to-br from-brand-charcoal/20 to-brand-navy border border-brand-charcoal/50">
                <ContactForm variant="general" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
