import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { PILLAR_SLUGS } from "@/lib/pillars";
import { listBlogPosts } from "@/lib/blog";

// Read from the DB at request time; blog is dynamic.
export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const core: { path: string; priority: number; freq: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
    { path: "", priority: 1.0, freq: "weekly" },
    { path: "/platform", priority: 0.9, freq: "monthly" },
    { path: "/use-cases", priority: 0.8, freq: "monthly" },
    { path: "/security", priority: 0.7, freq: "monthly" },
    { path: "/pilot", priority: 0.9, freq: "monthly" },
    { path: "/about", priority: 0.7, freq: "monthly" },
    { path: "/blog", priority: 0.7, freq: "weekly" },
    { path: "/contact", priority: 0.6, freq: "yearly" },
  ];

  // Topical-authority pillar pages — high priority for entity/topic ranking.
  const pillars = PILLAR_SLUGS.map((slug) => ({
    path: `/${slug}`,
    priority: 0.9,
    freq: "monthly" as const,
  }));

  const staticEntries: MetadataRoute.Sitemap = [...core, ...pillars].map((e) => ({
    url: `${SITE_URL}${e.path}`,
    lastModified: now,
    changeFrequency: e.freq,
    priority: e.priority,
  }));

  // Published blog posts.
  let postEntries: MetadataRoute.Sitemap = [];
  try {
    postEntries = listBlogPosts({ onlyPublished: true }).map((p) => ({
      url: `${SITE_URL}/blog/${p.slug}`,
      lastModified: p.updated_at ? new Date(p.updated_at) : now,
      changeFrequency: "monthly",
      priority: 0.6,
    }));
  } catch {
    // DB unavailable (e.g. during build) — ship the static map only.
    postEntries = [];
  }

  return [...staticEntries, ...postEntries];
}
