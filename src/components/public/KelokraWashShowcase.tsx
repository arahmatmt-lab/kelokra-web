"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Sparkles,
  Shirt,
  Store,
  Printer,
  ShieldCheck,
  Wallet,
  Users,
  BellRing,
  Smartphone,
} from "lucide-react";
import type { WhatsAppSettings } from "@/types/promo";
import { WhatsAppButton } from "@/components/public/WhatsAppButton";

interface KelokraWashShowcaseProps {
  whatsapp: WhatsAppSettings;
}

const WASH_FEATURES = [
  {
    title: "Kategori Layanan Laundry Lengkap & Fleksibel",
    desc: "Bebas atur layanan Cuci Kiloan (Reguler/Express/Kilat), Cuci Satuan (Bedcover, Jas, Sepatu, Karpet), Cuci + Setrika, maupun Setrika Saja.",
    icon: Shirt,
  },
  {
    title: "Cetak Struk Thermal & Kirim Nota ke WA Pelanggan",
    desc: "Cetak nota laundry rapi di printer Bluetooth 58mm/80mm dan kirim rincian nota digital langsung ke nomor WhatsApp pelanggan.",
    icon: Printer,
  },
  {
    title: "Manajemen Shift Laci & Rekap Kasir Pagi vs Sore",
    desc: "Catat modal awal laci, hitung otomatis penjualan tunai yang masuk di laci, dan pantau rekap omzet Kasir 1 (Shift Pagi) vs Kasir 2 (Shift Sore).",
    icon: Users,
  },
  {
    title: "Kontrol Stok Parfum, Deterjen & Biaya Operasional",
    desc: "Dilengkapi Batas Peringatan Habis untuk stok deterjen, parfum, plastik, serta pencatatan pengeluaran listrik/gas untuk hitung Laba Bersih.",
    icon: BellRing,
  },
  {
    title: "Akses Owner & Kasir Terpisah + Diskon Khusus Owner",
    desc: "Kasir fokus menerima cucian & pembayaran, sedangkan menu pembuatan Diskon Promo serta Laporan Laba Bersih hanya bisa dibuka oleh Owner.",
    icon: ShieldCheck,
  },
  {
    title: "Pantau dari HP di Rumah & Mode Offline PWA",
    desc: "Owner bisa mengecek uang laci dan transaksi harian laundry dari HP kapan saja, serta kasir tetap bisa transaksi Tunai meski WiFi mati.",
    icon: Smartphone,
  },
];

