import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { getPublicCmsContent } from "@/lib/promo-db";
import { PublicShell } from "@/components/public/PublicShell";
import { WhatsAppButton } from "@/components/public/WhatsAppButton";

export const dynamic = "force-dynamic";

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cms = await getPublicCmsContent();
  const article = cms.articles.find(
    (a) => a.slug === slug && a.status === "PUBLISHED"
  );

  if (!article) {
    notFound();
  }

  return (
    <PublicShell cms={cms}>
      <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-6">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Daftar Artikel</span>
        </Link>

        <div className="space-y-3">
          <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
            {article.category}
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0F2933] dark:text-white leading-tight">
            {article.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <User className="w-3.5 h-3.5" />
              {article.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              {article.publishedAt}
            </span>
          </div>
        </div>

        {article.thumbnailUrl && (
          <img
            src={article.thumbnailUrl}
            alt={article.title}
            className="w-full max-h-96 object-cover rounded-2xl border border-slate-200 dark:border-slate-800"
          />
        )}

        <div className="prose prose-slate dark:prose-invert max-w-none space-y-4 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-200">
          {article.content.split(/\n\s*\n/).map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        <div className="mt-10 p-6 rounded-3xl bg-emerald-50 dark:bg-[#0F2933] border border-emerald-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-extrabold text-[#0F2933] dark:text-white">
              Tertarik Menerapkan KELOKRA di Usaha Anda?
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              Konsultasikan langsung lewat WhatsApp bersama tim kami.
            </p>
          </div>
          <WhatsAppButton
            whatsapp={cms.whatsapp}
            label={cms.whatsapp.buttonLabels.navbar}
            source={`blog_${article.slug}`}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm shrink-0"
          />
        </div>
      </article>
    </PublicShell>
  );
}
