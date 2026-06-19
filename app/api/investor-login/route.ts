import { NextRequest, NextResponse } from "next/server";

export const runtime = "edge";

const COOKIE_NAME = "ey_investor_session";

async function computeToken(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const secret = process.env.INVESTOR_COOKIE_SECRET ?? "ecoyield-investor-v1";
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, encoder.encode(password));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function POST(request: NextRequest) {
  const investorPassword = process.env.INVESTOR_PASSWORD;
  if (!investorPassword) {
    return NextResponse.json({ error: "Password protection is not configured" }, { status: 503 });
  }

  const body = await request.json().catch(() => ({}));
  const { password } = body as { password?: string };

  if (!password || password !== investorPassword) {
    return NextResponse.json({ error: "Incorrect password" }, { status: 401 });
  }

  const token = await computeToken(investorPassword);
  const response = NextResponse.json({ success: true });
  response.cookies.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 30, // 30 days
    path: "/",
  });
  return response;
}
