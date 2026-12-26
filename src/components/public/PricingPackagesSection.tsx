"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Users,
  Shirt,
  Store,
  Building2,
  Globe,
  Sparkles,
  MessageCircle,
} from "lucide-react";
import type { PricingPackage, WhatsAppSettings } from "@/types/promo";
import { WhatsAppButton } from "@/components/public/WhatsAppButton";

export type KelokraSystemType = "POS" | "WASH" | "STAY" | "WEB";

interface PricingPackagesSectionProps {
  packages: PricingPackage[];
  whatsapp: WhatsAppSettings;
  sourcePrefix?: string;
  showComparisonTable?: boolean;
  initialSystem?: KelokraSystemType;
}

const STAY_PACKAGE_SURCHARGE = 10000;

function parseNumericIDR(priceText: string): number | null {
  const digits = priceText.replace(/[^0-9]/g, "");
  if (!digits) return null;
  const num = Number(digits);
  return Number.isFinite(num) && num > 0 ? num : null;
}

function formatIDR(amount: number): string {
  return `Rp ${Math.round(amount).toLocaleString("id-ID")}`;
}

function getStayFeaturesForPackage(pkgName: string, addOnPerStaff: number): string[] {
  const lower = pkgName.toLowerCase();
  const extraStaffText = `Tambah Penjaga Kos ke-2, ke-3 dst. cuma +1/4 harga (+${formatIDR(addOnPerStaff)})`;
  if (lower.includes("tahun") || lower.includes("12")) {
    return [
      "🎁 GRATIS 25 Hari Uji Coba Full Fitur untuk Pemilik Kos Baru",
      "Full Fitur 100% Manajemen Kos, Residence & Kontrakan (Multi-Properti)",
      "Sudah termasuk 1 Akun Pemilik Kos (Owner) + 1 Akun Penjaga Kos",
      extraStaffText,
      "Peta Kamar Visual, Check-in Cepat, Booking DP & Cetak E-Kontrak PDF",
      "Saklar ON/OFF Listrik (kWh), Air (m³), WiFi & Iuran Fleksibel",
      "Status Pembayaran Per Kamar & Per Nama Penyewa + Cetak Kuitansi PDF",
      "Portal Anak Kos Publik (Penghuni Cek Status Bayar & Unduh PDF dari HP)",
      "Pengingat WhatsApp 1-Klik, Komplain Kamar, Laba Bersih & Gratis Setup Awal",
    ];
  }
  if (lower.includes("6")) {
    return [
      "🎁 GRATIS 25 Hari Uji Coba Full Fitur untuk Pemilik Kos Baru",
      "Full Fitur 100% Manajemen Kos, Kontrakan & Tagihan Otomatis",
      "Sudah termasuk 1 Akun Pemilik Kos (Owner) + 1 Akun Penjaga Kos",
      extraStaffText,
      "Peta Kamar Visual, Check-in, Perpanjangan, Pindah Kamar & Check-out Deposit",
      "Saklar ON/OFF Utilitas Listrik (kWh), Air (m³), WiFi & Denda Telat",
      "Portal Anak Kos Publik (Cek Status Bayar by Kamar/Nama + Cetak PDF)",
      "Kirim Tagihan/Kuitansi WhatsApp 1-Klik & Laporan Laba Bersih Kos",
    ];
  }
  return [
    "🎁 GRATIS 25 Hari Uji Coba Full Fitur untuk Pemilik Kos Baru",
    "Full Fitur 100% (Kos Putra/Putri, Kos Eksklusif, Residence & Kontrakan)",
    "Sudah termasuk 1 Akun Pemilik Kos (Owner) + 1 Akun Penjaga Kos",
    extraStaffText,
    "Peta & Status Kamar Real-Time (Kosong, Terisi, Booking, Perbaikan)",
    "Check-in, E-Kontrak PDF, Saklar Listrik/Air/WiFi & Tagihan Bulanan",
    "Status Pembayaran Per Kamar & Nama Penyewa + Portal Anak Kos Cetak PDF",
    "Kirim Nota WhatsApp 1-Klik, QRIS Kos, Transfer Bank & Laba Bersih Cloud",
  ];
}

