"use client";

import React, { useState } from "react";
import { PlayCircle, Maximize2, X } from "lucide-react";
import type { GalleryItem } from "@/types/promo";
import { AppPreviewMockup } from "@/components/AppPreviewMockup";

export function GalleryGridClient({ items }: { items: GalleryItem[] }) {
  const visibleItems = items
    .filter((i) => i.visible)
    .sort((a, b) => a.order - b.order);

  const categories = [
    "Semua",
    ...Array.from(new Set(visibleItems.map((i) => i.category))),
  ];
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const filtered =
    activeCategory === "Semua"
      ? visibleItems
      : visibleItems.filter((i) => i.category === activeCategory);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
              activeCategory === cat
                ? "bg-emerald-500 text-white shadow-sm"
                : "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-emerald-50"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="p-10 text-center rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 text-sm text-slate-500">
          Belum ada media pada kategori ini.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="group cursor-pointer rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 overflow-hidden shadow-sm hover:shadow-md hover:border-emerald-400 transition flex flex-col"
            >
              <div className="relative p-3 bg-slate-50 dark:bg-slate-900 border-b border-slate-100 dark:border-slate-700">
                {item.mediaType === "mockup" && item.mockupKey ? (
                  <AppPreviewMockup variant={item.mockupKey} />
                ) : item.mediaType === "video" ? (
                  <div className="h-48 rounded-xl bg-[#0F2933] flex flex-col items-center justify-center text-white gap-2">
                    <PlayCircle className="w-12 h-12 text-emerald-400" />
                    <span className="text-xs font-bold">Video Demonstrasi</span>
                  </div>
                ) : (
                  <img
                    src={item.url || "/kelokra-logo.png"}
                    alt={item.title}
                    className="w-full h-48 object-cover rounded-xl"
                  />
                )}
                <span className="absolute top-5 right-5 p-1.5 rounded-lg bg-[#0F2933]/80 text-white opacity-0 group-hover:opacity-100 transition">
                  <Maximize2 className="w-3.5 h-3.5" />
                </span>
              </div>

              <div className="p-4 space-y-1.5 flex-1">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold">
                  {item.category}
                </span>
                <h3 className="text-base font-extrabold text-[#0F2933] dark:text-white">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 bg-[#091B22]/80 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-2xl"
          >
            <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold text-emerald-600">
                  {selectedItem.category}
                </span>
                <h4 className="text-base font-extrabold text-[#0F2933] dark:text-white">
                  {selectedItem.title}
                </h4>
              </div>
              <button
                onClick={() => setSelectedItem(null)}
                className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 bg-slate-50 dark:bg-slate-950 max-h-[75vh] overflow-y-auto">
              {selectedItem.mediaType === "mockup" && selectedItem.mockupKey ? (
                <AppPreviewMockup variant={selectedItem.mockupKey} />
              ) : selectedItem.mediaType === "video" ? (
                selectedItem.url.includes("youtube.com") ||
                selectedItem.url.includes("youtu.be") ? (
                  <iframe
                    src={selectedItem.url.replace("watch?v=", "embed/")}
                    className="w-full aspect-video rounded-xl"
                    allowFullScreen
                  />
                ) : (
                  <video
                    src={selectedItem.url}
                    controls
                    className="w-full rounded-xl max-h-[60vh]"
                  />
                )
              ) : (
                <img
                  src={selectedItem.url}
                  alt={selectedItem.title}
                  className="w-full max-h-[65vh] object-contain rounded-xl mx-auto"
                />
              )}
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-4">
                {selectedItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
