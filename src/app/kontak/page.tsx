import React from "react";
import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { getPublicCmsContent } from "@/lib/promo-db";
import { PublicShell } from "@/components/public/PublicShell";
import { ContactFormClient } from "@/components/public/ContactFormClient";
import { WhatsAppButton } from "@/components/public/WhatsAppButton";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = buildPageMetadata({
  title: "Kontak & Pemesanan",
  description:
    "Hubungi tim resmi KELOKRA via WhatsApp (085764067575), Instagram @kelokra.web.id, atau email kelokra@gmail.com untuk pemesanan, konsultasi & klaim uji coba gratis 25 hari.",
  path: "/kontak",
  keywords: "kontak KELOKRA, order KELOKRA WhatsApp, CS KELOKRA, daftar KELOKRA",
});

export default async function KontakPage() {
  const cms = await getPublicCmsContent();
  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: "Beranda", path: "/" },
    { name: "Kontak", path: "/kontak" },
  ]);

  return (
    <PublicShell cms={cms}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-10">
        <div className="max-w-2xl space-y-3">
          <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-600">
            Hubungi Tim KELOKRA
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F2933] dark:text-white">
            Kontak & Pemesanan Layanan
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Kirim pesan melalui formulir di bawah atau hubungi kami langsung lewat WhatsApp untuk respon cepat.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-5">
            <div className="p-6 rounded-3xl bg-[#0F2933] text-white space-y-4">
              <h2 className="text-lg font-extrabold">Order & Konsultasi WhatsApp</h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Nomor resmi WhatsApp layanan pemesanan dan konsultasi KELOKRA:
              </p>
              <p className="text-lg font-extrabold text-emerald-400 flex items-center gap-2">
                <MessageCircle className="w-5 h-5" />
                <span>{cms.whatsapp.phoneDisplay}</span>
              </p>
              <WhatsAppButton
                whatsapp={cms.whatsapp}
                label={cms.whatsapp.buttonLabels.hero}
                source="kontak_card"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm transition"
              />
            </div>

            <div className="p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3.5 text-sm">
              <div className="flex items-start gap-3">
                <MessageCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-[#0F2933] dark:text-white">WhatsApp / Telepon</p>
                  <a
                    href="https://wa.me/6285764067575"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-emerald-600 hover:underline"
                  >
                    {cms.whatsapp.phoneDisplay || "085764067575"}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="w-4 h-4 shrink-0 mt-1 inline-flex items-center justify-center rounded bg-emerald-500/15 text-emerald-600 font-extrabold text-[10px]">
                  IG
                </span>
                <div>
                  <p className="font-bold text-[#0F2933] dark:text-white">Instagram Resmi</p>
                  <a
                    href={cms.site.socialInstagram || "https://instagram.com/kelokra.web.id"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-emerald-600 hover:underline"
                  >
                    @kelokra.web.id
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-emerald-500 shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-[#0F2933] dark:text-white">Email / Gmail</p>
                  <a
                    href={`mailto:${cms.site.contactEmail || "kelokra@gmail.com"}`}
                    className="text-xs font-semibold text-emerald-600 hover:underline"
                  >
                    {cms.site.contactEmail || "kelokra@gmail.com"}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-emerald-500 shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-[#0F2933] dark:text-white">Layanan</p>
                  <p className="text-xs text-slate-500">{cms.site.contactAddress}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs space-y-5">
            <h2 className="text-lg font-extrabold text-[#0F2933] dark:text-white">
              Formulir Pesan Masuk
            </h2>
            <ContactFormClient />
          </div>
        </div>
      </div>
    </PublicShell>
  );
}
