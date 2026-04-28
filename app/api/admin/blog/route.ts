import { NextRequest, NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/admin";
import { createBlogPost, listBlogPosts, slugify } from "@/lib/blog";

export const runtime = "nodejs";

export async function GET() {
  const admin = await getCurrentAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ posts: listBlogPosts() });
}

export async function POST(request: NextRequest) {
  const admin = await getCurrentAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const body = await request.json();
    const title = String(body.title ?? "").trim();
    if (!title) return NextResponse.json({ error: "Title required" }, { status: 400 });
    const slug = (body.slug && String(body.slug).trim()) || slugify(title);
    const id = createBlogPost({
      title,
      slug,
      date: body.date ?? new Date().toISOString().slice(0, 10),
      subtitle: body.subtitle ?? null,
      cover_image: body.cover_image ?? null,
      content_md: body.content_md ?? null,
      status: body.status === "published" ? "published" : "draft",
    });
    return NextResponse.json({ id });
  } catch (e) {
    console.error("[admin/blog POST] error:", e);
    return NextResponse.json({ error: "Failed to create post" }, { status: 500 });
  }
}
