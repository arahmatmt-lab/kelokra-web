import React from "react";
import type { Metadata } from "next";
import { getPublicCmsContent } from "@/lib/promo-db";
import { ProductDetailView } from "@/components/public/ProductDetailView";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildSoftwareJsonLd,
} from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = buildPageMetadata({
  absoluteTitle: "KELOKRA STAY — Aplikasi Manajemen Kos, Kontrakan & Tagihan",
  description:
    "Kelola kamar kos & kontrakan lebih rapi: peta kamar visual, E-Kontrak PDF, saklar listrik/air/WiFi, Portal Anak Kos cetak PDF, pengingat WA & laporan laba bersih. Gratis 25 hari, mulai Rp 60.000/bln.",
  path: "/produk/stay",
  keywords:
    "KELOKRA STAY, aplikasi manajemen kos, software kos kosan, aplikasi kontrakan, tagihan kos otomatis, e-kontrak kos PDF, portal anak kos, aplikasi pemilik kos",
});

export default async function ProdukStayPage() {
  const cms = await getPublicCmsContent();
  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: "Beranda", path: "/" },
    { name: "KELOKRA STAY", path: "/produk/stay" },
  ]);
  const softwareLd = buildSoftwareJsonLd({
    name: "KELOKRA STAY",
    description:
      "Sistem manajemen kos & kontrakan berbasis cloud dengan peta kamar visual, E-Kontrak PDF, saklar listrik/air/WiFi, Portal Anak Kos cetak PDF, dan laporan laba bersih.",
    path: "/produk/stay",
    url: "https://stay.kelokra.web.id",
    price: 60000,
    featureList: [
      "Peta & Status Kamar Visual Real-Time",
      "Check-in Cepat & E-Kontrak PDF",
      "Saklar ON/OFF Listrik (kWh), Air (m³) & WiFi",
      "Status Bayar Per Kamar & Per Nama Penyewa",
      "Portal Anak Kos Publik (Cek Status & Cetak PDF)",
      "Pengingat Tagihan WhatsApp 1-Klik & Laba Bersih",
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbLd, softwareLd]),
        }}
      />
      <ProductDetailView product="STAY" cms={cms} />
    </>
  );
}