const WEB_PACKAGES = [
  {
    id: "web-landing",
    name: "Landing Page & UMKM",
    badge: "Mulai Rp 500.000",
    subtitle:
      "Cocok untuk halaman promosi produk/jasa, profil usaha lokal, atau personal branding yang siap tampil online.",
    priceText: "Mulai Rp 500.000",
    billingPeriod: "Harga awal proyek • Konsultasi via WhatsApp",
    highlighted: false,
    ctaLabel: "Konsultasi via WA",
    waTitle: "Jasa Pembuatan Website — Landing Page & UMKM (Mulai Rp 500.000)",
    features: [
      "Desain modern & responsif (nyaman dibuka di HP & Laptop)",
      "Tombol WhatsApp langsung & informasi kontak lengkap",
      "Menampilkan profil usaha, layanan/produk & keunggulan",
      "Pengaturan SEO dasar agar mudah ditemukan di Google",
      "Estimasi biaya akhir disesuaikan dengan kebutuhan Anda",
    ],
  },
  {
    id: "web-company",
    name: "Company Profile & Katalog",
    badge: "Paling Diminati • Konsultasi WA",
    subtitle:
      "Untuk bisnis, toko, studio, atau lembaga yang butuh beberapa halaman lengkap dengan tampilan profesional.",
    priceText: "Konsultasi Harga",
    billingPeriod: "Mulai dari Rp 500rb-an • Sesuai halaman & fitur",
    highlighted: true,
    ctaLabel: "Tanya Harga via WA",
    waTitle: "Jasa Pembuatan Website — Company Profile & Katalog",
    features: [
      "Multi-halaman (Beranda, Tentang, Layanan/Katalog, Galeri, Kontak)",
      "Tampilan rapi sesuai warna, logo & karakter brand bisnis",
      "Integrasi tombol order WhatsApp, form pesan & Google Maps",
      "Optimasi tampilan mobile & struktur SEO on-page dasar",
      "Diskusi konsep, contoh tampilan & penawaran harga via WA",
    ],
  },
  {
    id: "web-custom",
    name: "Website Custom / Sistem Web",
    badge: "Custom Fitur • Konsultasi WA",
    subtitle:
      "Untuk kebutuhan khusus seperti dashboard admin, form booking, katalog dinamis, atau aplikasi berbasis web.",
    priceText: "Konsultasi Harga",
    billingPeriod: "Menyesuaikan kompleksitas & fitur proyek",
    highlighted: false,
    ctaLabel: "Diskusi Proyek via WA",
    waTitle: "Jasa Pembuatan Website Custom / Sistem Web",
    features: [
      "Fitur dirancang khusus mengikuti alur kerja bisnis Anda",
      "Bisa dilengkapi halaman admin/CMS untuk kelola konten sendiri",
      "Mendukung integrasi database cloud & formulir pemesanan",
      "Desain UI/UX modern yang ramah pengguna di semua perangkat",
      "Harga & estimasi pengerjaan dibahas transparan lewat WA",
    ],
  },
];

