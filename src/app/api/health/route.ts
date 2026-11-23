import { NextResponse } from "next/server";
import { getPublicCmsContent, isPromoCloudConfigured } from "@/lib/promo-db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const cloudConfigured = isPromoCloudConfigured();
  let ok = true;
  try {
    await getPublicCmsContent();
  } catch {
    ok = false;
  }

  return NextResponse.json({
    status: ok ? "ok" : "degraded",
    service: "KELOKRA Promo & Super Admin CMS",
    cloudConfigured,
    timestamp: new Date().toISOString(),
  });
}
