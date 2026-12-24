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
  absoluteTitle: "KELOKRA WASH — Aplikasi Kasir Khusus Laundry Kiloan & Satuan",
  description:
    "Aplikasi kasir khusus usaha laundry kiloan, satuan, express & setrika. Input kg/pcs, tracking status cucian, nota WhatsApp otomatis, layanan antar-jemput & shift kasir. Gratis 25 hari, mulai Rp 50.000/bln.",
  path: "/produk/wash",
  keywords:
    "KELOKRA WASH, aplikasi laundry, aplikasi kasir laundry, nota laundry WhatsApp, software laundry kiloan, tracking cucian laundry, kasir laundry cloud",
});

export default async function ProdukWashPage() {
  const cms = await getPublicCmsContent();
  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: "Beranda", path: "/" },
    { name: "KELOKRA WASH", path: "/produk/wash" },
  ]);
  const softwareLd = buildSoftwareJsonLd({
    name: "KELOKRA WASH",
    description:
      "Sistem kasir dan manajemen operasional khusus usaha laundry kiloan, satuan, express, dan antar-jemput dengan notifikasi WhatsApp otomatis.",
    path: "/produk/wash",
    url: "https://wash.kelokra.web.id",
    price: 50000,
    featureList: [
      "Input Layanan Laundry Kiloan, Satuan & Express",
      "Tracking Status Cucian Real-Time",
      "Kirim Nota Digital ke WhatsApp Otomatis",
      "Dukung Bayar Lunas, DP & Bayar Saat Ambil",
      "Manajemen Pickup & Delivery",
      "Shift Kasir & Pantau Stok Deterjen/Parfum",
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
      <ProductDetailView product="WASH" cms={cms} />
    </>
  );
}
