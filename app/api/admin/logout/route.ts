import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE, destroySession } from "@/lib/admin";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const token = request.cookies.get(ADMIN_COOKIE)?.value;
  if (token) destroySession(token);
  const response = NextResponse.json({ success: true });
  response.cookies.set(ADMIN_COOKIE, "", { path: "/", maxAge: 0 });
  return response;
}
