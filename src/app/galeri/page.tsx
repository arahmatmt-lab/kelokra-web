import React from "react";
import type { Metadata } from "next";
import { getPublicCmsContent } from "@/lib/promo-db";
import { PublicShell } from "@/components/public/PublicShell";
import { GalleryGridClient } from "@/components/public/GalleryGridClient";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = buildPageMetadata({
  title: "Galeri & Preview Aplikasi",
  description:
    "Lihat tampilan antarmuka nyata Dashboard, Layar Kasir POS, Katalog Produk, Laporan Laba Rugi, dan Pengaturan QRIS di ekosistem KELOKRA.",
  path: "/galeri",
  keywords: "preview aplikasi kasir KELOKRA, tampilan POS KELOKRA, galeri aplikasi kasir cloud",
});

export default async function GaleriPage() {
  const cms = await getPublicCmsContent();
  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: "Beranda", path: "/" },
    { name: "Galeri Aplikasi", path: "/galeri" },
  ]);

  return (
    <PublicShell cms={cms}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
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