export function PricingPackagesSection({
  packages,
  whatsapp,
  sourcePrefix = "harga",
  showComparisonTable = true,
  initialSystem = "POS",
}: PricingPackagesSectionProps) {
  const [selectedSystem, setSelectedSystem] =
    useState<KelokraSystemType>(initialSystem);
  const [cashierCount, setCashierCount] = useState<number>(1);
  const extraCashiers = Math.max(0, cashierCount - 1);
  const isStay = selectedSystem === "STAY";
  const isWeb = selectedSystem === "WEB";
  const staffRoleLabel = isStay ? "Penjaga Kos" : "Kasir";
  const staffRoleLower = isStay ? "penjaga kos" : "kasir";

  const systemLabel =
    selectedSystem === "WEB"
      ? "KELOKRA WEB (Jasa Pembuatan Website)"
      : selectedSystem === "STAY"
      ? "KELOKRA STAY (Khusus Usaha Kos & Kontrakan)"
      : selectedSystem === "WASH"
      ? "KELOKRA WASH (Khusus Usaha Laundry)"
      : "KELOKRA POS (Kasir Multi-Usaha)";

  const startingMonthlyText = isStay ? "Rp 60.000/bulan" : "Rp 50.000/bulan";

  const simRows = isStay
    ? [
        {
          name: "Paket 1 Bulan",
          base: 60000,
          benefit: "Full Fitur (~Rp 2.000/hari) + Portal Anak Kos PDF",
          highlight: false,
        },
        {
          name: "Paket 6 Bulan",
          base: 260000,
          benefit: "Hemat Rp 100.000 dibanding bayar bulanan",
          highlight: false,
        },
        {
          name: "Paket 1 Tahun ⭐",
          base: 510000,
          benefit: "Hemat Rp 210.000 + Gratis Bantu Input Kamar",
          highlight: true,
        },
      ]
    : [
        {
          name: "Paket 1 Bulan",
          base: 50000,
          benefit: "Full Fitur (~Rp 1.600/hari)",
          highlight: false,
        },
        {
          name: "Paket 6 Bulan",
          base: 250000,
          benefit: "Gratis 1 Bulan (Hemat Rp 50.000)",
          highlight: false,
        },
        {
          name: "Paket 1 Tahun ⭐",
          base: 500000,
          benefit: "Gratis 2 Bulan (Hemat Rp 100.000)",
          highlight: true,
        },
      ];

  return (
    <div className="space-y-8">
      {/* Banner Promo Free 25 Hari / Banner Konsultasi Website */}
      {isWeb ? (
        <div className="rounded-3xl bg-gradient-to-r from-[#0F2933] via-violet-950 to-violet-800 text-white p-5 sm:p-7 border border-violet-400/40 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400 text-[#0F2933] text-[11px] font-extrabold uppercase tracking-wide">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Jasa Pembuatan Website • Mulai Rp 500.000</span>
            </div>
            <h3 className="text-lg sm:text-2xl font-extrabold">
              Punya Ide Website? Dimulai 500k Saja, Konsultasi Harga via WA!
            </h3>
            <p className="text-xs sm:text-sm text-slate-200 max-w-2xl">
              Ceritakan jenis usaha dan fitur website yang Anda inginkan. Tim{" "}
              <b>KELOKRA WEB</b> siap bantu berikan estimasi biaya yang ramah &amp;
              transparan langsung lewat chat WhatsApp.
            </p>
          </div>
          <WhatsAppButton
            whatsapp={whatsapp}
            packageName="Konsultasi Jasa Pembuatan Website KELOKRA WEB (Mulai Rp 500.000)"
            label="Chat WA Konsultasi"
            source={`${sourcePrefix}_web_banner_wa`}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-extrabold text-xs sm:text-sm shadow-md shrink-0 transition"
          />
        </div>
      ) : (
        <div className="rounded-3xl bg-gradient-to-r from-[#0F2933] via-[#133B49] to-emerald-800 text-white p-5 sm:p-7 border border-emerald-400/40 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400 text-[#0F2933] text-[11px] font-extrabold uppercase tracking-wide">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Promo Spesial Pendaftar Baru</span>
            </div>
            <h3 className="text-lg sm:text-2xl font-extrabold">
              🎁 FREE 25 Hari Uji Coba Full Fitur (Tanpa Biaya Setup!)
            </h3>
            <p className="text-xs sm:text-sm text-slate-200 max-w-2xl">
              Coba langsung <b>{systemLabel}</b> gratis selama <b>25 hari penuh</b>{" "}
              bersama tim kami. Cocok? Baru lanjut paket hemat mulai{" "}
              <b>{startingMonthlyText}</b>.
            </p>
          </div>
          <WhatsAppButton
            whatsapp={whatsapp}
            packageName={`Klaim Promo FREE 25 Hari — ${systemLabel}`}
            label="Klaim Free 25 Hari"
            source={`${sourcePrefix}_promo_free_25d`}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-extrabold text-xs sm:text-sm shadow-md shrink-0 transition"
          />
        </div>
      )}

      {/* Product Selector (KELOKRA POS vs WASH vs STAY vs WEB) + Interactive Staff Count Selector */}
      <div className="max-w-5xl mx-auto p-4 sm:p-5 rounded-2xl bg-emerald-50/70 dark:bg-slate-900 border border-emerald-500/30 space-y-4 text-center">
        <div className="space-y-2">
          <p className="text-xs sm:text-sm font-extrabold text-[#0F2933] dark:text-white">
            1. Pilih Produk atau Layanan Sesuai Kebutuhan Bisnis Anda:
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedSystem("POS")}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold transition ${
                selectedSystem === "POS"
                  ? "bg-emerald-500 text-white shadow-sm"
                  : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-emerald-400"
              }`}
            >
              <Store className="w-4 h-4" />
              <span>KELOKRA POS (Multi-Usaha)</span>
            </button>
            <button
              type="button"
              onClick={() => setSelectedSystem("WASH")}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold transition ${
                selectedSystem === "WASH"
                  ? "bg-sky-600 text-white shadow-sm"
                  : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-sky-400"
              }`}
            >
              <Shirt className="w-4 h-4" />
              <span>KELOKRA WASH (Laundry)</span>
            </button>
            <button
              type="button"
              onClick={() => setSelectedSystem("STAY")}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold transition ${
                selectedSystem === "STAY"
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-indigo-400"
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>KELOKRA STAY (Kos &amp; Kontrakan)</span>
            </button>
            <button
              type="button"
              onClick={() => setSelectedSystem("WEB")}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold transition ${
                selectedSystem === "WEB"
                  ? "bg-violet-600 text-white shadow-sm"
                  : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-violet-400"
              }`}
            >
              <Globe className="w-4 h-4" />
              <span>KELOKRA WEB (Buat Website)</span>
              <span
                className={`px-1.5 py-0.5 rounded text-[9px] font-extrabold uppercase ${
                  selectedSystem === "WEB"
                    ? "bg-white/20 text-white"
                    : "bg-violet-100 text-violet-700"
                }`}
              >
                Baru
              </span>
            </button>
          </div>
        </div>

        {!isWeb && (
          <div className="pt-2 border-t border-emerald-500/20 space-y-2">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-[#0F2933] dark:text-white">
              <Users className="w-4 h-4 text-emerald-600" />
              <span>
                2. Pilih Jumlah Akun {staffRoleLabel} (Tambah {staffRoleLabel} Hanya
                +1/4 Harga):
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              {[
                { count: 1, label: `1 ${staffRoleLabel} Utama (Harga Dasar)` },
                { count: 2, label: `2 ${staffRoleLabel} (+1/4 Harga)` },
                { count: 3, label: `3 ${staffRoleLabel} (+2/4 Harga)` },
                { count: 4, label: `4 ${staffRoleLabel} (+3/4 Harga)` },
              ].map((opt) => {
                const active = cashierCount === opt.count;
                return (
                  <button
                    key={opt.count}
                    type="button"
                    onClick={() => setCashierCount(opt.count)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition ${
                      active
                        ? "bg-[#0F2933] text-white shadow-sm"
                        : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-emerald-400"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-300">
          {isWeb ? (
            <>
              Menampilkan layanan <b>{systemLabel}</b> • Harga dimulai dari{" "}
              <b>Rp 500.000 saja</b>. Total biaya menyesuaikan jenis website &amp;
              fitur yang Anda butuhkan — <b>konsultasi gratis via WhatsApp</b>.
            </>
          ) : (
            <>
              Menampilkan harga paket untuk <b>{systemLabel}</b> • Sudah termasuk{" "}
              <b>Full Fitur 100%</b> +{" "}
              <b>
                1 Akun {isStay ? "Pemilik Kos" : "Owner"} &amp; {cashierCount} Akun{" "}
                {staffRoleLabel}
              </b>
              {isStay
                ? " (termasuk Portal Anak Kos Cetak PDF, E-Kontrak PDF, & Saklar Utilitas Listrik/Air)."
                : extraCashiers > 0
                ? ` (termasuk fitur Rekap Penjualan Kasir 1 s/d Kasir ${cashierCount} secara terpisah).`
                : "."}
            </>
          )}
        </p>
      </div>

      {/* Pricing Cards Grid */}
      {isWeb ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {WEB_PACKAGES.map((wp) => (
              <div
                key={wp.id}
                className={`rounded-3xl p-6 sm:p-7 border flex flex-col justify-between space-y-6 ${
                  wp.highlighted
                    ? "bg-[#0F2933] text-white border-violet-500 shadow-xl ring-2 ring-violet-500/30"
                    : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800"
                }`}
              >
                <div className="space-y-4">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-[11px] font-bold ${
                      wp.highlighted
                        ? "bg-violet-600 text-white"
                        : "bg-violet-50 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300"
                    }`}
                  >
                    {wp.badge}
                  </span>
                  <div>
                    <h3 className="text-xl font-extrabold">{wp.name}</h3>
                    <p
                      className={`text-xs mt-1 ${
                        wp.highlighted
                          ? "text-slate-300"
                          : "text-slate-500 dark:text-slate-400"
                      }`}
                    >
                      {wp.subtitle}
                    </p>
                  </div>

                  <div className="pt-2 pb-3 border-b border-slate-200/20 space-y-1">
                    <p
                      className={`text-2xl sm:text-3xl font-extrabold ${
                        wp.highlighted
                          ? "text-violet-300"
                          : "text-violet-600 dark:text-violet-400"
                      }`}
                    >
                      {wp.priceText}
                    </p>
                    <p
                      className={`text-xs ${
                        wp.highlighted ? "text-slate-300" : "text-slate-500"
                      }`}
                    >
                      {wp.billingPeriod}
                    </p>
                  </div>

                  <ul className="space-y-2.5 text-xs sm:text-sm">
                    {wp.features.map((ft, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            wp.highlighted
                              ? "text-emerald-400"
                              : "text-violet-600 dark:text-violet-400"
                          }`}
                        />
                        <span>{ft}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <WhatsAppButton
                  whatsapp={whatsapp}
                  packageName={wp.waTitle}
                  label={wp.ctaLabel}
                  source={`${sourcePrefix}_web_${wp.id}`}
                  className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-bold text-sm transition ${
                    wp.highlighted
                      ? "bg-emerald-500 hover:bg-emerald-600 text-white"
                      : "bg-violet-600 hover:bg-violet-700 text-white"
                  }`}
                />
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-violet-50/70 dark:bg-slate-900 border border-violet-200 dark:border-violet-500/30 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-violet-600 text-white flex items-center justify-center shrink-0">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div className="space-y-0.5">
                <p className="text-sm font-extrabold text-[#0F2933] dark:text-white">
                  Belum yakin pilih jenis website yang mana?
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Cukup chat WhatsApp dan ceritakan kebutuhan bisnis Anda — kami bantu rekomendasikan konsep serta estimasi harga mulai <b>Rp 500.000</b>.
                </p>
              </div>
            </div>
            <WhatsAppButton
              whatsapp={whatsapp}
              packageName="Konsultasi Pembuatan Website (Mulai Rp 500.000)"
              label="Tanya Dulu via WA"
              source={`${sourcePrefix}_web_consult_note`}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0F2933] hover:bg-slate-900 text-white font-bold text-xs sm:text-sm shrink-0 transition"
            />
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {packages.map((pkg) => {
          const rawBaseNum = parseNumericIDR(pkg.priceText);
          const baseNum = rawBaseNum
            ? rawBaseNum + (isStay ? STAY_PACKAGE_SURCHARGE : 0)
            : null;
          const addOnPerCashier = baseNum ? Math.round(baseNum * 0.25) : 0;
          const totalAddOn = addOnPerCashier * extraCashiers;
          const totalNum = baseNum ? baseNum + totalAddOn : null;
          const displayedPrice = pkg.askPriceOnly
            ? whatsapp.buttonLabels.askPrice || "Tanyakan Harga"
            : totalNum
            ? formatIDR(totalNum)
            : pkg.priceText;

          const displayedFeatures = isStay
            ? getStayFeaturesForPackage(pkg.name, addOnPerCashier)
            : pkg.features;

          const displayedSubtitle = isStay
            ? `Full fitur manajemen kos, kontrakan & Portal Anak Kos PDF (1 Pemilik Kos + 1 Penjaga Kos) + FREE 25 Hari Uji Coba. Tambah penjaga kos hanya +1/4 harga (+${formatIDR(
                addOnPerCashier
              )}).`
            : pkg.subtitle;

          const systemTitleForWa =
            selectedSystem === "STAY"
              ? "KELOKRA STAY (Manajemen Kos)"
              : selectedSystem === "WASH"
              ? "KELOKRA WASH (Laundry)"
              : "KELOKRA POS";

          const waPackageTitle =
            !pkg.askPriceOnly && totalNum
              ? `${systemTitleForWa} • ${pkg.name} — 1 ${
                  isStay ? "Pemilik Kos" : "Owner"
                } + ${cashierCount} ${staffRoleLabel} (Total: ${formatIDR(
                  totalNum
                )})`
              : `${systemTitleForWa} • ${pkg.name}`;

          return (
            <div
              key={pkg.id}
              className={`rounded-3xl p-6 sm:p-7 border flex flex-col justify-between space-y-6 ${
                pkg.highlighted
                  ? "bg-[#0F2933] text-white border-emerald-500 shadow-xl ring-2 ring-emerald-500/30"
                  : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800"
              }`}
            >
              <div className="space-y-4">
                {pkg.badgeText && (
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-[11px] font-bold ${
                      pkg.highlighted
                        ? "bg-emerald-500 text-white"
                        : isStay
                        ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300"
                        : "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                    }`}
                  >
                    {isStay && pkg.name.toLowerCase().includes("6")
                      ? "Hemat Rp 100rb + Free 25 Hari"
                      : isStay &&
                        (pkg.name.toLowerCase().includes("tahun") ||
                          pkg.name.toLowerCase().includes("12"))
                      ? "Hemat Rp 210rb • Free 25 Hari"
                      : pkg.badgeText}
                  </span>
                )}
                <div>
                  <h3 className="text-xl font-extrabold">{pkg.name}</h3>
                  <p
                    className={`text-xs mt-1 ${
                      pkg.highlighted
                        ? "text-slate-300"
                        : "text-slate-500 dark:text-slate-400"
                    }`}
                  >
                    {displayedSubtitle}
                  </p>
                </div>

                <div className="pt-2 pb-3 border-b border-slate-200/20 space-y-1">
                  <p className="text-2xl sm:text-3xl font-extrabold text-emerald-500">
                    {displayedPrice}
                  </p>
                  <p
                    className={`text-xs ${
                      pkg.highlighted ? "text-slate-300" : "text-slate-500"
                    }`}
                  >
                    Masa Layanan:{" "}
                    {isStay && pkg.name.toLowerCase().includes("1 bulan")
                      ? "Per 1 Bulan (~Rp 2.000/hari)"
                      : isStay && pkg.name.toLowerCase().includes("6")
                      ? "Per 6 Bulan (Hemat Rp 100.000 dibanding bulanan)"
                      : isStay &&
                        (pkg.name.toLowerCase().includes("tahun") ||
                          pkg.name.toLowerCase().includes("12"))
                      ? "Per 1 Tahun (Hemat Rp 210.000 dibanding bulanan)"
                      : pkg.billingPeriod}
                  </p>
                  {baseNum && extraCashiers > 0 && (
                    <p className="text-[11px] font-bold text-emerald-400">
                      Harga dasar {formatIDR(baseNum)} + {extraCashiers}{" "}
                      {staffRoleLower} tambahan ({formatIDR(totalAddOn)})
                    </p>
                  )}
                  {baseNum && extraCashiers === 0 && (
                    <p
                      className={`text-[11px] font-semibold ${
                        pkg.highlighted ? "text-emerald-300" : "text-emerald-600"
                      }`}
                    >
                      Tambah {staffRoleLower} ke-2 hanya +
                      {formatIDR(addOnPerCashier)} (+1/4 harga)
                    </p>
                  )}
                </div>

                <ul className="space-y-2.5 text-xs sm:text-sm">
                  {displayedFeatures.map((ft, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{ft}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <WhatsAppButton
                whatsapp={whatsapp}
                packageName={waPackageTitle}
                label={
                  pkg.askPriceOnly
                    ? whatsapp.buttonLabels.askPrice
                    : `${whatsapp.buttonLabels.package} (${cashierCount} ${staffRoleLabel})`
                }
                source={`${sourcePrefix}_${selectedSystem.toLowerCase()}_${pkg.id}`}
                className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-bold text-sm transition ${
                  pkg.highlighted
                    ? "bg-emerald-500 hover:bg-emerald-600 text-white"
                    : isStay
                    ? "bg-indigo-600 hover:bg-indigo-700 text-white"
                    : "bg-[#0F2933] hover:bg-[#091B22] text-white"
                }`}
              />
            </div>
          );
        })}
        </div>
      )}

      {/* Summary Table of Base Price vs Extra Staff */}
      {!isWeb && showComparisonTable && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-3">
          <div>
            <h3 className="text-base sm:text-lg font-extrabold text-[#0F2933] dark:text-white">
              Tabel Simulasi Harga {selectedSystem === "STAY" ? "KELOKRA STAY" : selectedSystem === "WASH" ? "KELOKRA WASH" : "KELOKRA POS"} &amp; Tambahan Akun {staffRoleLabel} (+1/4 Harga)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isStay
                ? "Paket KELOKRA STAY mulai Rp 60.000/bulan (+Rp 10.000 di setiap paket dengan modul khusus Kos, E-Kontrak PDF, Saklar Utilitas Listrik/Air, & Portal Anak Kos). Tambah 1 akun Penjaga Kos cukup +1/4 (25%) harga dasar."
                : "Setiap penambahan 1 akun kasir cukup menambah 1/4 (25%) dari harga paket dasar — cocok untuk toko dengan beberapa meja kasir atau pembagian Shift Pagi & Malam."}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 font-bold uppercase text-[11px]">
                  <th className="py-3 px-3">Durasi Langganan</th>
                  <th className="py-3 px-3">
                    1 {isStay ? "Pemilik" : "Owner"} + 1 {staffRoleLabel} (Dasar)
                  </th>
                  <th className="py-3 px-3">
                    Tambah per 1 {staffRoleLabel} (+1/4)
                  </th>
                  <th className="py-3 px-3">Total 2 {staffRoleLabel}</th>
                  <th className="py-3 px-3">Total 3 {staffRoleLabel}</th>
                  <th className="py-3 px-3">Keuntungan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {simRows.map((row) => {
                  const addon = Math.round(row.base * 0.25);
                  return (
                    <tr
                      key={row.name}
                      className={
                        row.highlight
                          ? "bg-emerald-50/50 dark:bg-emerald-950/20"
                          : undefined
                      }
                    >
                      <td className="py-3 px-3 font-extrabold text-[#0F2933] dark:text-white">
                        {row.name}
                      </td>
                      <td className="py-3 px-3 font-extrabold text-emerald-600">
                        {formatIDR(row.base)}
                      </td>
                      <td className="py-3 px-3 text-slate-600 dark:text-slate-300">
                        +{formatIDR(addon)} / {staffRoleLower}
                      </td>
                      <td className="py-3 px-3 font-bold text-[#0F2933] dark:text-white">
                        {formatIDR(row.base + addon)}
                      </td>
                      <td className="py-3 px-3 font-bold text-[#0F2933] dark:text-white">
                        {formatIDR(row.base + addon * 2)}
                      </td>
                      <td
                        className={`py-3 px-3 text-xs ${
                          row.highlight
                            ? "font-bold text-emerald-600"
                            : "text-slate-500"
                        }`}
                      >
                        {row.benefit}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
