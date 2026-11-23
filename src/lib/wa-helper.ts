import type { WhatsAppSettings } from "@/types/promo";

export function normalizeWaDigits(raw: string): string {
  let digits = String(raw || "").replace(/\D/g, "");
  if (digits.startsWith("0")) {
    digits = `62${digits.slice(1)}`;
  }
  return digits || "6285182054649";
}

export function buildWhatsAppOrderUrl(
  wa: WhatsAppSettings,
  packageName?: string
): string {
  const digits = normalizeWaDigits(wa.phoneDigits || wa.phoneDisplay);
  const template = packageName
    ? (wa.packageMessageTemplate || "").replace(/\{paket\}/gi, packageName)
    : wa.generalMessage || "";
  const encoded = encodeURIComponent(template.trim());
  return encoded
    ? `https://wa.me/${digits}?text=${encoded}`
    : `https://wa.me/${digits}`;
}

export function trackWaClickClient(source: string) {
  try {
    const payload = JSON.stringify({ event: "whatsapp_click", source });
    if (typeof navigator !== "undefined" && navigator.sendBeacon) {
      const blob = new Blob([payload], { type: "application/json" });
      navigator.sendBeacon("/api/analytics", blob);
    } else {
      fetch("/api/analytics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        keepalive: true,
      }).catch(() => {});
    }
  } catch {
    // Non-blocking analytics
  }
}
