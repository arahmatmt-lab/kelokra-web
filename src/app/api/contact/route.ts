import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { createContactMessage } from "@/lib/promo-db";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const replyContact =
      typeof body.replyContact === "string" ? body.replyContact.trim() : "";
    const subject = typeof body.subject === "string" ? body.subject.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!name || !replyContact || !subject || !message) {
      return NextResponse.json(
        { error: "Nama, kontak balasan, subjek, dan pesan wajib diisi." },
        { status: 400 }
      );
    }

    if (name.length > 120 || subject.length > 200 || message.length > 3000) {
      return NextResponse.json(
        { error: "Panjang teks melebihi batas yang diizinkan." },
        { status: 400 }
      );
    }

    await createContactMessage({
      id: `msg-${crypto.randomUUID().slice(0, 8)}`,
      name,
      replyContact,
      subject,
      message,
      status: "BARU",
      createdAt: new Date().toISOString(),
    });

    return NextResponse.json({
      success: true,
      message: "Pesan Anda berhasil terkirim ke tim KELOKRA.",
    });
  } catch (err) {
    console.error("Contact POST error:", err);
    return NextResponse.json(
      { error: "Gagal mengirim pesan. Coba lagi." },
      { status: 500 }
    );
  }
}
