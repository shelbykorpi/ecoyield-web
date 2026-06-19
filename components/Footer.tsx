import Link from "next/link";
import { Linkedin, Mail } from "lucide-react";
import { FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="relative w-full bg-brand-navy overflow-hidden border-t border-brand-charcoal/40">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-[10%] w-[500px] h-[500px] rounded-full bg-gradient-to-r from-brand-charcoal/15 to-brand-sage/10 blur-[128px] animate-blob" />
        <div className="absolute -top-[10%] right-1/3 w-[400px] h-[400px] rounded-full bg-gradient-to-l from-brand-blue/10 to-brand-sage/10 blur-[96px] animate-blob animation-delay-2000" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-2">
              <Link href="/" className="inline-block">
                <span className="text-brand-sage font-semibold tracking-wider text-xl">
                  EcoYield<span className="text-brand-cream/80">.ai</span>
                </span>
              </Link>
              <p className="mt-3 text-brand-cream/50 max-w-sm text-sm">
                The key to trusted, intelligent, accountable infrastructure.
              </p>
            </div>
            <div>
              <h4 className="text-brand-sage text-sm font-semibold tracking-widest mb-3">
                PRODUCT
              </h4>
              <ul className="space-y-2 text-sm text-brand-cream/60">
                <li><Link href="/platform" className="hover:text-brand-sage transition-colors">Platform</Link></li>
                <li><Link href="/use-cases" className="hover:text-brand-sage transition-colors">Use cases</Link></li>
                <li><Link href="/security" className="hover:text-brand-sage transition-colors">Security</Link></li>
                <li><Link href="/pilot" className="hover:text-brand-sage transition-colors">Pilot program</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-brand-sage text-sm font-semibold tracking-widest mb-3">
                COMPANY
              </h4>
              <ul className="space-y-2 text-sm text-brand-cream/60">
                <li><Link href="/about" className="hover:text-brand-sage transition-colors">About</Link></li>
                <li><Link href="/blog" className="hover:text-brand-sage transition-colors">Blog</Link></li>
                <li><Link href="/contact" className="hover:text-brand-sage transition-colors">Contact</Link></li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-brand-charcoal/40 gap-4">
            <div className="text-xs text-brand-cream/40">
              © {new Date().getFullYear()} EcoYield.ai. All rights reserved.
            </div>
            <div className="flex items-center gap-5">
              <a
                href="mailto:hello@ecoyield.ai"
                className="text-brand-sage/60 hover:text-brand-sage transition-colors"
                aria-label="Email EcoYield"
              >
                <Mail className="w-5 h-5" />
              </a>
              <a
                href="https://x.com/ecoyieldai"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="EcoYield on X"
                className="text-brand-sage/60 hover:text-brand-sage transition-colors"
              >
                <FaXTwitter className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/company/ecoyield-ai"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="EcoYield on LinkedIn"
                className="text-brand-sage/60 hover:text-brand-sage transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