export function KelokraWashShowcase({ whatsapp }: KelokraWashShowcaseProps) {
  const [activeTab, setActiveTab] = useState<"wash" | "pos">("wash");

  return (
    <section
      id="kelokra-wash"
      className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-16 space-y-10"
    >
      {/* Header & Product Ecosystem Switcher */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/25 text-sky-700 dark:text-sky-300 text-xs font-extrabold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>2 Solusi Sistem Kasir Cloud KELOKRA</span>
        </div>

        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0F2933] dark:text-white leading-tight">
          Hadir dengan <span className="text-emerald-600">KELOKRA POS</span> &amp;{" "}
          <span className="text-sky-600 dark:text-sky-400">KELOKRA WASH</span>{" "}
          (Khusus Usaha Laundry)
        </h2>

        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Selain sistem kasir serbaguna untuk Kafe, Ritel, Barbershop, dan Bengkel, KELOKRA kini menghadirkan{" "}
          <b>KELOKRA WASH</b> yang dirancang khusus untuk operasional usaha <b>Laundry Kiloan &amp; Satuan</b>.
        </p>

        {/* Product Switch Tabs */}
        <div className="inline-flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700">
          <button
            type="button"
            onClick={() => setActiveTab("wash")}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition ${
              activeTab === "wash"
                ? "bg-sky-600 text-white shadow-sm"
                : "text-slate-600 dark:text-slate-300 hover:text-[#0F2933] dark:hover:text-white"
            }`}
          >
            <Shirt className="w-4 h-4" />
            <span>KELOKRA WASH (Khusus Laundry)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("pos")}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition ${
              activeTab === "pos"
                ? "bg-emerald-500 text-white shadow-sm"
                : "text-slate-600 dark:text-slate-300 hover:text-[#0F2933] dark:hover:text-white"
            }`}
          >
            <Store className="w-4 h-4" />
            <span>KELOKRA POS (Kafe, Ritel, Barbershop, Bengkel)</span>
          </button>
        </div>
      </div>

      {activeTab === "wash" ? (
        <div className="rounded-3xl bg-gradient-to-br from-sky-50 via-white to-emerald-50/50 dark:from-[#0F2933] dark:via-slate-900 dark:to-[#091B22] border-2 border-sky-500/30 p-6 sm:p-10 shadow-lg space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Description & Call to Action */}
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-600 text-white text-xs font-extrabold">
                <Shirt className="w-3.5 h-3.5" />
                <span>KELOKRA WASH • Sistem Kasir Laundry</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0F2933] dark:text-white leading-snug">
                Kelola Nota Cucian, Uang Laci Shift Kasir &amp; Laba Bersih Laundry Tanpa Selisih
              </h3>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Dirancang khusus untuk pemilik usaha <b>Laundry Kiloan, Laundry Satuan, Laundry Express, &amp; Dry Cleaning</b>. Semua daftar harga layanan laundry Anda{" "}
                <b className="text-emerald-600 dark:text-emerald-400">
                  dibantu inputkan GRATIS
                </b>{" "}
                sampai siap dipakai oleh kasir!
              </p>

              <ul className="space-y-2.5 text-xs sm:text-sm text-[#0F2933] dark:text-slate-200 font-semibold">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
                  <span>
                    Layanan Cuci Kiloan, Cuci Satuan (Bedcover/Sepatu/Jas), Express &amp; Setrika
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
                  <span>
                    Rekap Uang Laci Otomatis &amp; Perbandingan Omzet Kasir Pagi (Kasir 1) vs Kasir Sore (Kasir 2)
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
                  <span>
                    Mulai <b>Rp 50.000 / bulan</b> (Full Fitur 100%, sudah dapat 1 Akun Owner + 1 Akun Kasir)
                  </span>
                </li>
              </ul>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <WhatsAppButton
                  whatsapp={whatsapp}
                  packageName="KELOKRA WASH (Sistem Kasir Khusus Laundry) — Mulai Rp 50.000/Bulan"
                  label="Pesan KELOKRA WASH via WhatsApp"
                  source="kelokra_wash_hero"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm shadow-md transition"
                />
                <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-3.5 py-2 rounded-xl">
                  🎁 Gratis Input Daftar Harga Layanan Laundry Anda!
                </span>
              </div>
            </div>

            {/* Right Interactive Visual Mockup of KELOKRA WASH */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-[#0F2933] text-white p-4 sm:p-5 border border-sky-400/30 shadow-xl space-y-4">
                <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-400 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-amber-400 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-emerald-400 inline-block" />
                    <span className="text-xs font-extrabold text-sky-300 ml-2">
                      KELOKRA WASH — Layar Kasir &amp; Shift Laundry
                    </span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold">
                    ● Cloud Sync Aktif
                  </span>
                </div>

                {/* Simulated Laundry Service Categories */}
                <div className="flex flex-wrap gap-1.5 text-[11px] font-bold">
                  <span className="px-2.5 py-1 rounded-lg bg-sky-500 text-white">
                    Semua Layanan
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300">
                    Cuci Kiloan
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300">
                    Express 6 Jam
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300">
                    Bedcover &amp; Satuan
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300">
                    Setrika Saja
                  </span>
                </div>

                {/* Simulated Laundry Items Grid */}
                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div className="p-3 rounded-xl bg-slate-800/90 border border-sky-500/40 space-y-1">
                    <span className="text-[10px] font-bold text-sky-300">
                      Cuci Kiloan
                    </span>
                    <p className="font-extrabold text-white">
                      Cuci + Setrika Reguler (Kg)
                    </p>
                    <p className="text-emerald-400 font-extrabold">
                      Rp 7.000 / kg
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-800/90 border border-sky-500/40 space-y-1">
                    <span className="text-[10px] font-bold text-amber-300">
                      Express
                    </span>
                    <p className="font-extrabold text-white">
                      Cuci Express Selesai Hari Ini
                    </p>
                    <p className="text-emerald-400 font-extrabold">
                      Rp 12.000 / kg
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-800/90 border border-slate-700 space-y-1">
                    <span className="text-[10px] font-bold text-emerald-300">
                      Cuci Satuan
                    </span>
                    <p className="font-extrabold text-white">
                      Cuci Bedcover Jumbo (Pcs)
                    </p>
                    <p className="text-emerald-400 font-extrabold">
                      Rp 35.000 / pcs
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-800/90 border border-slate-700 space-y-1">
                    <span className="text-[10px] font-bold text-purple-300">
                      Setrika
                    </span>
                    <p className="font-extrabold text-white">
                      Jasa Setrika Uap Rapi (Kg)
                    </p>
                    <p className="text-emerald-400 font-extrabold">
                      Rp 5.000 / kg
                    </p>
                  </div>
                </div>

                {/* Simulated Shift Laci & Cashier Breakdown */}
                <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-700/80 grid grid-cols-3 gap-2 text-[11px]">
                  <div>
                    <p className="text-slate-400">Modal Awal Laci</p>
                    <p className="font-extrabold text-white">Rp 300.000</p>
                  </div>
                  <div>
                    <p className="text-slate-400">Penjualan Masuk Laci</p>
                    <p className="font-extrabold text-emerald-400">
                      +Rp 845.000
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-400">Total Uang di Laci</p>
                    <p className="font-extrabold text-sky-300">Rp 1.145.000</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 6 Feature Cards for KELOKRA WASH */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
            {WASH_FEATURES.map((wf, idx) => {
              const IconComp = wf.icon;
              return (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 space-y-2 shadow-xs"
                >
                  <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm sm:text-base font-extrabold text-[#0F2933] dark:text-white">
                    {wf.title}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {wf.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-emerald-500/30 p-6 sm:p-9 shadow-sm space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500 text-white text-xs font-extrabold">
                <Store className="w-3.5 h-3.5" />
                <span>KELOKRA POS • Multi-Usaha &amp; Ritel</span>
              </span>
              <h3 className="text-2xl font-extrabold text-[#0F2933] dark:text-white">
                Satu Sistem Kasir Fleksibel untuk Kafe, Toko Ritel, Barbershop, Bengkel &amp; Minimarket
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                Dilengkapi input kategori produk manual, harga beli/modal, batas peringatan stok habis, stok opname, manajemen shift laci, serta rekap penjualan Kasir 1 vs Kasir 2.
              </p>
            </div>
            <WhatsAppButton
              whatsapp={whatsapp}
              packageName="KELOKRA POS (Sistem Kasir Multi-Usaha) — Mulai Rp 50.000/Bulan"
              label="Pesan KELOKRA POS via WhatsApp"
              source="kelokra_pos_showcase"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm shrink-0 transition"
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center text-xs font-extrabold">
            {[
              "☕ Kafe & Resto",
              "🛍️ Toko Ritel & Fashion",
              "💈 Barbershop & Salon",
              "🔧 Bengkel & Sparepart",
              "🏪 Minimarket & Grosir",
            ].map((b, i) => (
              <div
                key={i}
                className="p-3.5 rounded-2xl bg-emerald-50/70 dark:bg-slate-800 border border-emerald-500/20 text-[#0F2933] dark:text-white"
              >
                {b}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
