import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { addNewsletterSubscriber } from "@/lib/promo-db";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email =
      typeof body.email === "string" ? body.email.trim().toLowerCase() : "";

    if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) {
      return NextResponse.json(
        { error: "Format email tidak valid." },
        { status: 400 }
      );
    }

    await addNewsletterSubscriber({
      id: `sub-${crypto.randomUUID().slice(0, 8)}`,
      email,
      createdAt: new Date().toISOString(),
    });

    return NextResponse.json({
      success: true,
      message: "Terima kasih! Email Anda telah terdaftar.",
    });
  } catch {
    return NextResponse.json(
      { error: "Gagal mendaftarkan email." },
      { status: 500 }
    );
  }
}
