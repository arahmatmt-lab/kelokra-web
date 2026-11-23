import React from "react";
import { getPublicCmsContent } from "@/lib/promo-db";
import { PublicShell } from "@/components/public/PublicShell";
import { GalleryGridClient } from "@/components/public/GalleryGridClient";

export const dynamic = "force-dynamic";

export default async function GaleriPage() {
  const cms = await getPublicCmsContent();

  return (
    <PublicShell cms={cms}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-8">
        <div className="max-w-3xl space-y-3">
          <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-600">
            Galeri & Preview Aplikasi
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F2933] dark:text-white">
            Lihat Tampilan Nyata Sistem Kasir KELOKRA
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Klik gambar atau kartu preview di bawah untuk memperbesar tampilan layar Dashboard, Kasir POS, Produk, Laporan, dan Pengaturan.
          </p>
        </div>

        <GalleryGridClient items={cms.gallery} />
      </div>
    </PublicShell>
  );
}
