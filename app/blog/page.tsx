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
  alternates: { canonical: "/blog" },
};

export const dynamic = "force-dynamic";

export default async function BlogIndex() {
  const posts = listBlogPosts({ onlyPublished: true });

  return (
    <main className="relative bg-black">
      <Navbar />

      <section className="pt-32 pb-12">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-eco-500/10 text-eco-300 text-sm mb-6 border border-eco-500/20">
            Insights
          </span>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-eco-300 to-eco-500">
              Notes from the field
            </span>
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Lessons from running an autonomous operating system across live
            poultry facilities.
          </p>
        </div>
      </section>

      <section className="py-12 pb-24">
        <div className="container mx-auto px-4 max-w-4xl">
          {posts.length === 0 ? (
            <div className="p-10 text-center rounded-xl border border-eco-900/40 bg-eco-900/10">
              <p className="text-white/60 mb-2">No posts yet.</p>
              <p className="text-white/40 text-sm">
                We&apos;re publishing soon. Subscribe via{" "}
                <Link href="/contact" className="text-eco-400 hover:text-eco-300">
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
                  className="group p-6 rounded-xl border border-eco-900/40 bg-gradient-to-b from-eco-900/15 to-transparent hover:border-eco-500/40 transition-colors"
                >
                  <Link href={`/blog/${p.slug}`} className="block">
                    <div className="text-xs text-eco-400/80 mb-2 tracking-widest uppercase">
                      {p.date}
                    </div>
                    <h2 className="text-xl md:text-2xl font-semibold text-white mb-2 group-hover:text-eco-300 transition-colors">
                      {p.title}
                    </h2>
                    {p.subtitle && (
                      <p className="text-white/55 mb-3">{p.subtitle}</p>
                    )}
                    <span className="inline-flex items-center gap-1 text-eco-400 text-sm">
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
