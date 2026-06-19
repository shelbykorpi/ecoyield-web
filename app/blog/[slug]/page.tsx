import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { marked } from "marked";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getBlogPostBySlug } from "@/lib/blog";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post || post.status !== "published") return { title: "Post not found" };
  return {
    title: post.title,
    description: post.subtitle ?? undefined,
    openGraph: {
      title: post.title,
      description: post.subtitle ?? undefined,
      type: "article",
      images: post.cover_image ? [{ url: post.cover_image }] : undefined,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post || post.status !== "published") notFound();

  const html = post.content_md ? marked.parse(post.content_md) : "";

  return (
    <main className="relative bg-brand-navy">
      <Navbar />

      <article className="pt-32 pb-24">
        <div className="container mx-auto px-4 max-w-3xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-brand-sage/70 hover:text-brand-sage text-sm mb-8"
          >
            <ArrowLeft size={14} /> All posts
          </Link>

          <div className="text-xs text-brand-sage/80 mb-3 tracking-widest uppercase">
            {post.date}
          </div>
          <h1 className="text-3xl md:text-5xl font-bold mb-4 text-brand-cream">
            {post.title}
          </h1>
          {post.subtitle && (
            <p className="text-xl text-brand-cream/60 mb-10 leading-relaxed">
              {post.subtitle}
            </p>
          )}

          {post.cover_image && (
            <img
              src={post.cover_image}
              alt={post.title}
              className="w-full rounded-xl border border-brand-charcoal/40 mb-10"
            />
          )}

          <div
            className="prose prose-invert max-w-none
                       prose-headings:text-brand-sage prose-headings:font-semibold
                       prose-a:text-brand-sage hover:prose-a:text-brand-blue
                       prose-strong:text-brand-cream prose-code:text-brand-sage
                       prose-blockquote:border-brand-sage/40 prose-blockquote:text-brand-cream/70
                       text-brand-cream/75 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: html as string }}
          />
        </div>
      </article>

      <Footer />
    </main>
  );
}
