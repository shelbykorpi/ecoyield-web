import Link from "next/link";
import { Linkedin, Mail } from "lucide-react";
import { FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="relative w-full bg-black overflow-hidden border-t border-eco-900/40">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-[10%] w-[500px] h-[500px] rounded-full bg-gradient-to-r from-eco-700/10 to-eco-500/10 blur-[128px] animate-blob" />
        <div className="absolute -top-[10%] right-1/3 w-[400px] h-[400px] rounded-full bg-gradient-to-l from-eco-600/10 to-eco-400/10 blur-[96px] animate-blob animation-delay-2000" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
            <div className="col-span-2">
              <Link href="/" className="inline-block">
                <span className="text-eco-400 font-semibold tracking-wider text-xl">
                  EcoYield<span className="text-white/80">.ai</span>
                </span>
              </Link>
              <p className="mt-3 text-white/50 max-w-sm text-sm">
                Trusted Intelligence Infrastructure for commercial poultry.
                Sense · Predict · Act · Verify.
              </p>
            </div>
            <div>
              <h4 className="text-eco-300 text-sm font-semibold tracking-widest mb-3">
                INTELLIGENCE
              </h4>
              <ul className="space-y-2 text-sm text-white/60">
                <li><Link href="/spav-architecture" className="hover:text-eco-300 transition-colors">SPAV Architecture</Link></li>
                <li><Link href="/intelligence-hub" className="hover:text-eco-300 transition-colors">Intelligence Hub</Link></li>
                <li><Link href="/barn-intelligence" className="hover:text-eco-300 transition-colors">Barn Intelligence</Link></li>
                <li><Link href="/commercial-poultry-ai" className="hover:text-eco-300 transition-colors">Commercial Poultry AI</Link></li>
                <li><Link href="/ai-accountability" className="hover:text-eco-300 transition-colors">AI Accountability</Link></li>
                <li><Link href="/trusted-intelligence-infrastructure" className="hover:text-eco-300 transition-colors">Trusted Intelligence Infrastructure</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-eco-300 text-sm font-semibold tracking-widest mb-3">
                PLATFORM
              </h4>
              <ul className="space-y-2 text-sm text-white/60">
                <li><Link href="/platform" className="hover:text-eco-300 transition-colors">Platform</Link></li>
                <li><Link href="/use-cases" className="hover:text-eco-300 transition-colors">Use cases</Link></li>
                <li><Link href="/security" className="hover:text-eco-300 transition-colors">Security</Link></li>
                <li><Link href="/pilot" className="hover:text-eco-300 transition-colors">Pilot program</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-eco-300 text-sm font-semibold tracking-widest mb-3">
                COMPANY
              </h4>
              <ul className="space-y-2 text-sm text-white/60">
                <li><Link href="/about" className="hover:text-eco-300 transition-colors">About</Link></li>
                <li><Link href="/blog" className="hover:text-eco-300 transition-colors">Blog</Link></li>
                <li><Link href="/contact" className="hover:text-eco-300 transition-colors">Contact</Link></li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-eco-900/40 gap-4">
            <div className="text-xs text-white/40">
              © {new Date().getFullYear()} EcoYield.ai. All rights reserved.
            </div>
            <div className="flex items-center gap-5">
              <a
                href="mailto:hello@ecoyield.ai"
                className="text-eco-300/60 hover:text-eco-300 transition-colors"
                aria-label="Email EcoYield"
              >
                <Mail className="w-5 h-5" />
              </a>
              <a
                href="https://x.com/ecoyieldai"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="EcoYield on X"
                className="text-eco-300/60 hover:text-eco-300 transition-colors"
              >
                <FaXTwitter className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/company/ecoyield-ai"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="EcoYield on LinkedIn"
                className="text-eco-300/60 hover:text-eco-300 transition-colors"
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
