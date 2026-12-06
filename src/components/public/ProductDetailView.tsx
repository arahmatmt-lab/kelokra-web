import React from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Sparkles,
  Shirt,
  Store,
  Printer,
  ShieldCheck,
  Users,
  BellRing,
  Smartphone,
  ArrowRight,
  Clock,
  Receipt,
  TrendingUp,
} from "lucide-react";
import type { PromoCmsContent } from "@/types/promo";
import { PublicShell } from "@/components/public/PublicShell";
import { WhatsAppButton } from "@/components/public/WhatsAppButton";
import { PricingPackagesSection } from "@/components/public/PricingPackagesSection";
import { DynamicIcon } from "@/components/DynamicIcon";
import { AppPreviewMockup } from "@/components/AppPreviewMockup";

interface ProductDetailViewProps {
  product: "POS" | "WASH";
  cms: PromoCmsContent;
}

const WASH_FEATURES = [
  {
    title: "Kategori Layanan Laundry Lengkap & Fleksibel",
    desc: "Bebas atur layanan Cuci Kiloan (Reguler/Express/Kilat), Cuci Satuan (Bedcover, Jas, Sepatu, Karpet), Cuci + Setrika, maupun Setrika Saja dengan satuan kg/pcs.",
    icon: Shirt,
  },
  {
    title: "Cetak Struk Thermal & Kirim Nota ke WA Pelanggan",
    desc: "Cetak nota cucian rapi di printer Bluetooth 58mm/80mm dan kirim rincian nota digital lengkap langsung ke nomor WhatsApp pelanggan.",
    icon: Printer,
  },
  {
    title: "Manajemen Shift Laci & Rekap Kasir Pagi vs Sore",
    desc: "Catat modal awal laci saat buka shift, hitung otomatis uang tunai yang masuk, dan pantau perbandingan omzet Kasir 1 (Shift Pagi) vs Kasir 2 (Shift Sore).",
    icon: Users,
  },
  {
    title: "Kontrol Stok Parfum, Deterjen & Biaya Operasional",
    desc: "Dilengkapi Batas Peringatan Habis untuk stok deterjen, parfum, plastik kemasan, serta pencatatan pengeluaran listrik/gas untuk hitung Laba Bersih otomatis.",
    icon: BellRing,
  },
  {
    title: "Akses Owner & Kasir Terpisah + Diskon Khusus Owner",
    desc: "Kasir fokus melayani penerimaan & pembayaran cucian, sementara pembuatan promo diskon dan Laporan Laba Bersih hanya bisa diakses Owner.",
    icon: ShieldCheck,
  },
  {
    title: "Pantau dari HP di Rumah & Mode Offline PWA",
    desc: "Owner dapat memantau uang laci dan transaksi harian dari HP kapan saja. Kasir tetap bisa memproses transaksi Tunai meski koneksi internet terputus.",
    icon: Smartphone,
  },
];

const WASH_WORKFLOW = [
  {
    step: "01",
    title: "Terima & Timbang Cucian",
    desc: "Pilih kategori Kiloan, Express, atau Satuan (Bedcover/Sepatu), masukkan berat/qty & nama/WA pelanggan dalam hitungan detik.",
    icon: Clock,
  },
  {
    step: "02",
    title: "Cetak Struk / Kirim Nota WA",
    desc: "Cetak struk thermal 58/80mm untuk ditempel di keranjang cucian atau langsung kirim nota digital ke WhatsApp pelanggan.",
    icon: Receipt,
  },
  {
    step: "03",
    title: "Proses Bayar Tunai / QRIS / Transfer",
    desc: "Terima pembayaran di awal (Lunas) maupun saat pengambilan dengan pilihan Tunai, QRIS toko, atau transfer M-Banking.",
    icon: Smartphone,
  },
  {
    step: "04",
    title: "Tutup Shift Laci & Cek Laba Bersih",
    desc: "Saat ganti shift atau tutup outlet, kasir setor sesuai hitungan laci dan Owner langsung melihat Laba Bersih setelah dikurangi biaya bahan & operasional.",
    icon: TrendingUp,
  },
];

