import bcrypt from "bcryptjs";
import { randomBytes } from "crypto";
import { cookies } from "next/headers";
import { AdminUserRow, getDb } from "./db";

export const ADMIN_COOKIE = "ey_admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

const DEFAULT_ADMIN_USERNAME = process.env.EY_ADMIN_USERNAME ?? "admin";
const DEFAULT_ADMIN_EMAIL = process.env.EY_ADMIN_EMAIL ?? "admin@ecoyield.ai";
const DEFAULT_ADMIN_PASSWORD = process.env.EY_ADMIN_PASSWORD ?? "ChangeMe123!";

export type AdminUser = Omit<AdminUserRow, "password_hash">;

export async function ensureDefaultAdmin() {
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM ey_admin_users LIMIT 1")
    .get() as AdminUserRow | undefined;

  if (row) return;

  const passwordHash = await bcrypt.hash(DEFAULT_ADMIN_PASSWORD, 10);
  db.prepare(
    "INSERT INTO ey_admin_users (username, email, password_hash) VALUES (?, ?, ?)"
  ).run(DEFAULT_ADMIN_USERNAME, DEFAULT_ADMIN_EMAIL, passwordHash);
}

export async function verifyAdminCredentials(
  identifier: string,
  password: string
): Promise<AdminUser | null> {
  const db = getDb();
  const row = db
    .prepare(
      "SELECT * FROM ey_admin_users WHERE LOWER(username) = LOWER(?) OR LOWER(email) = LOWER(?) LIMIT 1"
    )
    .get(identifier, identifier) as AdminUserRow | undefined;

  if (!row) return null;
  const ok = await bcrypt.compare(password, row.password_hash);
  if (!ok) return null;
  return {
    id: row.id,
    username: row.username,
    email: row.email,
    created_at: row.created_at,
  };
}

export function createSession(adminId: number) {
  const db = getDb();
  const token = randomBytes(24).toString("hex");
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS).toISOString();
  db.prepare(
    "INSERT INTO ey_admin_sessions (token, admin_id, expires_at) VALUES (?, ?, ?)"
  ).run(token, adminId, expiresAt);
  return { token, expiresAt };
}

export function destroySession(token: string) {
  const db = getDb();
  db.prepare("DELETE FROM ey_admin_sessions WHERE token = ?").run(token);
}

type SessionRow = {
  token: string;
  expires_at: string;
  admin_id: number;
  username: string;
  email: string;
  created_at: string;
};

export function getSession(
  token: string | undefined
): { token: string; admin: AdminUser } | null {
  if (!token) return null;
  const db = getDb();
  const row = db
    .prepare(
      `SELECT s.token, s.expires_at, u.id as admin_id, u.username, u.email, u.created_at
       FROM ey_admin_sessions s
       JOIN ey_admin_users u ON s.admin_id = u.id
       WHERE s.token = ?`
    )
    .get(token) as SessionRow | undefined;

  if (!row) return null;
  if (new Date(row.expires_at).getTime() < Date.now()) {
    destroySession(token);
    return null;
  }
  return {
    token: row.token,
    admin: {
      id: row.admin_id,
      username: row.username,
      email: row.email,
      created_at: row.created_at,
    },
  };
}

export async function getCurrentAdmin(): Promise<AdminUser | null> {
  const c = await cookies();
  const token = c.get(ADMIN_COOKIE)?.value;
  return getSession(token)?.admin ?? null;
}

export async function updateAdminPassword(adminId: number, newPassword: string) {
  const db = getDb();
  const passwordHash = await bcrypt.hash(newPassword, 10);
  db.prepare("UPDATE ey_admin_users SET password_hash = ? WHERE id = ?").run(
    passwordHash,
    adminId
  );
}

export function updateAdminProfile(
  adminId: number,
  updates: { username?: string; email?: string }
) {
  const db = getDb();
  if (updates.username) {
    db.prepare("UPDATE ey_admin_users SET username = ? WHERE id = ?").run(
      updates.username,
      adminId
    );
  }
  if (updates.email) {
    db.prepare("UPDATE ey_admin_users SET email = ? WHERE id = ?").run(
      updates.email,
      adminId
    );
  }
}
