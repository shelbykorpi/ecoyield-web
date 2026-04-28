import Database from "better-sqlite3";
import fs from "fs";
import path from "path";

let db: Database.Database | null = null;

const DATA_FILE = "ecoyield.db";

const SCHEMA = `
CREATE TABLE IF NOT EXISTS ey_admin_users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  email TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS ey_admin_sessions (
  token TEXT PRIMARY KEY,
  admin_id INTEGER NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  expires_at DATETIME NOT NULL,
  FOREIGN KEY (admin_id) REFERENCES ey_admin_users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS ey_blog_posts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  date TEXT NOT NULL,
  subtitle TEXT,
  cover_image TEXT,
  content_md TEXT,
  status TEXT NOT NULL DEFAULT 'draft',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS ey_contact_submissions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  variant TEXT NOT NULL DEFAULT 'general',
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT,
  role TEXT,
  facility_count TEXT,
  message TEXT,
  read_at DATETIME,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS ey_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
`;

function ensureDir(dir: string) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

export function getDb() {
  if (db) return db;

  const isServerless = Boolean(
    process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME
  );
  const dataDir = isServerless ? "/tmp" : path.join(process.cwd(), "data");
  ensureDir(dataDir);
  const dbPath = path.join(dataDir, DATA_FILE);

  db = new Database(dbPath);
  db.pragma("journal_mode = WAL");
  db.exec(SCHEMA);
  return db;
}

export type AdminUserRow = {
  id: number;
  username: string;
  email: string;
  password_hash: string;
  created_at: string;
};

export type BlogPost = {
  id?: number;
  title: string;
  slug: string;
  date: string;
  subtitle?: string | null;
  cover_image?: string | null;
  content_md?: string | null;
  status: "draft" | "published";
  created_at?: string;
  updated_at?: string;
};

export type ContactSubmission = {
  id?: number;
  variant: "pilot" | "general";
  name: string;
  email: string;
  company?: string | null;
  role?: string | null;
  facility_count?: string | null;
  message?: string | null;
  read_at?: string | null;
  created_at?: string;
};
