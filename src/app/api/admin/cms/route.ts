import crypto from "crypto";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { getPromoSessionFromRequest } from "@/lib/promo-auth";
import {
  appendActivityLog,
  getFullAdminState,
  isPromoCloudConfigured,
  saveCmsContent,
} from "@/lib/promo-db";
import type { PromoCmsContent } from "@/types/promo";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function nowStamp(): string {
  const d = new Date();
  return `${d.toLocaleDateString("id-ID", { timeZone: "Asia/Jakarta" })} ${d.toLocaleTimeString("id-ID", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  })}`;
}

export async function GET(req: NextRequest) {
  const session = getPromoSessionFromRequest(req);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const state = await getFullAdminState();
    return NextResponse.json({
      cloudConfigured: isPromoCloudConfigured(),
      session,
      state,
    });
  } catch (err) {
    console.error("CMS GET error:", err);
    return NextResponse.json(
      { error: "Gagal memuat data CMS." },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  const session = getPromoSessionFromRequest(req);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const cms = body.cms as PromoCmsContent | undefined;
    const sectionName =
      typeof body.sectionName === "string" && body.sectionName.trim()
        ? body.sectionName.trim()
        : "Konten Website";

    if (!cms || typeof cms !== "object") {
      return NextResponse.json(
        { error: "Payload CMS tidak valid." },
        { status: 400 }
      );
    }

    const saved = await saveCmsContent(cms);
    await appendActivityLog({
      id: `log-${crypto.randomUUID().slice(0, 8)}`,
      timestamp: nowStamp(),
      actor: session.name,
      action: "CMS_UPDATED",
      module: sectionName,
      details: `${session.name} (@${session.username}) menyimpan perubahan pada ${sectionName}.`,
    }).catch(() => {});

    revalidateTag("promo-cms");
    revalidatePath("/", "layout");

    return NextResponse.json({ success: true, cms: saved });
  } catch (err) {
    console.error("CMS PUT error:", err);
    return NextResponse.json(
      { error: "Gagal menyimpan perubahan CMS." },
      { status: 500 }
    );
  }
}
