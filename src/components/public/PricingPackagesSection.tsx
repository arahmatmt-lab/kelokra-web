"use client";

import React, { useState } from "react";
import { CheckCircle2, Users, Shirt, Store, Sparkles } from "lucide-react";
import type { PricingPackage, WhatsAppSettings } from "@/types/promo";
import { WhatsAppButton } from "@/components/public/WhatsAppButton";

interface PricingPackagesSectionProps {
  packages: PricingPackage[];
  whatsapp: WhatsAppSettings;
  sourcePrefix?: string;
  showComparisonTable?: boolean;
  initialSystem?: "POS" | "WASH";
}

function parseNumericIDR(priceText: string): number | null {
  const digits = priceText.replace(/[^0-9]/g, "");
  if (!digits) return null;
  const num = Number(digits);
  return Number.isFinite(num) && num > 0 ? num : null;
}

function formatIDR(amount: number): string {
  return `Rp ${Math.round(amount).toLocaleString("id-ID")}`;
}

export function PricingPackagesSection({
  packages,
  whatsapp,
  sourcePrefix = "harga",
  showComparisonTable = true,
  initialSystem = "POS",
}: PricingPackagesSectionProps) {
  const [selectedSystem, setSelectedSystem] = useState<"POS" | "WASH">(initialSystem);
  const [cashierCount, setCashierCount] = useState<number>(1);
  const extraCashiers = Math.max(0, cashierCount - 1);
  const systemLabel =
    selectedSystem === "WASH"
      ? "KELOKRA WASH (Khusus Usaha Laundry)"
      : "KELOKRA POS (Kasir Multi-Usaha)";

  return (
    <div className="space-y-8">
      {/* Banner Promo Free 25 Hari */}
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
            Coba langsung <b>{systemLabel}</b> gratis selama <b>25 hari penuh</b> bersama tim kami. Cocok? Baru lanjut paket hemat mulai Rp 50.000/bulan.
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

      {/* Product Selector (KELOKRA POS vs KELOKRA WASH Laundry) + Interactive Cashier Count Selector */}
      <div className="max-w-3xl mx-auto p-4 sm:p-5 rounded-2xl bg-emerald-50/70 dark:bg-slate-900 border border-emerald-500/30 space-y-4 text-center">
        <div className="space-y-2">
          <p className="text-xs sm:text-sm font-extrabold text-[#0F2933] dark:text-white">
            1. Pilih Produk Sistem Sesuai Jenis Usaha Anda:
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
              <span>KELOKRA POS (Kafe, Ritel, Barbershop, Bengkel)</span>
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
              <span>KELOKRA WASH (Khusus Usaha Laundry)</span>
            </button>
          </div>
        </div>

        <div className="pt-2 border-t border-emerald-500/20 space-y-2">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-[#0F2933] dark:text-white">
            <Users className="w-4 h-4 text-emerald-600" />
            <span>
              2. Pilih Jumlah Akun Kasir (Tambah Kasir Hanya +1/4 Harga):
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {[
              { count: 1, label: "1 Kasir Utama (Harga Dasar)" },
              { count: 2, label: "2 Kasir (+1/4 Harga)" },
              { count: 3, label: "3 Kasir (+2/4 Harga)" },
              { count: 4, label: "4 Kasir (+3/4 Harga)" },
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

        <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-300">
          Menampilkan harga paket untuk <b>{systemLabel}</b> • Sudah termasuk{" "}
          <b>Full Fitur 100%</b> +{" "}
          <b>1 Akun Owner &amp; {cashierCount} Akun Kasir</b>
          {extraCashiers > 0
            ? ` (termasuk fitur Rekap Penjualan Kasir 1 s/d Kasir ${cashierCount} secara terpisah).`
            : "."}
        </p>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {packages.map((pkg) => {
          const baseNum = parseNumericIDR(pkg.priceText);
          const addOnPerCashier = baseNum ? Math.round(baseNum * 0.25) : 0;
          const totalAddOn = addOnPerCashier * extraCashiers;
          const totalNum = baseNum ? baseNum + totalAddOn : null;
          const displayedPrice = pkg.askPriceOnly
            ? whatsapp.buttonLabels.askPrice || "Tanyakan Harga"
            : totalNum
            ? formatIDR(totalNum)
            : pkg.priceText;

          const waPackageTitle =
            !pkg.askPriceOnly && totalNum
              ? `${
                  selectedSystem === "WASH" ? "KELOKRA WASH (Laundry)" : "KELOKRA POS"
                } • ${pkg.name} — 1 Owner + ${cashierCount} Kasir (Total: ${formatIDR(
                  totalNum
                )})`
              : `${
                  selectedSystem === "WASH" ? "KELOKRA WASH (Laundry)" : "KELOKRA POS"
                } • ${pkg.name}`;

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
                        : "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                    }`}
                  >
                    {pkg.badgeText}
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
                    {pkg.subtitle}
                  </p>
                </div>

                <div className="pt-2 pb-3 border-b border-current/10 space-y-1">
                  <p className="text-2xl sm:text-3xl font-extrabold text-emerald-500">
                    {displayedPrice}
                  </p>
                  <p
                    className={`text-xs ${
                      pkg.highlighted ? "text-slate-300" : "text-slate-500"
                    }`}
                  >
                    Masa Layanan: {pkg.billingPeriod}
                  </p>
                  {baseNum && extraCashiers > 0 && (
                    <p className="text-[11px] font-bold text-emerald-400">
                      Harga dasar {formatIDR(baseNum)} + {extraCashiers} kasir
                      tambahan ({formatIDR(totalAddOn)})
                    </p>
                  )}
                  {baseNum && extraCashiers === 0 && (
                    <p
                      className={`text-[11px] font-semibold ${
                        pkg.highlighted ? "text-emerald-300" : "text-emerald-600"
                      }`}
                    >
                      Tambah kasir ke-2 hanya +{formatIDR(addOnPerCashier)}{" "}
                      (+1/4 harga)
                    </p>
                  )}
                </div>

                <ul className="space-y-2.5 text-xs sm:text-sm">
                  {pkg.features.map((ft, idx) => (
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
                    : `${whatsapp.buttonLabels.package} (${cashierCount} Kasir)`
                }
                source={`${sourcePrefix}_${pkg.id}`}
                className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-bold text-sm transition ${
                  pkg.highlighted
                    ? "bg-emerald-500 hover:bg-emerald-600 text-white"
                    : "bg-[#0F2933] hover:bg-[#091B22] text-white"
                }`}
              />
            </div>
          );
        })}
      </div>

      {/* Summary Table of Base Price vs Extra Cashiers */}
      {showComparisonTable && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs space-y-3">
          <div>
            <h3 className="text-base sm:text-lg font-extrabold text-[#0F2933] dark:text-white">
              Tabel Simulasi Harga &amp; Tambahan Akun Kasir (+1/4 Harga)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Setiap penambahan 1 akun kasir cukup menambah 1/4 (25%) dari harga paket dasar — cocok untuk toko dengan beberapa meja kasir atau pembagian Shift Pagi &amp; Malam.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 font-bold uppercase text-[11px]">
                  <th className="py-3 px-3">Durasi Langganan</th>
                  <th className="py-3 px-3">1 Owner + 1 Kasir (Dasar)</th>
                  <th className="py-3 px-3">Biaya Tambah per 1 Kasir (+1/4)</th>
                  <th className="py-3 px-3">Total 2 Kasir (Kasir 1 &amp; 2)</th>
                  <th className="py-3 px-3">Total 3 Kasir</th>
                  <th className="py-3 px-3">Keuntungan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                <tr>
                  <td className="py-3 px-3 font-extrabold text-[#0F2933] dark:text-white">
                    Paket 1 Bulan
                  </td>
                  <td className="py-3 px-3 font-bold text-emerald-600">
                    Rp 50.000
                  </td>
                  <td className="py-3 px-3 text-slate-600 dark:text-slate-300">
                    +Rp 12.500 / kasir
                  </td>
                  <td className="py-3 px-3 font-bold text-[#0F2933] dark:text-white">
                    Rp 62.500
                  </td>
                  <td className="py-3 px-3 font-bold text-[#0F2933] dark:text-white">
                    Rp 75.000
                  </td>
                  <td className="py-3 px-3 text-xs text-slate-500">
                    Full Fitur (~Rp 1.600/hari)
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-extrabold text-[#0F2933] dark:text-white">
                    Paket 6 Bulan
                  </td>
                  <td className="py-3 px-3 font-bold text-emerald-600">
                    Rp 250.000
                  </td>
                  <td className="py-3 px-3 text-slate-600 dark:text-slate-300">
                    +Rp 62.500 / kasir
                  </td>
                  <td className="py-3 px-3 font-bold text-[#0F2933] dark:text-white">
                    Rp 312.500
                  </td>
                  <td className="py-3 px-3 font-bold text-[#0F2933] dark:text-white">
                    Rp 375.000
                  </td>
                  <td className="py-3 px-3 text-xs font-bold text-emerald-600">
                    Gratis 1 Bulan (Hemat Rp 50.000)
                  </td>
                </tr>
                <tr className="bg-emerald-50/50 dark:bg-emerald-950/20">
                  <td className="py-3 px-3 font-extrabold text-[#0F2933] dark:text-white">
                    Paket 1 Tahun ⭐
                  </td>
                  <td className="py-3 px-3 font-extrabold text-emerald-600">
                    Rp 500.000
                  </td>
                  <td className="py-3 px-3 text-slate-600 dark:text-slate-300">
                    +Rp 125.000 / kasir
                  </td>
                  <td className="py-3 px-3 font-extrabold text-[#0F2933] dark:text-white">
                    Rp 625.000
                  </td>
                  <td className="py-3 px-3 font-extrabold text-[#0F2933] dark:text-white">
                    Rp 750.000
                  </td>
                  <td className="py-3 px-3 text-xs font-bold text-emerald-600">
                    Gratis 2 Bulan (Hemat Rp 100.000)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
