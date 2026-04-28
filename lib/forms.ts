import { getDb, ContactSubmission } from "./db";

export function createContactSubmission(input: Omit<ContactSubmission, "id" | "read_at" | "created_at">) {
  const db = getDb();
  const result = db
    .prepare(
      `INSERT INTO ey_contact_submissions (variant, name, email, company, role, facility_count, message)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      input.variant,
      input.name,
      input.email,
      input.company ?? null,
      input.role ?? null,
      input.facility_count ?? null,
      input.message ?? null
    );
  return Number(result.lastInsertRowid);
}

export function listContactSubmissions(limit = 200): ContactSubmission[] {
  const db = getDb();
  return db
    .prepare("SELECT * FROM ey_contact_submissions ORDER BY id DESC LIMIT ?")
    .all(limit) as ContactSubmission[];
}

export function markSubmissionRead(id: number) {
  const db = getDb();
  db.prepare(
    "UPDATE ey_contact_submissions SET read_at = CURRENT_TIMESTAMP WHERE id = ?"
  ).run(id);
}

export function getOverviewCounts() {
  const db = getDb();
  const totalPosts = (db.prepare("SELECT COUNT(*) as c FROM ey_blog_posts").get() as { c: number }).c;
  const publishedPosts = (db.prepare("SELECT COUNT(*) as c FROM ey_blog_posts WHERE status = 'published'").get() as { c: number }).c;
  const totalSubmissions = (db.prepare("SELECT COUNT(*) as c FROM ey_contact_submissions").get() as { c: number }).c;
  const unreadSubmissions = (db.prepare("SELECT COUNT(*) as c FROM ey_contact_submissions WHERE read_at IS NULL").get() as { c: number }).c;
  return { totalPosts, publishedPosts, totalSubmissions, unreadSubmissions };
}
