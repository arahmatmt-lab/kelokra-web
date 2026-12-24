import React from "react";
import type { Metadata } from "next";
import { CheckCircle2, AlertCircle, Sparkles, Target } from "lucide-react";
import { getPublicCmsContent } from "@/lib/promo-db";
import { PublicShell } from "@/components/public/PublicShell";
import { WhatsAppButton } from "@/components/public/WhatsAppButton";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = buildPageMetadata({
  title: "Tentang Kami",
  description:
    "Kenali visi, misi, dan keunggulan platform cloud KELOKRA dalam membantu UMKM toko, kafe, laundry, serta pemilik kos & kontrakan di Indonesia.",
  path: "/tentang",
  keywords: "tentang KELOKRA, platform bisnis UMKM cloud, profil KELOKRA Indonesia",
});

export default async function TentangPage() {
  const cms = await getPublicCmsContent();
  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: "Beranda", path: "/" },
    { name: "Tentang Kami", path: "/tentang" },
  ]);

  return (
    <PublicShell cms={cms}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-12">
        <div className="space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{cms.site.tagline}</span>
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F2933] dark:text-white">
            {cms.about.headline}
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {cms.about.profile}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-3xl bg-emerald-50/70 dark:bg-[#0F2933] border border-emerald-200 dark:border-slate-700 space-y-3">
            <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-extrabold">
              <Target className="w-5 h-5" />
              <h2>Visi Kami</h2>
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              {cms.about.vision}
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
            <h2 className="text-base font-extrabold text-[#0F2933] dark:text-white">
              Misi Pengembangan
            </h2>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {cms.about.missions.map((m, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
            <h2 className="text-lg font-extrabold text-[#0F2933] dark:text-white">
              Masalah Bisnis yang Dibantu
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
              {cms.about.problemsSolved.map((p, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
            <h2 className="text-lg font-extrabold text-[#0F2933] dark:text-white">
              Keunggulan Sistem KELOKRA
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
              {cms.about.advantages.map((a, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-[#0F2933] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-base font-extrabold">Tim & Dukungan KELOKRA</h3>
            <p className="text-xs sm:text-sm text-slate-300">{cms.about.teamNote}</p>
          </div>
          <WhatsAppButton
            whatsapp={cms.whatsapp}
            label={cms.whatsapp.buttonLabels.feature}
            source="tentang"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm shrink-0"
          />
        </div>
      </div>
    </PublicShell>
  );
}
