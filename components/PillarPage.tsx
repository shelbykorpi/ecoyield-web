import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import SchemaScript from "@/components/SchemaScript";
import { getPillar } from "@/lib/pillars";
import { faqGraph, pillarGraph, type Crumb } from "@/lib/schema";
import { SITE_NAME, SITE_URL } from "@/lib/site";

/** Build page metadata for a pillar from its data. */
export function pillarMetadata(slug: string): Metadata {
  const p = getPillar(slug);
  if (!p) return {};
  const url = `${SITE_URL}/${p.slug}`;
  return {
    title: p.metaTitle.replace(` | ${SITE_NAME}`, ""),
    description: p.metaDescription,
    keywords: p.keywords,
    alternates: { canonical: `/${p.slug}` },
    openGraph: {
      title: p.metaTitle,
      description: p.metaDescription,
      url,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: p.metaTitle,
      description: p.metaDescription,
    },
  };
}

export default function PillarPage({ slug }: { slug: string }) {
  const p = getPillar(slug);
  if (!p) return null;

  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    { name: p.title, path: `/${p.slug}` },
  ];

  return (
    <main className="relative bg-black">
      <SchemaScript
        data={[
          pillarGraph(
            { name: p.title, slug: p.slug, definition: p.definition },
            crumbs
          ),
          faqGraph(p.faqs),
        ]}
      />
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <nav
            aria-label="Breadcrumb"
            className="text-xs text-eco-400/60 mb-6 tracking-widest uppercase"
          >
            <Link href="/" className="hover:text-eco-300">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-white/50">{p.title}</span>
          </nav>

          <span className="inline-block px-4 py-1.5 rounded-full bg-eco-500/10 text-eco-300 text-sm mb-6 border border-eco-500/20">
            {p.eyebrow}
          </span>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-eco-300 to-eco-500">
              {p.title}
            </span>
          </h1>
          {/* Extraction-friendly definition sentence for snippets and AI answers */}
          <p className="text-white/80 text-xl leading-relaxed border-l-2 border-eco-500/50 pl-5">
            {p.definition}
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="pb-8">
        <div className="container mx-auto px-4 max-w-3xl space-y-6 text-white/70 text-lg leading-relaxed">
          {p.intro.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </section>

      {/* Sections */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-3xl space-y-12">
          {p.sections.map((s) => (
            <div key={s.heading}>
              <h2 className="text-2xl md:text-3xl font-bold text-eco-300 mb-4">
                {s.heading}
              </h2>
              <div className="space-y-4 text-white/70 text-lg leading-relaxed">
                {s.body.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              {s.bullets && (
                <ul className="mt-5 space-y-2.5">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-white/75">
                      <Check className="w-5 h-5 text-eco-400 flex-shrink-0 mt-0.5" strokeWidth={2} />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* FAQ (visible + FAQPage schema) */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">
            Frequently asked questions
          </h2>
          <div className="space-y-6">
            {p.faqs.map((f) => (
              <div
                key={f.question}
                className="p-6 rounded-xl border border-eco-900/40 bg-eco-900/10"
              >
                <h3 className="text-lg font-semibold text-eco-200 mb-2">
                  {f.question}
                </h3>
                <p className="text-white/65 leading-relaxed">{f.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Internal links to related pillars */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-xl font-semibold text-white/80 mb-6">
            Explore the intelligence stack
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {p.related.map((r) => (
              <Link
                key={r.href}
                href={r.href}
                className="group p-6 rounded-xl border border-eco-900/40 bg-gradient-to-b from-eco-900/15 to-transparent hover:border-eco-500/40 transition-colors"
              >
                <div className="flex items-center gap-1.5 text-eco-300 font-semibold mb-2">
                  {r.label}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
                <p className="text-white/55 text-sm leading-relaxed">{r.blurb}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection title={p.cta.title} subtitle={p.cta.subtitle} />
      <Footer />
    </main>
  );
}
