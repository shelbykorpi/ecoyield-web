import { NextRequest, NextResponse } from "next/server";
import { createContactSubmission } from "@/lib/forms";

export const runtime = "nodejs";

interface ContactPayload {
  name: string;
  email: string;
  company?: string;
  role?: string;
  facilityCount?: string;
  message?: string;
  variant?: "pilot" | "general";
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as ContactPayload;

    if (!body.email || !body.name) {
      return NextResponse.json({ error: "Name and email are required" }, { status: 400 });
    }

    createContactSubmission({
      variant: body.variant === "pilot" ? "pilot" : "general",
      name: body.name,
      email: body.email,
      company: body.company ?? null,
      role: body.role ?? null,
      facility_count: body.facilityCount ?? null,
      message: body.message ?? null,
    });

    const webhook = process.env.PILOT_LEAD_WEBHOOK_URL;
    if (webhook) {
      try {
        await fetch(webhook, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            source: "ecoyield-web",
            received_at: new Date().toISOString(),
            ...body,
          }),
        });
      } catch (e) {
        console.warn("[contact] webhook delivery failed:", e);
      }
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] failed to process submission:", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
