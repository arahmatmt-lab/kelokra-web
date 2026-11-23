"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, Calendar, ArrowRight, FileText } from "lucide-react";
import type { BlogArticle } from "@/types/promo";

export function BlogListClient({ articles }: { articles: BlogArticle[] }) {
  const published = articles.filter((a) => a.status === "PUBLISHED");
  const categories = [
    "Semua",
    ...Array.from(new Set(published.map((a) => a.category))),
  ];

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");

  const filtered = published.filter((a) => {
    const matchCat =
      selectedCategory === "Semua" || a.category === selectedCategory;
    const q = query.trim().toLowerCase();
    const matchSearch =
      !q ||
      a.title.toLowerCase().includes(q) ||
      a.excerpt.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-3 justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari artikel atau topik..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:outline-none focus:border-emerald-500"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                selectedCategory === cat
                  ? "bg-emerald-500 text-white"
                  : "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="p-10 text-center rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 text-sm text-slate-500">
          Belum ada artikel yang sesuai dengan pencarian Anda.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filtered.map((art) => (
            <Link
              key={art.id}
              href={`/blog/${art.slug}`}
              className="group rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 overflow-hidden shadow-xs hover:shadow-md hover:border-emerald-400 transition flex flex-col"
            >
              {art.thumbnailUrl ? (
                <img
                  src={art.thumbnailUrl}
                  alt={art.title}
                  className="w-full h-44 object-cover"
                />
              ) : (
                <div className="h-44 bg-gradient-to-br from-emerald-50 to-emerald-100/70 dark:from-[#0F2933] dark:to-emerald-950/60 flex items-center justify-center">
                  <FileText className="w-10 h-10 text-emerald-600 dark:text-emerald-400" />
                </div>
              )}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-bold">
                      {art.category}
                    </span>
                    <span className="text-slate-400 flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {art.publishedAt}
                    </span>
                  </div>
                  <h3 className="text-base font-extrabold text-[#0F2933] dark:text-white group-hover:text-emerald-600 transition line-clamp-2">
                    {art.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                    {art.excerpt}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600">
                  <span>Baca Selengkapnya</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
