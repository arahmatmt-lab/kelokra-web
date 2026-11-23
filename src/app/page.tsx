import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Star, Sparkles } from "lucide-react";
import { getPublicCmsContent } from "@/lib/promo-db";
import { PublicShell } from "@/components/public/PublicShell";
import { WhatsAppButton } from "@/components/public/WhatsAppButton";
import { DynamicIcon } from "@/components/DynamicIcon";
import { AppPreviewMockup } from "@/components/AppPreviewMockup";

export const dynamic = "force-dynamic";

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
    .sort((a, b) => a.order - b.order)
    .slice(0, 4);

  return (
    <PublicShell cms={cms}>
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
                href="/fitur"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-emerald-400 text-[#0F2933] dark:text-white font-bold text-sm transition"
              >
                <span>{cms.home.heroSecondaryCta || "Lihat Fitur"}</span>
                <ArrowRight className="w-4 h-4 text-emerald-500" />
              </Link>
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
              Preview antarmuka KELOKRA POS • Terhubung langsung dengan database Cloud & Mode Offline
            </p>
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
              href="/fitur"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-600 hover:underline shrink-0"
            >
              <span>Lihat Semua Fitur ({activeFeatures.length})</span>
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
              Pilih Paket Sesuai Skala Operasional Toko Anda
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {visiblePackages.map((pkg) => (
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
                        pkg.highlighted ? "text-slate-300" : "text-slate-500 dark:text-slate-400"
                      }`}
                    >
                      {pkg.subtitle}
                    </p>
                  </div>
                  <div className="pt-2 pb-3 border-b border-current/10">
                    <p className="text-2xl font-extrabold text-emerald-500">
                      {pkg.askPriceOnly
                        ? cms.whatsapp.buttonLabels.askPrice || "Tanyakan Harga"
                        : pkg.priceText}
                    </p>
                    <p
                      className={`text-xs mt-0.5 ${
                        pkg.highlighted ? "text-slate-300" : "text-slate-500"
                      }`}
                    >
                      {pkg.billingPeriod}
                    </p>
                  </div>
                  <ul className="space-y-2.5 text-xs sm:text-sm">
                    {pkg.features.map((ft, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{ft}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <WhatsAppButton
                  whatsapp={cms.whatsapp}
                  packageName={pkg.name}
                  label={
                    pkg.askPriceOnly
                      ? cms.whatsapp.buttonLabels.askPrice
                      : cms.whatsapp.buttonLabels.package
                  }
                  source={`home_pkg_${pkg.id}`}
                  className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-sm transition ${
                    pkg.highlighted
                      ? "bg-emerald-500 hover:bg-emerald-600 text-white"
                      : "bg-[#0F2933] hover:bg-[#091B22] text-white"
                  }`}
                />
              </div>
            ))}
          </div>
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

      {/* Quick FAQ & Closing CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-12">
        {visibleFaqs.length > 0 && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-extrabold text-[#0F2933] dark:text-white">
                Pertanyaan Umum (FAQ)
              </h2>
              <Link
                href="/faq"
                className="text-xs sm:text-sm font-bold text-emerald-600 hover:underline"
              >
                Lihat Semua FAQ →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {visibleFaqs.map((f) => (
                <div
                  key={f.id}
                  className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-1.5"
                >
                  <h3 className="text-sm font-extrabold text-[#0F2933] dark:text-white">
                    {f.question}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {f.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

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
