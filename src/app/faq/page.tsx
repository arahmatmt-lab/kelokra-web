import React from "react";
import { getPublicCmsContent } from "@/lib/promo-db";
import { PublicShell } from "@/components/public/PublicShell";
import { FaqAccordionClient } from "@/components/public/FaqAccordionClient";
import { WhatsAppButton } from "@/components/public/WhatsAppButton";

export const dynamic = "force-dynamic";

export default async function FaqPage() {
  const cms = await getPublicCmsContent();

  return (
    <PublicShell cms={cms}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-10">
        <div className="space-y-3">
          <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-600">
            Pertanyaan yang Sering Diajukan
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F2933] dark:text-white">
            FAQ Seputar Sistem Kasir KELOKRA
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Temukan jawaban cepat tentang penggunaan, perangkat yang didukung, keamanan data, hingga proses pemesanan.
          </p>
        </div>

        <FaqAccordionClient items={cms.faqs} />

        <div className="p-6 rounded-3xl bg-[#0F2933] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-extrabold">
              Masih Ada Pertanyaan Lain?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Chat langsung ke WhatsApp resmi kami untuk jawaban cepat.
            </p>
          </div>
          <WhatsAppButton
            whatsapp={cms.whatsapp}
            label={cms.whatsapp.buttonLabels.feature}
            source="faq_page"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm shrink-0"
          />
        </div>
      </div>
    </PublicShell>
  );
}
