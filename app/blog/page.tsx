import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { listBlogPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Notes from the EcoYield.ai team — pre-symptomatic detection, autonomous controls, blockchain audit trails, and lessons from the field.",
};

export const dynamic = "force-dynamic";

export default async function BlogIndex() {
  const posts = listBlogPosts({ onlyPublished: true });

  return (
    <main className="relative bg-brand-navy">
      <Navbar />

      <section className="pt-32 pb-12">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-sage/10 text-brand-sage text-sm mb-6 border border-brand-sage/20">
            Insights
          </span>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-sage to-brand-blue">
              Notes from the field
            </span>
          </h1>
          <p className="text-brand-cream/60 text-lg max-w-2xl mx-auto">
            Lessons from running an autonomous operating system across live
            poultry facilities.
          </p>
        </div>
      </section>

      <section className="py-12 pb-24">
        <div className="container mx-auto px-4 max-w-4xl">
          {posts.length === 0 ? (
            <div className="p-10 text-center rounded-xl border border-brand-charcoal/40 bg-brand-charcoal/10">
              <p className="text-brand-cream/60 mb-2">No posts yet.</p>
              <p className="text-brand-cream/40 text-sm">
                We&apos;re publishing soon. Subscribe via{" "}
                <Link href="/contact" className="text-brand-sage hover:text-brand-blue">
                  contact
                </Link>{" "}
                if you want a heads-up.
              </p>
            </div>
          ) : (
            <ul className="space-y-4">
              {posts.map((p) => (
                <li
                  key={p.id}
                  className="group p-6 rounded-xl border border-brand-charcoal/40 bg-gradient-to-b from-brand-charcoal/15 to-transparent hover:border-brand-sage/40 transition-colors"
                >
                  <Link href={`/blog/${p.slug}`} className="block">
                    <div className="text-xs text-brand-sage/80 mb-2 tracking-widest uppercase">
                      {p.date}
                    </div>
                    <h2 className="text-xl md:text-2xl font-semibold text-brand-cream mb-2 group-hover:text-brand-sage transition-colors">
                      {p.title}
                    </h2>
                    {p.subtitle && (
                      <p className="text-brand-cream/55 mb-3">{p.subtitle}</p>
                    )}
                    <span className="inline-flex items-center gap-1 text-brand-sage text-sm">
                      Read <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
