import React from "react";
import type { Metadata } from "next";
import { getPublicCmsContent } from "@/lib/promo-db";
import { ProductDetailView } from "@/components/public/ProductDetailView";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "KELOKRA POS — Sistem Kasir Cloud & Offline Multi-Usaha",
  description:
    "Detail lengkap fitur, modul inventaris, laporan laba rugi, promo Free 25 Hari, dan daftar harga paket KELOKRA POS untuk Kafe, Ritel, Barbershop, Bengkel, & Minimarket.",
};

export default async function ProdukPosPage() {
  const cms = await getPublicCmsContent();
  return <ProductDetailView product="POS" cms={cms} />;
}
