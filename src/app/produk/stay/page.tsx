import React from "react";
import type { Metadata } from "next";
import { getPublicCmsContent } from "@/lib/promo-db";
import { ProductDetailView } from "@/components/public/ProductDetailView";

export const revalidate = 60;

export const metadata: Metadata = {
  title:
    "KELOKRA STAY — Sistem Manajemen Kos, Tagihan Bulanan & Portal Anak Kos (stay.kelokra.web.id)",
  description:
    "Kelola kamar kos, check-in & E-Kontrak PDF, saklar listrik/air/WiFi fleksibel, status bayar per kamar & nama penyewa, portal cek tagihan + cetak PDF anak kos, dan laporan laba bersih kos. Promo FREE 25 Hari, mulai Rp 60.000/bulan.",
};

export default async function ProdukStayPage() {
  const cms = await getPublicCmsContent();
  return <ProductDetailView product="STAY" cms={cms} />;
}
