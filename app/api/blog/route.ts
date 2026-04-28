import { NextResponse } from "next/server";
import { listBlogPosts } from "@/lib/blog";

export const runtime = "nodejs";

export async function GET() {
  return NextResponse.json({
    posts: listBlogPosts({ onlyPublished: true }).map((p) => ({
      slug: p.slug,
      title: p.title,
      subtitle: p.subtitle,
      date: p.date,
      cover_image: p.cover_image,
    })),
  });
}
