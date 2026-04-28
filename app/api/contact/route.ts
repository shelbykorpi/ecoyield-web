import { NextResponse } from "next/server";

interface ContactPayload {
  name: string;
  email: string;
  company?: string;
  role?: string;
  facilityCount?: string;
  message?: string;
  variant?: "pilot" | "general";
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    if (!body.email || !body.name) {
      return NextResponse.json(
        { error: "Name and email are required" },
        { status: 400 }
      );
    }

    const webhook = process.env.PILOT_LEAD_WEBHOOK_URL;
    if (webhook) {
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "ecoyield-web",
          received_at: new Date().toISOString(),
          ...body,
        }),
      });
    } else {
      console.log("[contact] PILOT_LEAD_WEBHOOK_URL not set; logging payload only:", body);
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] Failed to process submission:", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
