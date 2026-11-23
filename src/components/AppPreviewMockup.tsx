import React from "react";
import {
  BarChart3,
  Boxes,
  CheckCircle2,
  CreditCard,
  LayoutDashboard,
  Package,
  Printer,
  QrCode,
  ShoppingCart,
  TrendingUp,
} from "lucide-react";

export function AppPreviewMockup({
  variant = "dashboard",
}: {
  variant?: "dashboard" | "pos" | "products" | "reports" | "settings";
}) {
  return (
    <div className="w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 shadow-sm">
      {/* Top Browser Frame */}
      <div className="px-3.5 py-2 bg-[#0F2933] flex items-center justify-between text-white">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
        </div>
        <span className="text-[10px] font-semibold text-emerald-300 tracking-wide">
          pos.kelokra.web.id
        </span>
        <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold">
          Cloud Neon
        </span>
      </div>

      <div className="grid grid-cols-12 min-h-[210px]">
        {/* Mini Sidebar */}
        <div className="col-span-3 bg-[#0F2933] text-slate-300 p-2.5 space-y-1.5 text-[10px]">
          {[
            { id: "dashboard", label: "Dashboard", Icon: LayoutDashboard },
            { id: "pos", label: "Kasir POS", Icon: ShoppingCart },
            { id: "products", label: "Produk", Icon: Package },
            { id: "reports", label: "Laporan", Icon: BarChart3 },
            { id: "settings", label: "Pembayaran", Icon: CreditCard },
          ].map(({ id, label, Icon }) => {
            const active = variant === id;
            return (
              <div
                key={id}
                className={`flex items-center gap-1.5 px-2 py-1.5 rounded-lg font-semibold ${
                  active ? "bg-emerald-500 text-white" : "text-slate-300/80"
                }`}
              >
                <Icon className="w-3 h-3 shrink-0" />
                <span className="truncate">{label}</span>
              </div>
            );
          })}
        </div>

        {/* Dynamic Content Area */}
        <div className="col-span-9 p-3.5 space-y-3 bg-[#F8FAFC] dark:bg-slate-900">
          {variant === "dashboard" && (
            <>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: "Omzet Hari Ini", val: "Rp 2.450.000", accent: "text-emerald-600" },
                  { label: "Transaksi", val: "48 Nota", accent: "text-[#0F2933] dark:text-white" },
                  { label: "Laba Bersih", val: "Rp 780.000", accent: "text-emerald-600" },
                ].map((c) => (
                  <div
                    key={c.label}
                    className="bg-white dark:bg-slate-800 rounded-xl p-2 border border-slate-200/80 dark:border-slate-700"
                  >
                    <p className="text-[9px] text-slate-400">{c.label}</p>
                    <p className={`text-[11px] font-extrabold mt-0.5 ${c.accent}`}>
                      {c.val}
                    </p>
                  </div>
                ))}
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-2.5 border border-slate-200/80 dark:border-slate-700">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold text-[#0F2933] dark:text-white flex items-center gap-1">
                    <TrendingUp className="w-3 h-3 text-emerald-500" />
                    Grafik Penjualan per Jam
                  </span>
                  <span className="text-[9px] text-emerald-600 font-bold">Real-Time</span>
                </div>
                <div className="flex items-end gap-1.5 h-16 pt-2">
                  {[30, 50, 40, 75, 92, 65, 85, 60].map((h, idx) => (
                    <div
                      key={idx}
                      style={{ height: `${h}%` }}
                      className="flex-1 rounded-t-md bg-gradient-to-t from-emerald-600 to-emerald-400"
                    />
                  ))}
                </div>
              </div>
            </>
          )}

          {variant === "pos" && (
            <div className="grid grid-cols-12 gap-2.5">
              <div className="col-span-7 grid grid-cols-2 gap-2">
                {["Kopi Susu Gula Aren", "Matcha Latte", "Croissant Butter", "Air Mineral"].map(
                  (name, i) => (
                    <div
                      key={name}
                      className="bg-white dark:bg-slate-800 p-2 rounded-xl border border-slate-200 dark:border-slate-700"
                    >
                      <div className="h-7 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 flex items-center justify-center mb-1">
                        <ShoppingCart className="w-3.5 h-3.5 text-emerald-600" />
                      </div>
                      <p className="text-[9.5px] font-bold truncate text-[#0F2933] dark:text-white">
                        {name}
                      </p>
                      <p className="text-[9px] text-emerald-600 font-extrabold">
                        Rp {(18 - i * 2) * 1000}
                      </p>
                    </div>
                  )
                )}
              </div>
              <div className="col-span-5 bg-white dark:bg-slate-800 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col justify-between space-y-2">
                <div className="space-y-1">
                  <p className="text-[10px] font-extrabold text-[#0F2933] dark:text-white">
                    Keranjang (3 Item)
                  </p>
                  <div className="text-[9px] text-slate-500 flex justify-between">
                    <span>Kopi Susu ×2</span>
                    <span>36.000</span>
                  </div>
                  <div className="text-[9px] text-slate-500 flex justify-between">
                    <span>Croissant ×1</span>
                    <span>14.000</span>
                  </div>
                </div>
                <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-700">
                  <div className="flex justify-between text-[10px] font-extrabold text-emerald-600">
                    <span>TOTAL</span>
                    <span>Rp 50.000</span>
                  </div>
                  <div className="grid grid-cols-3 gap-1 text-[8px] font-bold text-center">
                    <span className="py-1 rounded bg-emerald-50 text-emerald-700">Tunai</span>
                    <span className="py-1 rounded bg-slate-100 text-slate-600">QRIS</span>
                    <span className="py-1 rounded bg-slate-100 text-slate-600">Bank</span>
                  </div>
                  <div className="py-1.5 rounded-lg bg-emerald-500 text-white text-[9.5px] font-bold text-center">
                    Bayar Sekarang
                  </div>
                </div>
              </div>
            </div>
          )}

          {variant === "products" && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold text-[#0F2933] dark:text-white flex items-center gap-1">
                  <Boxes className="w-3.5 h-3.5 text-emerald-500" />
                  Katalog Produk & Stok Minimum
                </span>
                <span className="px-2 py-0.5 rounded-lg bg-emerald-500 text-white text-[9px] font-bold">
                  + Tambah Produk
                </span>
              </div>
              {[
                { n: "Espresso Blend 250g", hpp: "45.000", jual: "75.000", stok: "34 pcs", low: false },
                { n: "Susu UHT Full Cream", hpp: "16.500", jual: "22.000", stok: "4 pcs (Menipis)", low: true },
                { n: "Sirup Gula Aren 1L", hpp: "28.000", jual: "45.000", stok: "18 btl", low: false },
              ].map((item) => (
                <div
                  key={item.n}
                  className="bg-white dark:bg-slate-800 p-2 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-between text-[9.5px]"
                >
                  <div>
                    <p className="font-bold text-[#0F2933] dark:text-white">{item.n}</p>
                    <p className="text-slate-400 text-[8.5px]">
                      HPP Rp {item.hpp} • Jual Rp {item.jual}
                    </p>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full font-bold text-[8.5px] ${
                      item.low ? "bg-amber-100 text-amber-800" : "bg-emerald-50 text-emerald-700"
                    }`}
                  >
                    {item.stok}
                  </span>
                </div>
              ))}
            </div>
          )}

          {variant === "reports" && (
            <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-slate-200 dark:border-slate-700 space-y-2 text-[9.5px]">
              <div className="flex items-center justify-between pb-1.5 border-b border-slate-100 dark:border-slate-700">
                <span className="font-extrabold text-[#0F2933] dark:text-white">
                  Perhitungan Laba Rugi Standar KELOKRA
                </span>
                <span className="px-2 py-0.5 rounded bg-[#0F2933] text-white text-[8.5px] font-bold">
                  Export CSV
                </span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Omzet Bersih (Penjualan - Diskon - Retur)</span>
                <span className="font-bold text-[#0F2933] dark:text-white">Rp 14.850.000</span>
              </div>
              <div className="flex justify-between text-rose-500">
                <span>HPP (Snapshot Average Cost)</span>
                <span className="font-bold">- Rp 8.420.000</span>
              </div>
              <div className="flex justify-between text-rose-500">
                <span>Pengeluaran Operasional Toko</span>
                <span className="font-bold">- Rp 1.650.000</span>
              </div>
              <div className="flex justify-between bg-emerald-500 text-white px-2.5 py-1.5 rounded-lg font-extrabold">
                <span>= Laba Operasional Bersih</span>
                <span>Rp 4.780.000</span>
              </div>
            </div>
          )}

          {variant === "settings" && (
            <div className="grid grid-cols-2 gap-2.5 text-[9.5px]">
              <div className="bg-white dark:bg-slate-800 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 space-y-1.5">
                <div className="flex items-center gap-1.5 font-extrabold text-[#0F2933] dark:text-white">
                  <QrCode className="w-3.5 h-3.5 text-emerald-500" />
                  <span>QRIS & Transfer</span>
                </div>
                <p className="text-[8.5px] text-slate-500">
                  Upload QRIS Toko & aktifkan rekening BCA / DANA / GoPay.
                </p>
                <span className="inline-flex items-center gap-1 text-emerald-600 font-bold text-[8.5px]">
                  <CheckCircle2 className="w-3 h-3" /> Aktif di Layar Kasir
                </span>
              </div>
              <div className="bg-white dark:bg-slate-800 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 space-y-1.5">
                <div className="flex items-center gap-1.5 font-extrabold text-[#0F2933] dark:text-white">
                  <Printer className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Thermal 58mm / 80mm</span>
                </div>
                <p className="text-[8.5px] text-slate-500">
                  Cetak struk thermal instan atau kirim nota ke WhatsApp pelanggan.
                </p>
                <span className="inline-flex items-center gap-1 text-emerald-600 font-bold text-[8.5px]">
                  <CheckCircle2 className="w-3 h-3" /> Siap Cetak
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
