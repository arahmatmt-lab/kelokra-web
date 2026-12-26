import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Star,
  Sparkles,
  Store,
  Shirt,
  Building2,
  Globe,
} from "lucide-react";
import { getPublicCmsContent } from "@/lib/promo-db";
import { PublicShell } from "@/components/public/PublicShell";
import { WhatsAppButton } from "@/components/public/WhatsAppButton";
import { PricingPackagesSection } from "@/components/public/PricingPackagesSection";
import { FaqAccordionClient } from "@/components/public/FaqAccordionClient";
import { DynamicIcon } from "@/components/DynamicIcon";
import { AppPreviewMockup } from "@/components/AppPreviewMockup";
import { buildFaqJsonLd, buildPageMetadata } from "@/lib/seo";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const cms = await getPublicCmsContent();
  return buildPageMetadata({
    absoluteTitle:
      cms.seo.metaTitle ||
      "KELOKRA — Sistem Kasir POS, Laundry (WASH) & Manajemen Kos (STAY) Cloud",
    description: cms.seo.metaDescription,
    path: "/",
    keywords: cms.seo.keywords,
    ogImage: cms.seo.ogImageUrl || "/og-image.png",
  });
}

export default async function HomePage() {
  const cms = await getPublicCmsContent();
  const activeFeatures = cms.features
    .filter((f) => f.active)
    .sort((a, b) => a.order - b.order);
  const visiblePackages = cms.packages
    .filter((p) => p.visible)
    .sort((a, b) => a.order - b.order);
  const visibleTestimonials = cms.testimonials
    .filter((t) => t.visible)
    .sort((a, b) => a.order - b.order);
  const visibleFaqs = cms.faqs
    .filter((f) => f.visible)
    .sort((a, b) => a.order - b.order);
  const faqJsonLd = buildFaqJsonLd(visibleFaqs);

  return (
    <PublicShell cms={cms}>
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50/70 via-white to-white dark:from-[#0F2933] dark:via-[#091B22] dark:to-[#091B22] border-b border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{cms.home.heroBadge}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F2933] dark:text-white leading-tight tracking-tight">
              {cms.home.heroTitle}
            </h1>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
              {cms.home.heroSubtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {cms.whatsapp.enabled && cms.whatsapp.positions.hero && (
                <WhatsAppButton
                  whatsapp={cms.whatsapp}
                  label={cms.whatsapp.buttonLabels.hero}
                  source="hero"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm shadow-md transition"
                />
              )}
              <Link
                href="/produk/pos"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-emerald-400 text-[#0F2933] dark:text-white font-bold text-sm transition"
              >
                <span>Lihat Produk</span>
                <ArrowRight className="w-4 h-4 text-emerald-500" />
              </Link>
            </div>

            <div className="inline-flex flex-wrap items-center gap-2 px-4 py-2.5 rounded-2xl bg-amber-50 dark:bg-amber-500/10 border border-amber-300/70 dark:border-amber-500/30 text-amber-900 dark:text-amber-200 text-xs font-bold">
              <span>🎉 PROMO SPESIAL:</span>
              <span>Gratis Uji Coba 25 Hari Full Fitur (Tanpa Syarat Ribet!)</span>
            </div>

            {cms.home.showStats && cms.home.stats.length > 0 && (
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200/80 dark:border-slate-800">
                {cms.home.stats.map((st) => (
                  <div key={st.id}>
                    <p className="text-base sm:text-lg font-extrabold text-emerald-600 dark:text-emerald-400">
                      {st.value}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                      {st.label}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-6 space-y-3">
            <AppPreviewMockup variant="dashboard" />
            <p className="text-[11px] text-center text-slate-500 dark:text-slate-400">
              Preview antarmuka KELOKRA • Bisa dicoba <b>Gratis 25 Hari Full Fitur</b>
            </p>
          </div>
        </div>
      </section>

      {/* Ekosistem 4 Produk & Layanan KELOKRA (POS, WASH, STAY, WEB) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 sm:pt-16 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-xs font-extrabold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Ekosistem Produk &amp; Layanan KELOKRA</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2933] dark:text-white">
            4 Solusi Digital untuk Bisnis Anda
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            Aplikasi cloud bisa dicoba <b>GRATIS 25 Hari Full Fitur</b> — tersedia juga <b>jasa pembuatan website</b> mulai <b>Rp 500.000</b> dengan konsultasi harga via WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {/* Card 1: KELOKRA POS */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-400 shadow-sm transition flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0">
                  <Store className="w-6 h-6" />
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[11px] font-extrabold whitespace-nowrap">
                  Mulai Rp 50rb/bln
                </span>
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-[#0F2933] dark:text-white">
                  KELOKRA POS
                </h3>
                <p className="text-xs font-semibold text-emerald-600 mt-0.5">
                  Kasir Multi-Usaha • Kafe, Ritel, Barbershop, Bengkel
                </p>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Sistem kasir pintar dengan barcode scanner, kontrol stok &amp; stok opname, HPP, cetak struk thermal 58/80mm, shift laci kasir, hingga mode offline PWA.
              </p>
              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>Cepat di HP, Tablet, &amp; Laptop + Offline Tunai</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>Kontrol Stok, HPP, &amp; Laba Rugi Real-Time</span>
                </li>
              </ul>
            </div>
            <Link
              href="/produk/pos"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-xs sm:text-sm transition"
            >
              <span>Detail KELOKRA POS</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Card 2: KELOKRA WASH */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-sky-400 shadow-sm transition flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="w-12 h-12 rounded-2xl bg-sky-500/10 text-sky-600 flex items-center justify-center shrink-0">
                  <Shirt className="w-6 h-6" />
                </div>
                <span className="px-2.5 py-1 rounded-full bg-sky-50 dark:bg-sky-500/15 text-sky-700 dark:text-sky-300 text-[11px] font-extrabold whitespace-nowrap">
                  Mulai Rp 50rb/bln
                </span>
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-[#0F2933] dark:text-white">
                  KELOKRA WASH
                </h3>
                <p className="text-xs font-semibold text-sky-600 mt-0.5">
                  Khusus Laundry Kiloan, Satuan, Express &amp; Setrika
                </p>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Dirancang khusus operasional laundry: input berat kg/pcs, jadwal estimasi selesai, tracking status cucian, layanan antar-jemput, dan kirim nota WA otomatis.
              </p>
              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                  <span>Nota Digital WA Otomatis &amp; Tracking Cucian</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                  <span>Bayar Lunas, DP, atau Bayar Saat Diambil</span>
                </li>
              </ul>
            </div>
            <Link
              href="/produk/wash"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-extrabold text-xs sm:text-sm transition"
            >
              <span>Detail KELOKRA WASH</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Card 3: KELOKRA STAY */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 shadow-sm transition flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                  <Building2 className="w-6 h-6" />
                </div>
                <span className="px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 text-[11px] font-extrabold whitespace-nowrap">
                  Mulai Rp 60rb/bln
                </span>
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-[#0F2933] dark:text-white">
                  KELOKRA STAY
                </h3>
                <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 mt-0.5">
                  Khusus Kos Putra/Putri, Residence &amp; Kontrakan
                </p>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Kelola peta kamar, check-in &amp; E-Kontrak PDF, saklar listrik/air/WiFi fleksibel, status bayar per kamar &amp; nama penyewa, plus <b>Portal Anak Kos (Cetak PDF)</b>.
              </p>
              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                  <span>Portal Anak Kos Publik: Cek Status &amp; PDF</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                  <span>Saklar Listrik kWh / Air m³ / WiFi &amp; WA</span>
                </li>
              </ul>
            </div>
            <Link
              href="/produk/stay"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs sm:text-sm transition"
            >
              <span>Detail KELOKRA STAY</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Card 4: KELOKRA WEB (Spotlight New Service) */}
          <div className="p-6 rounded-3xl bg-[#0F2933] text-white border-2 border-violet-400/60 shadow-xl ring-2 ring-violet-500/20 flex flex-col justify-between space-y-5 relative overflow-hidden">
            <div className="absolute -right-8 -top-8 w-28 h-28 rounded-full bg-violet-500/25 blur-2xl pointer-events-none" />
            <div className="space-y-4 relative">
              <div className="flex items-center justify-between gap-2">
                <div className="w-12 h-12 rounded-2xl bg-violet-500/20 border border-violet-400/30 text-violet-300 flex items-center justify-center shrink-0">
                  <Globe className="w-6 h-6" />
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded-full bg-amber-400 text-[#0F2933] text-[10px] font-extrabold uppercase">
                    Baru
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-extrabold whitespace-nowrap">
                    Mulai 500k
                  </span>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-white">
                  KELOKRA WEB
                </h3>
                <p className="text-xs font-semibold text-violet-300 mt-0.5">
                  Jasa Pembuatan Website • Konsultasi Harga via WA
                </p>
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                Butuh website untuk bisnis, UMKM, company profile, landing page, katalog, atau sistem custom? <b>Dimulai Rp 500.000 saja</b> — konsultasikan harga &amp; fitur via chat WA!
              </p>
              <ul className="space-y-1.5 text-xs text-slate-200">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Responsif HP &amp; Laptop + Integrasi WhatsApp</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Desain Modern, SEO Dasar &amp; Konsultasi Gratis</span>
                </li>
              </ul>
            </div>
            <Link
              href="/produk/web"
              className="relative w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-extrabold text-xs sm:text-sm shadow-md transition"
            >
              <span>Info Jasa Buat Website</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-16 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2933] dark:text-white">
            {cms.home.benefitsTitle}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {cms.home.benefitsSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {cms.home.benefits.map((b) => (
            <div
              key={b.id}
              className="p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs hover:border-emerald-400 transition space-y-3"
            >
              <div className="w-11 h-11 rounded-2xl bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <DynamicIcon name={b.icon} className="w-5 h-5" />
              </div>
              <h3 className="text-base font-extrabold text-[#0F2933] dark:text-white">
                {b.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {b.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Active Features Preview */}
      <section className="bg-emerald-50/40 dark:bg-[#0F2933]/40 border-y border-slate-200/70 dark:border-slate-800 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-xl">
              <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-600">
                Fitur Aktif KELOKRA POS
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2933] dark:text-white">
                Semua Modul Kasir & Inventaris yang Benar-Benar Siap Pakai
              </h2>
            </div>
            <Link
              href="/produk/pos"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-600 hover:underline shrink-0"
            >
              <span>Lihat Detail Produk ({activeFeatures.length} Modul)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {activeFeatures.slice(0, 6).map((feat) => (
              <div
                key={feat.id}
                className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
                    <DynamicIcon name={feat.icon} className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {feat.category}
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-[#0F2933] dark:text-white">
                  {feat.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages Preview */}
      {visiblePackages.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-16 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-600">
              Pilihan Paket Layanan
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2933] dark:text-white">
              Semua Fitur Aktif 100%, Pilih Durasi &amp; Jumlah Kasir
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              KELOKRA POS &amp; WASH mulai <b>Rp 50.000/bln</b> • KELOKRA STAY mulai <b>Rp 60.000/bln</b> (+10rb/paket) • Jasa Pembuatan Website (<b>KELOKRA WEB</b>) mulai <b>Rp 500.000</b> (konsultasi harga via WA).
            </p>
          </div>

          <PricingPackagesSection
            packages={visiblePackages}
            whatsapp={cms.whatsapp}
            sourcePrefix="home_pkg"
            showComparisonTable={true}
          />
        </section>
      )}

      {/* Optional Verified Testimonials */}
      {visibleTestimonials.length > 0 && (
        <section className="bg-slate-50 dark:bg-slate-900/60 border-y border-slate-200/70 dark:border-slate-800 py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-extrabold text-[#0F2933] dark:text-white">
                Pengalaman Pelanggan
              </h2>
              <Link
                href="/testimoni"
                className="text-xs sm:text-sm font-bold text-emerald-600 hover:underline"
              >
                Lihat Semua →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {visibleTestimonials.slice(0, 3).map((t) => (
                <div
                  key={t.id}
                  className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3"
                >
                  <div className="flex gap-1 text-amber-400">
                    {Array.from({ length: Math.max(1, Math.min(5, t.rating)) }).map(
                      (_, idx) => (
                        <Star key={idx} className="w-4 h-4 fill-amber-400" />
                      )
                    )}
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    &ldquo;{t.comment}&rdquo;
                  </p>
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                    <p className="text-sm font-extrabold text-[#0F2933] dark:text-white">
                      {t.customerName}
                    </p>
                    <p className="text-xs text-emerald-600 font-semibold">
                      {t.businessName}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Pertanyaan Umum (FAQ) — Visibel & Sesuai Schema FAQPage */}
      {visibleFaqs.length > 0 && (
        <section
          id="faq"
          className="max-w-4xl mx-auto px-4 sm:px-6 pt-14 pb-4 space-y-8"
        >
          <div className="text-center space-y-2.5">
            <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-600">
              Pertanyaan Umum (FAQ)
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2933] dark:text-white">
              Hal yang Sering Ditanyakan Seputar KELOKRA
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              Informasi singkat mengenai KELOKRA POS, WASH, STAY, jasa pembuatan website (KELOKRA WEB), harga paket, dan uji coba gratis 25 hari.
            </p>
          </div>
          <FaqAccordionClient items={visibleFaqs} />
        </section>
      )}

      {/* Closing CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-12">
        <div className="rounded-3xl bg-gradient-to-r from-[#0F2933] via-[#133B49] to-emerald-800 text-white p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              {cms.home.closingTitle}
            </h2>
            <p className="text-sm text-slate-200 leading-relaxed">
              {cms.home.closingSubtitle}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <WhatsAppButton
              whatsapp={cms.whatsapp}
              label={cms.whatsapp.buttonLabels.hero}
              source="home_closing"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-extrabold text-sm shadow-md transition"
            />
            <Link
              href="/kontak"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm transition"
            >
              <span>Kirim Pesan Kontak</span>
            </Link>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
