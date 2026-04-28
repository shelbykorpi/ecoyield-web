import { getDb, BlogPost } from "./db";

export function listBlogPosts(opts: { onlyPublished?: boolean } = {}): BlogPost[] {
  const db = getDb();
  const sql = opts.onlyPublished
    ? "SELECT * FROM ey_blog_posts WHERE status = 'published' ORDER BY date DESC, id DESC"
    : "SELECT * FROM ey_blog_posts ORDER BY date DESC, id DESC";
  return db.prepare(sql).all() as BlogPost[];
}

export function getBlogPostBySlug(slug: string): BlogPost | null {
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM ey_blog_posts WHERE slug = ?")
    .get(slug) as BlogPost | undefined;
  return row ?? null;
}

export function getBlogPostById(id: number): BlogPost | null {
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM ey_blog_posts WHERE id = ?")
    .get(id) as BlogPost | undefined;
  return row ?? null;
}

export function createBlogPost(input: Omit<BlogPost, "id" | "created_at" | "updated_at">) {
  const db = getDb();
  const result = db
    .prepare(
      `INSERT INTO ey_blog_posts (title, slug, date, subtitle, cover_image, content_md, status)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      input.title,
      input.slug,
      input.date,
      input.subtitle ?? null,
      input.cover_image ?? null,
      input.content_md ?? null,
      input.status
    );
  return Number(result.lastInsertRowid);
}

export function updateBlogPost(id: number, input: Partial<Omit<BlogPost, "id" | "created_at" | "updated_at">>) {
  const db = getDb();
  const fields: string[] = [];
  const values: (string | null)[] = [];
  if (input.title !== undefined) { fields.push("title = ?"); values.push(input.title); }
  if (input.slug !== undefined) { fields.push("slug = ?"); values.push(input.slug); }
  if (input.date !== undefined) { fields.push("date = ?"); values.push(input.date); }
  if (input.subtitle !== undefined) { fields.push("subtitle = ?"); values.push(input.subtitle ?? null); }
  if (input.cover_image !== undefined) { fields.push("cover_image = ?"); values.push(input.cover_image ?? null); }
  if (input.content_md !== undefined) { fields.push("content_md = ?"); values.push(input.content_md ?? null); }
  if (input.status !== undefined) { fields.push("status = ?"); values.push(input.status); }
  if (!fields.length) return;
  fields.push("updated_at = CURRENT_TIMESTAMP");
  db.prepare(`UPDATE ey_blog_posts SET ${fields.join(", ")} WHERE id = ?`).run(...values, id);
}

export function deleteBlogPost(id: number) {
  const db = getDb();
  db.prepare("DELETE FROM ey_blog_posts WHERE id = ?").run(id);
}

export function slugify(s: string): string {
  return s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");
}
