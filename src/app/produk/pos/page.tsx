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
  absoluteTitle: "KELOKRA POS — Aplikasi Kasir Cloud & Offline Multi-Usaha",
  description:
    "Sistem kasir POS modern untuk Kafe, Toko Ritel, Barbershop, Bengkel, & Minimarket. Barcode scanner, stok opname, HPP, laba rugi, struk thermal 58/80mm & mode offline. Gratis 25 hari, mulai Rp 50.000/bln.",
  path: "/produk/pos",
  keywords:
    "KELOKRA POS, aplikasi kasir toko, aplikasi kasir kafe, sistem kasir offline PWA, aplikasi kasir UMKM, stok opname, laporan laba rugi",
});

export default async function ProdukPosPage() {
  const cms = await getPublicCmsContent();
  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: "Beranda", path: "/" },
    { name: "KELOKRA POS", path: "/produk/pos" },
  ]);
  const softwareLd = buildSoftwareJsonLd({
    name: "KELOKRA POS",
    description:
      "Aplikasi kasir (POS) berbasis cloud dengan mode offline PWA, kontrol stok opname, HPP, cetak struk thermal 58/80mm, QRIS, dan laporan laba rugi.",
    path: "/produk/pos",
    url: "https://pos.kelokra.web.id",
    price: 50000,
    featureList: [
      "Transaksi Kasir (POS) & Hold Transaksi",
      "Scan Barcode & Kartu Stok Opname",
      "Cetak Struk Thermal 58mm/80mm & WhatsApp",
      "Pembayaran Tunai, QRIS Toko & Transfer Bank",
      "Laporan Laba Rugi, HPP & Shift Kasir",
      "Mode Offline PWA & Sinkronisasi Cloud",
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
      <ProductDetailView product="POS" cms={cms} />
    </>
  );
}
