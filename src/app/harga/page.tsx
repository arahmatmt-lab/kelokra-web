import React from "react";
import type { Metadata } from "next";
import { getPublicCmsContent } from "@/lib/promo-db";
import { PublicShell } from "@/components/public/PublicShell";
import { PricingPackagesSection } from "@/components/public/PricingPackagesSection";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = buildPageMetadata({
  title: "Harga & Paket Langganan",
  description:
    "Daftar harga resmi KELOKRA POS & WASH mulai Rp 50.000/bln, KELOKRA STAY mulai Rp 60.000/bln (gratis 25 hari), serta jasa pembuatan website (KELOKRA WEB) mulai Rp 500.000 via konsultasi WA.",
  path: "/harga",
  keywords:
    "harga KELOKRA, biaya aplikasi kasir, harga software laundry, harga aplikasi kos, harga jasa pembuatan website 500k, paket POS bulanan murah",
});

export default async function HargaPage() {
  const cms = await getPublicCmsContent();
  const visiblePackages = cms.packages
    .filter((p) => p.visible)
    .sort((a, b) => a.order - b.order);

  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: "Beranda", path: "/" },
    { name: "Harga & Paket", path: "/harga" },
  ]);

  return (
    <PublicShell cms={cms}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-600">
            Harga &amp; Paket Berlangganan
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F2933] dark:text-white">
            Semua Fitur Aktif 100%, Pilih Durasi &amp; Jumlah Kasir Sesuai Usaha Anda
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Dapatkan <b>FREE 25 Hari Uji Coba Full Fitur</b> untuk aplikasi cloud! <b>KELOKRA POS &amp; WASH</b> mulai Rp 50.000/bulan, <b>KELOKRA STAY</b> mulai Rp 60.000/bulan (+1/4 harga per staf tambahan), dan <b>Jasa Pembuatan Website (KELOKRA WEB)</b> mulai <b>Rp 500.000</b> (konsultasi harga via WA).
          </p>
        </div>

        <PricingPackagesSection
          packages={visiblePackages}
          whatsapp={cms.whatsapp}
          sourcePrefix="harga"
          showComparisonTable={true}
        />
      </div>
    </PublicShell>
  );
}