const POS_TARGETS = [
  "☕ Kafe & Resto",
  "🛍️ Toko Ritel & Fashion",
  "💈 Barbershop & Salon",
  "🔧 Bengkel & Sparepart",
  "🏪 Minimarket & Grosir",
];

const WASH_TARGETS = [
  "🧺 Laundry Kiloan Harian",
  "🛏️ Laundry Satuan & Bedcover",
  "⚡ Laundry Express 3–6 Jam",
  "👟 Cuci Sepatu, Tas & Helm",
  "👔 Dry Cleaning & Jas",
];

export function ProductDetailView({ product, cms }: ProductDetailViewProps) {
  const isWash = product === "WASH";
  const activePosFeatures = cms.features
    .filter((f) => f.active && f.id !== "feat-kelokra-wash")
    .sort((a, b) => a.order - b.order);
  const visiblePackages = cms.packages
    .filter((p) => p.visible)
    .sort((a, b) => a.order - b.order);

  return (
    <PublicShell cms={cms}>
      {/* Top Product Switcher Bar */}
      <div className="border-b border-slate-200/80 dark:border-slate-800 bg-slate-50/80 dark:bg-[#091B22]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-semibold">
            <Link href="/" className="hover:text-emerald-600">
              Beranda
            </Link>
            <span>/</span>
            <span>Produk</span>
            <span>/</span>
            <span className="text-[#0F2933] dark:text-white font-bold">
              {isWash ? "KELOKRA WASH" : "KELOKRA POS"}
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 p-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
            <Link
              href="/produk/pos"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-extrabold transition ${
                !isWash
                  ? "bg-emerald-500 text-white shadow-xs"
                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              <Store className="w-3.5 h-3.5" />
              <span>KELOKRA POS</span>
            </Link>
            <Link
              href="/produk/wash"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-extrabold transition ${
                isWash
                  ? "bg-sky-600 text-white shadow-xs"
                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              <Shirt className="w-3.5 h-3.5" />
              <span>KELOKRA WASH</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Product Hero */}
      <section
        className={`border-b border-slate-100 dark:border-slate-800 ${
          isWash
            ? "bg-gradient-to-b from-sky-50/80 via-white to-white dark:from-[#0F2933] dark:via-[#091B22] dark:to-[#091B22]"
            : "bg-gradient-to-b from-emerald-50/70 via-white to-white dark:from-[#0F2933] dark:via-[#091B22] dark:to-[#091B22]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-extrabold ${
                isWash
                  ? "bg-sky-600 text-white"
                  : "bg-emerald-500 text-white"
              }`}
            >
              {isWash ? <Shirt className="w-3.5 h-3.5" /> : <Store className="w-3.5 h-3.5" />}
              <span>
                {isWash
                  ? "KELOKRA WASH • Khusus Usaha Laundry"
                  : "KELOKRA POS • Kasir Multi-Usaha Cloud"}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F2933] dark:text-white leading-tight">
              {isWash
                ? "Sistem Kasir Laundry Modern: Nota Cucian, Uang Laci & Laba Bersih Tanpa Selisih"
                : "Sistem Kasir POS, Kontrol Stok & Laba Rugi Lengkap untuk Semua Jenis Usaha"}
            </h1>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {isWash ? (
                <>
                  Dirancang khusus untuk operasional <b>Laundry Kiloan, Satuan, Express &amp; Dry Cleaning</b>. Dilengkapi cetak struk thermal, kirim nota otomatis ke WhatsApp pelanggan, manajemen shift laci Kasir Pagi vs Sore, serta <b>FREE 25 Hari Uji Coba Full Fitur</b> + gratis input daftar harga layanan pertama Anda!
                </>
              ) : (
                <>
                  Solusi kasir cloud &amp; mode offline PWA untuk <b>Kafe, Resto, Toko Ritel, Barbershop, Bengkel, hingga Minimarket</b>. Pantau omzet real-time, HPP, stok opname, dan performa kasir langsung dari HP maupun laptop dengan <b>FREE 25 Hari Uji Coba Full Fitur</b>!
                </>
              )}
            </p>

            <ul className="space-y-2 text-xs sm:text-sm text-[#0F2933] dark:text-slate-200 font-semibold">
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  className={`w-4 h-4 shrink-0 mt-0.5 ${
                    isWash ? "text-sky-600 dark:text-sky-400" : "text-emerald-600 dark:text-emerald-400"
                  }`}
                />
                <span>
                  <b>Promo Free 25 Hari:</b> Uji coba gratis 25 hari penuh semua fitur tanpa biaya setup
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  className={`w-4 h-4 shrink-0 mt-0.5 ${
                    isWash ? "text-sky-600 dark:text-sky-400" : "text-emerald-600 dark:text-emerald-400"
                  }`}
                />
                <span>
                  {isWash
                    ? "Gratis bantu inputkan seluruh daftar layanan & harga Laundry Anda sampai siap pakai"
                    : "Gratis pendampingan setup kategori, daftar produk, & metode pembayaran toko Anda"}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  className={`w-4 h-4 shrink-0 mt-0.5 ${
                    isWash ? "text-sky-600 dark:text-sky-400" : "text-emerald-600 dark:text-emerald-400"
                  }`}
                />
                <span>
                  Mulai <b>Rp 50.000 / bulan</b> (sudah termasuk 1 Akun Owner + 1 Akun Kasir Utama)
                </span>
              </li>
            </ul>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <WhatsAppButton
                whatsapp={cms.whatsapp}
                packageName={`Klaim FREE 25 Hari — ${
                  isWash ? "KELOKRA WASH (Laundry)" : "KELOKRA POS (Multi-Usaha)"
                }`}
                label={
                  isWash
                    ? "Coba Gratis 25 Hari (WASH)"
                    : "Coba Gratis 25 Hari (POS)"
                }
                source={isWash ? "produk_wash_hero" : "produk_pos_hero"}
                className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-white font-bold text-sm shadow-md transition ${
                  isWash
                    ? "bg-sky-600 hover:bg-sky-700"
                    : "bg-emerald-500 hover:bg-emerald-600"
                }`}
              />
              <a
                href="#harga-paket"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-emerald-400 text-[#0F2933] dark:text-white font-bold text-sm transition"
              >
                <span>Lihat Harga Paket</span>
                <ArrowRight className="w-4 h-4 text-emerald-500" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            {isWash ? (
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

                <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-700/80 grid grid-cols-3 gap-2 text-[11px]">
                  <div>
                    <p className="text-slate-400">Modal Awal Laci</p>
                    <p className="font-extrabold text-white">Rp 300.000</p>
                  </div>
                  <div>
                    <p className="text-slate-400">Penjualan Masuk Laci</p>
                    <p className="font-extrabold text-emerald-400">+Rp 845.000</p>
                  </div>
                  <div>
                    <p className="text-slate-400">Total Uang di Laci</p>
                    <p className="font-extrabold text-sky-300">Rp 1.145.000</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <AppPreviewMockup variant="pos" />
                <p className="text-[11px] text-center text-slate-500 dark:text-slate-400">
                  Preview Layar Kasir KELOKRA POS • Mendukung Barcode, Hold Pesanan &amp; QRIS
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Cocok Untuk Usaha */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 space-y-5">
        <div className="text-center max-w-2xl mx-auto space-y-1.5">
          <span
            className={`text-xs font-extrabold uppercase tracking-wider ${
              isWash ? "text-sky-600" : "text-emerald-600"
            }`}
          >
            Bidang Usaha yang Cocok
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F2933] dark:text-white">
            {isWash
              ? "Dibuat Khusus untuk Semua Skala Usaha Laundry"
              : "Satu Aplikasi Kasir Fleksibel untuk Berbagai Jenis Bisnis"}
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center text-xs font-extrabold">
          {(isWash ? WASH_TARGETS : POS_TARGETS).map((label, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-2xl border text-[#0F2933] dark:text-white ${
                isWash
                  ? "bg-sky-50/70 dark:bg-slate-900 border-sky-500/20"
                  : "bg-emerald-50/70 dark:bg-slate-900 border-emerald-500/20"
              }`}
            >
              {label}
            </div>
          ))}
        </div>
      </section>

      {/* Detailed Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-8">
        <div className="max-w-3xl space-y-2">
          <span
            className={`text-xs font-extrabold uppercase tracking-wider ${
              isWash ? "text-sky-600" : "text-emerald-600"
            }`}
          >
            {isWash
              ? "Detail Lengkap Fitur KELOKRA WASH"
              : "Detail Lengkap Modul KELOKRA POS"}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2933] dark:text-white">
            {isWash
              ? "Semua Kemampuan Khusus untuk Operasional Laundry Harian"
              : "Semua Modul Kasir, Stok, Pembelian & Keuangan Siap Pakai"}
          </h2>
        </div>

        {isWash ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {WASH_FEATURES.map((wf, idx) => {
                const IconComp = wf.icon;
                return (
                  <div
                    key={idx}
                    className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs hover:border-sky-400 transition space-y-3"
                  >
                    <div className="w-11 h-11 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <h3 className="text-base sm:text-lg font-extrabold text-[#0F2933] dark:text-white">
                      {wf.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {wf.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Workflow Steps for Laundry */}
            <div className="rounded-3xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 space-y-6">
              <div className="space-y-1">
                <span className="text-xs font-extrabold uppercase tracking-wider text-sky-600">
                  Alur Kerja Kasir Laundry
                </span>
                <h3 className="text-xl font-extrabold text-[#0F2933] dark:text-white">
                  Semudah 4 Langkah dari Cucian Masuk Hingga Tutup Laci
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {WASH_WORKFLOW.map((item) => {
                  const StepIcon = item.icon;
                  return (
                    <div
                      key={item.step}
                      className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold px-2.5 py-1 rounded-lg bg-sky-600 text-white">
                          Langkah {item.step}
                        </span>
                        <StepIcon className="w-4 h-4 text-sky-600" />
                      </div>
                      <h4 className="text-sm font-extrabold text-[#0F2933] dark:text-white">
                        {item.title}
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {activePosFeatures.map((feat) => (
              <div
                key={feat.id}
                className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs hover:border-emerald-400 transition space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                    <DynamicIcon name={feat.icon} className="w-5 h-5" />
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-[11px] font-bold text-slate-600 dark:text-slate-300">
                    {feat.category}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-extrabold text-[#0F2933] dark:text-white">
                  {feat.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Complete Pricing & 25-Day Free Trial Section */}
      <section
        id="harga-paket"
        className="bg-slate-50/70 dark:bg-slate-900/40 border-t border-slate-200/80 dark:border-slate-800 py-14 sm:py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-xs font-extrabold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Harga Transparan &amp; Promo Free 25 Hari</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2933] dark:text-white">
              Harga Paket {isWash ? "KELOKRA WASH" : "KELOKRA POS"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              Semua fitur aktif 100% tanpa dikunci! Mulai Rp 50.000/bulan (1 Owner + 1 Kasir), tambah kasir ke-2 atau ke-3 hanya +1/4 harga (+25%).
            </p>
          </div>

          <PricingPackagesSection
            packages={visiblePackages}
            whatsapp={cms.whatsapp}
            initialSystem={product}
            sourcePrefix={isWash ? "produk_wash" : "produk_pos"}
            showComparisonTable={true}
          />
        </div>
      </section>
    </PublicShell>
  );
}
