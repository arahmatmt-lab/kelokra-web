import React from "react";
import { CheckCircle2 } from "lucide-react";
import { getPublicCmsContent } from "@/lib/promo-db";
import { PublicShell } from "@/components/public/PublicShell";
import { WhatsAppButton } from "@/components/public/WhatsAppButton";

export const dynamic = "force-dynamic";

export default async function HargaPage() {
  const cms = await getPublicCmsContent();
  const visiblePackages = cms.packages
    .filter((p) => p.visible)
    .sort((a, b) => a.order - b.order);

  return (
    <PublicShell cms={cms}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-600">
            Harga & Paket Berlangganan
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F2933] dark:text-white">
            Paket Fleksibel untuk Berbagai Skala Usaha
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Pilih paket di bawah lalu klik tombol pemesanan — Anda otomatis terhubung ke WhatsApp resmi kami dengan nama paket sudah terisi.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {visiblePackages.map((pkg) => (
            <div
              key={pkg.id}
              className={`rounded-3xl p-7 border flex flex-col justify-between space-y-6 ${
                pkg.highlighted
                  ? "bg-[#0F2933] text-white border-emerald-500 shadow-xl ring-2 ring-emerald-500/30"
                  : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800"
              }`}
            >
              <div className="space-y-4">
                {pkg.badgeText && (
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-[11px] font-bold ${
                      pkg.highlighted
                        ? "bg-emerald-500 text-white"
                        : "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                    }`}
                  >
                    {pkg.badgeText}
                  </span>
                )}
                <div>
                  <h2 className="text-xl font-extrabold">{pkg.name}</h2>
                  <p
                    className={`text-xs mt-1 ${
                      pkg.highlighted ? "text-slate-300" : "text-slate-500"
                    }`}
                  >
                    {pkg.subtitle}
                  </p>
                </div>

                <div className="pt-2 pb-3 border-b border-current/10">
                  <p className="text-2xl font-extrabold text-emerald-500">
                    {pkg.askPriceOnly
                      ? cms.whatsapp.buttonLabels.askPrice || "Tanyakan Harga"
                      : pkg.priceText}
                  </p>
                  <p
                    className={`text-xs mt-0.5 ${
                      pkg.highlighted ? "text-slate-300" : "text-slate-500"
                    }`}
                  >
                    Masa Layanan: {pkg.billingPeriod}
                  </p>
                </div>

                <ul className="space-y-2.5 text-sm">
                  {pkg.features.map((ft, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{ft}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <WhatsAppButton
                whatsapp={cms.whatsapp}
                packageName={pkg.name}
                label={
                  pkg.askPriceOnly
                    ? cms.whatsapp.buttonLabels.askPrice
                    : cms.whatsapp.buttonLabels.package
                }
                source={`harga_${pkg.id}`}
                className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-bold text-sm transition ${
                  pkg.highlighted
                    ? "bg-emerald-500 hover:bg-emerald-600 text-white"
                    : "bg-[#0F2933] hover:bg-[#091B22] text-white"
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    </PublicShell>
  );
}
