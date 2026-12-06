import React from "react";
import type { Metadata } from "next";
import { getPublicCmsContent } from "@/lib/promo-db";
import { ProductDetailView } from "@/components/public/ProductDetailView";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "KELOKRA WASH — Sistem Kasir Khusus Usaha Laundry Kiloan & Satuan",
  description:
    "Detail lengkap fitur kasir laundry, nota WhatsApp, shift laci kasir pagi/sore, promo Free 25 Hari, dan daftar harga paket KELOKRA WASH.",
};

export default async function ProdukWashPage() {
  const cms = await getPublicCmsContent();
  return <ProductDetailView product="WASH" cms={cms} />;
}
