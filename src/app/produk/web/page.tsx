import React from "react";
import type { Metadata } from "next";
import { getPublicCmsContent } from "@/lib/promo-db";
import { ProductDetailView } from "@/components/public/ProductDetailView";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildServiceJsonLd,
} from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = buildPageMetadata({
  absoluteTitle:
    "KELOKRA WEB — Jasa Pembuatan Website Mulai Rp 500.000 | Konsultasi WA",
  description:
    "Jasa pembuatan website profesional untuk UMKM, landing page, company profile, katalog produk, hingga web custom. Dimulai dari Rp 500.000 saja — konsultasi harga gratis via WhatsApp.",
  path: "/produk/web",
  keywords:
    "KELOKRA WEB, jasa pembuatan website, jasa buat website murah, jasa website UMKM 500k, landing page murah, company profile, jasa web custom Indonesia",
});

export default async function ProdukWebPage() {
  const cms = await getPublicCmsContent();
  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: "Beranda", path: "/" },
    { name: "KELOKRA WEB", path: "/produk/web" },
  ]);
  const serviceLd = buildServiceJsonLd({
    name: "KELOKRA WEB — Jasa Pembuatan Website",
    description:
      "Jasa pembuatan website profesional mulai Rp 500.000 untuk landing page, UMKM, company profile, katalog, hingga website custom. Konsultasi kebutuhan dan harga langsung via WhatsApp.",
    path: "/produk/web",
    lowPrice: 500000,
    serviceType: "Jasa Pembuatan Website",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbLd, serviceLd]),
        }}
      />
      <ProductDetailView product="WEB" cms={cms} />
    </>
  );
}
