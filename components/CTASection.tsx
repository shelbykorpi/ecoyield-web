import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CTASectionProps {
  title?: string;
  subtitle?: string;
  buttonText?: string;
  buttonHref?: string;
}

export default function CTASection({
  title = "Ready to operate autonomously?",
  subtitle = "Talk to us about a pilot at your facility. We're working with leading operators across cage-free, organic, and layer-hen operations.",
  buttonText = "Apply to Pilot",
  buttonHref = "/pilot",
}: CTASectionProps) {
  return (
    <section className="relative w-full py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center p-10 md:p-16 rounded-2xl bg-gradient-to-br from-brand-charcoal/30 via-brand-charcoal/10 to-brand-navy border border-brand-sage/20">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-sage to-brand-blue">
              {title}
            </span>
          </h2>
          <p className="text-brand-cream/60 text-lg mb-8 max-w-2xl mx-auto">
            {subtitle}
          </p>
          <Link
            href={buttonHref}
            className="group inline-flex items-center gap-2 px-8 py-4 bg-brand-blue text-brand-cream rounded-lg hover:bg-brand-sage transition-all duration-300 font-medium tracking-wide"
          >
            {buttonText}
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
