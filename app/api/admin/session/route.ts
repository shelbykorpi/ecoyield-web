import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE, getSession } from "@/lib/admin";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const token = request.cookies.get(ADMIN_COOKIE)?.value;
  const session = getSession(token);
  if (!session) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
  return NextResponse.json({ authenticated: true, admin: session.admin });
}
