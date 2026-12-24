import React from "react";
import type { Metadata } from "next";
import { Star, MessageSquareQuote } from "lucide-react";
import { getPublicCmsContent } from "@/lib/promo-db";
import { PublicShell } from "@/components/public/PublicShell";
import { WhatsAppButton } from "@/components/public/WhatsAppButton";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = buildPageMetadata({
  title: "Testimoni Pengguna",
  description:
    "Ulasan dan pengalaman nyata pemilik usaha kafe, ritel, laundry, serta kos & kontrakan yang menggunakan ekosistem aplikasi KELOKRA.",
  path: "/testimoni",
  keywords: "testimoni KELOKRA, review aplikasi kasir KELOKRA, ulasan KELOKRA POS WASH STAY",
});

export default async function TestimoniPage() {
  const cms = await getPublicCmsContent();
  const visible = cms.testimonials
    .filter((t) => t.visible)
    .sort((a, b) => a.order - b.order);
  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: "Beranda", path: "/" },
    { name: "Testimoni", path: "/testimoni" },
  ]);

  return (
    <PublicShell cms={cms}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-10">
        <div className="max-w-2xl space-y-3">
          <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-600">
            Testimoni Pengguna
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F2933] dark:text-white">
            Cerita Nyata dari Pemilik Usaha
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Testimoni yang ditampilkan di halaman ini telah mendapatkan persetujuan pemilik bisnis dan dikelola oleh Super Admin.
          </p>
        </div>

        {visible.length === 0 ? (
          <div className="p-12 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700 text-center space-y-4">
            <MessageSquareQuote className="w-10 h-10 text-emerald-500 mx-auto" />
            <div className="space-y-1 max-w-md mx-auto">
              <h2 className="text-lg font-extrabold text-[#0F2933] dark:text-white">
                Testimoni Pelanggan Segera Hadir
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Super Admin dapat menambahkan dan menampilkan testimoni resmi pelanggan melalui Dashboard CMS kapan saja.
              </p>
            </div>
            <WhatsAppButton
              whatsapp={cms.whatsapp}
              label="Konsultasi & Jadilah Pengguna Awal"
              source="testimoni_empty"
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visible.map((t) => (
              <div
                key={t.id}
                className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs space-y-4"
              >
                <div className="flex gap-1 text-amber-400">
                  {Array.from({ length: Math.max(1, Math.min(5, t.rating)) }).map(
                    (_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    )
                  )}
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  &ldquo;{t.comment}&rdquo;
                </p>
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                  <p className="text-sm font-extrabold text-[#0F2933] dark:text-white">
                    {t.customerName}
                  </p>
                  <p className="text-xs font-semibold text-emerald-600">
                    {t.businessName}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </PublicShell>
  );
}
