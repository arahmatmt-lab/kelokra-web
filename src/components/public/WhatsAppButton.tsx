"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import type { WhatsAppSettings } from "@/types/promo";
import { buildWhatsAppOrderUrl, trackWaClickClient } from "@/lib/wa-helper";

interface WhatsAppButtonProps {
  whatsapp: WhatsAppSettings;
  label?: string;
  packageName?: string;
  source?: string;
  className?: string;
  children?: React.ReactNode;
}

export function WhatsAppButton({
  whatsapp,
  label,
  packageName,
  source = "cta",
  className = "",
  children,
}: WhatsAppButtonProps) {
  if (!whatsapp.enabled) return null;

  const href = buildWhatsAppOrderUrl(whatsapp, packageName);
  const text = label || whatsapp.buttonLabels.navbar || "Order Sekarang";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWaClickClient(source)}
      className={
        className ||
        "inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm shadow-sm transition"
      }
    >
      <MessageCircle className="w-4 h-4 shrink-0" />
      <span>{children || text}</span>
    </a>
  );
}
