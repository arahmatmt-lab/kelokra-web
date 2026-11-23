import { NextRequest, NextResponse } from "next/server";
import { recordAnalyticsEvent } from "@/lib/promo-db";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const event =
      body.event === "whatsapp_click" ? "whatsapp_click" : "page_view";
    await recordAnalyticsEvent(event);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false });
  }
}
