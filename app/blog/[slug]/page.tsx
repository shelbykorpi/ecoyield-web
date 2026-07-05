import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { marked } from "marked";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SchemaScript from "@/components/SchemaScript";
import { getBlogPostBySlug } from "@/lib/blog";
import { articleGraph } from "@/lib/schema";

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
    alternates: { canonical: `/blog/${slug}` },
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
    <main className="relative bg-black">
      <SchemaScript
        data={articleGraph({
          title: post.title,
          description: post.subtitle,
          slug: post.slug,
          datePublished: post.date,
          dateModified: post.updated_at,
          image: post.cover_image,
        })}
      />
      <Navbar />

      <article className="pt-32 pb-24">
        <div className="container mx-auto px-4 max-w-3xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-eco-400/70 hover:text-eco-400 text-sm mb-8"
          >
            <ArrowLeft size={14} /> All posts
          </Link>

          <div className="text-xs text-eco-400/80 mb-3 tracking-widest uppercase">
            {post.date}
          </div>
          <h1 className="text-3xl md:text-5xl font-bold mb-4 text-white">
            {post.title}
          </h1>
          {post.subtitle && (
            <p className="text-xl text-white/60 mb-10 leading-relaxed">
              {post.subtitle}
            </p>
          )}

          {post.cover_image && (
            <img
              src={post.cover_image}
              alt={post.title}
              className="w-full rounded-xl border border-eco-900/40 mb-10"
            />
          )}

          <div
            className="prose prose-invert prose-eco max-w-none
                       prose-headings:text-eco-300 prose-headings:font-semibold
                       prose-a:text-eco-400 hover:prose-a:text-eco-300
                       prose-strong:text-white prose-code:text-eco-300
                       prose-blockquote:border-eco-500/40 prose-blockquote:text-white/70
                       text-white/75 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: html as string }}
          />
        </div>
      </article>

      <Footer />
    </main>
  );
}
