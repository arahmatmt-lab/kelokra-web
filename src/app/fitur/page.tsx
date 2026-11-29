import React from "react";
import { getPublicCmsContent } from "@/lib/promo-db";
import { PublicShell } from "@/components/public/PublicShell";
import { DynamicIcon } from "@/components/DynamicIcon";
import { WhatsAppButton } from "@/components/public/WhatsAppButton";
import { KelokraWashShowcase } from "@/components/public/KelokraWashShowcase";

export const revalidate = 60;

export default async function FiturPage() {
  const cms = await getPublicCmsContent();
  const activeFeatures = cms.features
    .filter((f) => f.active)
    .sort((a, b) => a.order - b.order);

  return (
    <PublicShell cms={cms}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-10">
        <div className="max-w-3xl space-y-3">
          <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-600">
            Fitur Sistem KELOKRA POS &amp; KELOKRA WASH
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F2933] dark:text-white">
            Kemampuan Lengkap untuk Toko, Usaha Jasa &amp; Laundry Modern
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Seluruh modul di bawah ini merupakan fitur nyata yang berjalan pada aplikasi <b>KELOKRA POS</b> dan <b>KELOKRA WASH (Khusus Laundry)</b> serta dapat digunakan dari Laptop maupun Smartphone.
          </p>
        </div>

        <KelokraWashShowcase whatsapp={cms.whatsapp} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeFeatures.map((feat) => (
            <div
              key={feat.id}
              className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs hover:border-emerald-400 transition space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <DynamicIcon name={feat.icon} className="w-5 h-5" />
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-[11px] font-bold text-slate-600 dark:text-slate-300">
                  {feat.category}
                </span>
              </div>
              <h2 className="text-lg font-extrabold text-[#0F2933] dark:text-white">
                {feat.title}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {feat.description}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-3xl bg-emerald-50 dark:bg-[#0F2933] border border-emerald-200 dark:border-slate-700 p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="space-y-1">
            <h2 className="text-xl font-extrabold text-[#0F2933] dark:text-white">
              Ingin Konsultasi Apakah KELOKRA Cocok untuk Usaha Anda?
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Hubungi admin kami langsung lewat WhatsApp untuk tanya fitur atau demo akun.
            </p>
          </div>
          <WhatsAppButton
            whatsapp={cms.whatsapp}
            label={cms.whatsapp.buttonLabels.feature}
            source="fitur_page"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm shrink-0"
          />
        </div>
      </div>
    </PublicShell>
  );
}
