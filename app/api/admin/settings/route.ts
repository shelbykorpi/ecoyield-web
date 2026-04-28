import { NextRequest, NextResponse } from "next/server";
import { getCurrentAdmin, updateAdminPassword, updateAdminProfile } from "@/lib/admin";

export const runtime = "nodejs";

export async function PUT(req: NextRequest) {
  const admin = await getCurrentAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();

  if (body.username || body.email) {
    updateAdminProfile(admin.id, {
      username: body.username,
      email: body.email,
    });
  }

  if (body.password) {
    if (typeof body.password !== "string" || body.password.length < 8) {
      return NextResponse.json({ error: "Password must be ≥ 8 characters" }, { status: 400 });
    }
    await updateAdminPassword(admin.id, body.password);
  }

  return NextResponse.json({ success: true });
}
