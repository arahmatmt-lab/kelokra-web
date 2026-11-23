"use client";

import React, { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Eye,
  EyeOff,
  Plus,
  Search,
  Trash2,
  Upload,
} from "lucide-react";
import type {
  BlogArticle,
  FaqItem,
  FeatureItem,
  GalleryItem,
  PricingPackage,
  PromoCmsContent,
  TestimonialItem,
} from "@/types/promo";
import { AVAILABLE_ICON_NAMES } from "@/components/DynamicIcon";

interface CatalogEditorsProps {
  section: "features" | "gallery" | "packages" | "testimonials" | "articles" | "faqs";
  cms: PromoCmsContent;
  onUpdateCms: (nextCms: PromoCmsContent, sectionName: string) => Promise<void>;
  saving: boolean;
}

function makeSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 80);
}

export function CmsCatalogEditors({
  section,
  cms,
  onUpdateCms,
  saving,
}: CatalogEditorsProps) {
  const [gallerySearch, setGallerySearch] = useState("");
  const [galleryCatFilter, setGalleryCatFilter] = useState("Semua");

  const [confirmDelete, setConfirmDelete] = useState<{
    type: string;
    id: string;
    label: string;
  } | null>(null);

  const executeDelete = async () => {
    if (!confirmDelete) return;
    const { type, id } = confirmDelete;
    setConfirmDelete(null);

    if (type === "feature") {
      await onUpdateCms(
        { ...cms, features: cms.features.filter((f) => f.id !== id) },
        "Kelola Fitur"
      );
    } else if (type === "gallery") {
      await onUpdateCms(
        { ...cms, gallery: cms.gallery.filter((g) => g.id !== id) },
        "Galeri & Media"
      );
    } else if (type === "package") {
      await onUpdateCms(
        { ...cms, packages: cms.packages.filter((p) => p.id !== id) },
        "Paket Harga"
      );
    } else if (type === "testimonial") {
      await onUpdateCms(
        { ...cms, testimonials: cms.testimonials.filter((t) => t.id !== id) },
        "Testimoni"
      );
    } else if (type === "article") {
      await onUpdateCms(
        { ...cms, articles: cms.articles.filter((a) => a.id !== id) },
        "Artikel & Blog"
      );
    } else if (type === "faq") {
      await onUpdateCms(
        { ...cms, faqs: cms.faqs.filter((f) => f.id !== id) },
        "FAQ"
      );
    }
  };

  // Helper to move ordered arrays up/down
  const moveOrdered = <T extends { order: number }>(
    list: T[],
    index: number,
    dir: -1 | 1
  ): T[] => {
    const sorted = [...list].sort((a, b) => a.order - b.order);
    const target = index + dir;
    if (target < 0 || target >= sorted.length) return sorted;
    const tmp = sorted[index];
    sorted[index] = sorted[target];
    sorted[target] = tmp;
    return sorted.map((item, idx) => ({ ...item, order: idx + 1 }));
  };

  return (
    <div className="space-y-6">
      {/* 1. KELOLA FITUR */}
      {section === "features" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-[#0F2933] dark:text-white">
                Kelola Fitur Sistem Kasir
              </h2>
              <p className="text-xs text-slate-500">
                Pastikan fitur yang diaktifkan sesuai dengan modul yang berjalan di aplikasi KELOKRA.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                const newFeat: FeatureItem = {
                  id: `feat-${Date.now()}`,
                  title: "Fitur Baru KELOKRA",
                  description: "Jelaskan manfaat fitur ini secara singkat dan akurat.",
                  category: "Operasional",
                  icon: "CheckCircle2",
                  active: true,
                  order: cms.features.length + 1,
                };
                void onUpdateCms(
                  { ...cms, features: [...cms.features, newFeat] },
                  "Kelola Fitur"
                );
              }}
              className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold inline-flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Fitur</span>
            </button>
          </div>

          <div className="space-y-3">
            {[...cms.features]
              .sort((a, b) => a.order - b.order)
              .map((feat, idx) => (
                <div
                  key={feat.id}
                  className="p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 space-y-3"
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                    <div className="md:col-span-5">
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">
                        Nama Fitur
                      </label>
                      <input
                        type="text"
                        value={feat.title}
                        onChange={(e) => {
                          const updated = cms.features.map((f) =>
                            f.id === feat.id ? { ...f, title: e.target.value } : f
                          );
                          void onUpdateCms({ ...cms, features: updated }, "Kelola Fitur");
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-xs font-bold"
                      />
                    </div>
                    <div className="md:col-span-3">
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">
                        Kategori
                      </label>
                      <input
                        type="text"
                        value={feat.category}
                        onChange={(e) => {
                          const updated = cms.features.map((f) =>
                            f.id === feat.id ? { ...f, category: e.target.value } : f
                          );
                          void onUpdateCms({ ...cms, features: updated }, "Kelola Fitur");
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-xs"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">
                        Ikon
                      </label>
                      <select
                        value={feat.icon}
                        onChange={(e) => {
                          const updated = cms.features.map((f) =>
                            f.id === feat.id ? { ...f, icon: e.target.value } : f
                          );
                          void onUpdateCms({ ...cms, features: updated }, "Kelola Fitur");
                        }}
                        className="w-full px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                      >
                        {AVAILABLE_ICON_NAMES.map((ic) => (
                          <option key={ic} value={ic}>
                            {ic}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="md:col-span-2 flex items-end justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          const reordered = moveOrdered(cms.features, idx, -1);
                          void onUpdateCms({ ...cms, features: reordered }, "Kelola Fitur");
                        }}
                        title="Naik"
                        className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const reordered = moveOrdered(cms.features, idx, 1);
                          void onUpdateCms({ ...cms, features: reordered }, "Kelola Fitur");
                        }}
                        title="Turun"
                        className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const updated = cms.features.map((f) =>
                            f.id === feat.id ? { ...f, active: !f.active } : f
                          );
                          void onUpdateCms({ ...cms, features: updated }, "Kelola Fitur");
                        }}
                        title={feat.active ? "Nonaktifkan" : "Aktifkan"}
                        className={`p-2 rounded-lg border ${
                          feat.active
                            ? "border-emerald-300 bg-emerald-50 text-emerald-700"
                            : "border-slate-200 text-slate-400"
                        }`}
                      >
                        {feat.active ? (
                          <Eye className="w-3.5 h-3.5" />
                        ) : (
                          <EyeOff className="w-3.5 h-3.5" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setConfirmDelete({
                            type: "feature",
                            id: feat.id,
                            label: feat.title,
                          })
                        }
                        title="Hapus"
                        className="p-2 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <textarea
                    rows={2}
                    value={feat.description}
                    onChange={(e) => {
                      const updated = cms.features.map((f) =>
                        f.id === feat.id ? { ...f, description: e.target.value } : f
                      );
                      void onUpdateCms({ ...cms, features: updated }, "Kelola Fitur");
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-xs"
                  />
                </div>
              ))}
          </div>
        </div>
      )}

      {/* 2. GALERI & MEDIA */}
      {section === "gallery" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-[#0F2933] dark:text-white">
                Galeri & Media Preview Aplikasi
              </h2>
              <p className="text-xs text-slate-500">
                Upload screenshot PNG/JPG atau tambahkan URL video demo YouTube/MP4 per kategori.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                const newItem: GalleryItem = {
                  id: `gal-${Date.now()}`,
                  title: "Screenshot Baru KELOKRA",
                  category: "Kasir POS",
                  mediaType: "image",
                  url: "/kelokra-logo.png",
                  caption: "Deskripsi singkat tampilan aplikasi ini.",
                  visible: true,
                  order: cms.gallery.length + 1,
                };
                void onUpdateCms(
                  { ...cms, gallery: [...cms.gallery, newItem] },
                  "Galeri & Media"
                );
              }}
              className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold inline-flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Media</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={gallerySearch}
                onChange={(e) => setGallerySearch(e.target.value)}
                placeholder="Cari media galeri..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
              />
            </div>
            <select
              value={galleryCatFilter}
              onChange={(e) => setGalleryCatFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold"
            >
              <option value="Semua">Semua Kategori</option>
              <option value="Dashboard">Dashboard</option>
              <option value="Kasir POS">Kasir POS</option>
              <option value="Produk & Stok">Produk & Stok</option>
              <option value="Laporan">Laporan</option>
              <option value="Pengaturan">Pengaturan</option>
              <option value="Video Demo">Video Demo</option>
            </select>
          </div>

          <div className="space-y-3">
            {cms.gallery
              .filter((g) => {
                const matchCat =
                  galleryCatFilter === "Semua" || g.category === galleryCatFilter;
                const matchQ =
                  !gallerySearch.trim() ||
                  g.title.toLowerCase().includes(gallerySearch.toLowerCase()) ||
                  g.caption.toLowerCase().includes(gallerySearch.toLowerCase());
                return matchCat && matchQ;
              })
              .sort((a, b) => a.order - b.order)
              .map((g) => (
                <div
                  key={g.id}
                  className="p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 space-y-3"
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                    <div className="md:col-span-4">
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">
                        Judul Media
                      </label>
                      <input
                        type="text"
                        value={g.title}
                        onChange={(e) => {
                          const updated = cms.gallery.map((x) =>
                            x.id === g.id ? { ...x, title: e.target.value } : x
                          );
                          void onUpdateCms({ ...cms, gallery: updated }, "Galeri & Media");
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-xs font-bold"
                      />
                    </div>
                    <div className="md:col-span-3">
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">
                        Kategori
                      </label>
                      <select
                        value={g.category}
                        onChange={(e) => {
                          const updated = cms.gallery.map((x) =>
                            x.id === g.id
                              ? { ...x, category: e.target.value as GalleryItem["category"] }
                              : x
                          );
                          void onUpdateCms({ ...cms, gallery: updated }, "Galeri & Media");
                        }}
                        className="w-full px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                      >
                        <option value="Dashboard">Dashboard</option>
                        <option value="Kasir POS">Kasir POS</option>
                        <option value="Produk & Stok">Produk & Stok</option>
                        <option value="Laporan">Laporan</option>
                        <option value="Pengaturan">Pengaturan</option>
                        <option value="Video Demo">Video Demo</option>
                      </select>
                    </div>
                    <div className="md:col-span-3">
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">
                        Tipe Media
                      </label>
                      <select
                        value={g.mediaType}
                        onChange={(e) => {
                          const updated = cms.gallery.map((x) =>
                            x.id === g.id
                              ? {
                                  ...x,
                                  mediaType: e.target.value as GalleryItem["mediaType"],
                                }
                              : x
                          );
                          void onUpdateCms({ ...cms, gallery: updated }, "Galeri & Media");
                        }}
                        className="w-full px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                      >
                        <option value="mockup">Mockup UI Interaktif</option>
                        <option value="image">Gambar / Screenshot</option>
                        <option value="video">Video Demo (YouTube/MP4)</option>
                      </select>
                    </div>
                    <div className="md:col-span-2 flex items-end justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          const updated = cms.gallery.map((x) =>
                            x.id === g.id ? { ...x, visible: !x.visible } : x
                          );
                          void onUpdateCms({ ...cms, gallery: updated }, "Galeri & Media");
                        }}
                        className={`p-2 rounded-lg border ${
                          g.visible
                            ? "border-emerald-300 bg-emerald-50 text-emerald-700"
                            : "border-slate-200 text-slate-400"
                        }`}
                      >
                        {g.visible ? (
                          <Eye className="w-3.5 h-3.5" />
                        ) : (
                          <EyeOff className="w-3.5 h-3.5" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setConfirmDelete({
                            type: "gallery",
                            id: g.id,
                            label: g.title,
                          })
                        }
                        className="p-2 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {g.mediaType !== "mockup" && (
                    <div className="flex flex-wrap gap-2 items-center">
                      <input
                        type="text"
                        value={g.url}
                        onChange={(e) => {
                          const updated = cms.gallery.map((x) =>
                            x.id === g.id ? { ...x, url: e.target.value } : x
                          );
                          void onUpdateCms({ ...cms, gallery: updated }, "Galeri & Media");
                        }}
                        placeholder="Tempel URL gambar/video atau upload file PNG/JPG..."
                        className="flex-1 min-w-[220px] px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-xs"
                      />
                      {g.mediaType === "image" && (
                        <label className="cursor-pointer px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-xs font-bold inline-flex items-center gap-1.5">
                          <Upload className="w-3.5 h-3.5" />
                          <span>Upload Gambar</span>
                          <input
                            type="file"
                            accept="image/png,image/jpeg,image/webp"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (!file) return;
                              const reader = new FileReader();
                              reader.onload = () => {
                                if (typeof reader.result === "string") {
                                  const updated = cms.gallery.map((x) =>
                                    x.id === g.id ? { ...x, url: reader.result as string } : x
                                  );
                                  void onUpdateCms(
                                    { ...cms, gallery: updated },
                                    "Galeri & Media"
                                  );
                                }
                              };
                              reader.readAsDataURL(file);
                              e.target.value = "";
                            }}
                          />
                        </label>
                      )}
                    </div>
                  )}

                  <input
                    type="text"
                    value={g.caption}
                    onChange={(e) => {
                      const updated = cms.gallery.map((x) =>
                        x.id === g.id ? { ...x, caption: e.target.value } : x
                      );
                      void onUpdateCms({ ...cms, gallery: updated }, "Galeri & Media");
                    }}
                    placeholder="Keterangan singkat media..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-xs"
                  />
                </div>
              ))}
          </div>
        </div>
      )}

      {/* 3. PAKET HARGA */}
      {section === "packages" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-[#0F2933] dark:text-white">
                Kelola Paket Harga & Langganan
              </h2>
              <p className="text-xs text-slate-500">
                Aktifkan mode &ldquo;Tanyakan Harga&rdquo; atau masukkan nominal harga langsung (contoh: Rp 99.000/bln).
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                const newPkg: PricingPackage = {
                  id: `pkg-${Date.now()}`,
                  name: "Paket Baru",
                  subtitle: "Deskripsi target usaha paket ini",
                  priceText: "Rp 150.000",
                  billingPeriod: "Per Bulan",
                  askPriceOnly: true,
                  highlighted: false,
                  badgeText: "Pilihan",
                  features: ["Akses POS & Laporan Cloud", "Dukungan WhatsApp"],
                  visible: true,
                  order: cms.packages.length + 1,
                };
                void onUpdateCms(
                  { ...cms, packages: [...cms.packages, newPkg] },
                  "Paket Harga"
                );
              }}
              className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold inline-flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Paket</span>
            </button>
          </div>

          <div className="space-y-4">
            {[...cms.packages]
              .sort((a, b) => a.order - b.order)
              .map((pkg) => (
                <div
                  key={pkg.id}
                  className="p-5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 space-y-3"
                >
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">
                        Nama Paket
                      </label>
                      <input
                        type="text"
                        value={pkg.name}
                        onChange={(e) => {
                          const updated = cms.packages.map((p) =>
                            p.id === pkg.id ? { ...p, name: e.target.value } : p
                          );
                          void onUpdateCms({ ...cms, packages: updated }, "Paket Harga");
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-xs font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">
                        Teks Harga
                      </label>
                      <input
                        type="text"
                        value={pkg.priceText}
                        onChange={(e) => {
                          const updated = cms.packages.map((p) =>
                            p.id === pkg.id ? { ...p, priceText: e.target.value } : p
                          );
                          void onUpdateCms({ ...cms, packages: updated }, "Paket Harga");
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-xs font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">
                        Periode / Ketentuan
                      </label>
                      <input
                        type="text"
                        value={pkg.billingPeriod}
                        onChange={(e) => {
                          const updated = cms.packages.map((p) =>
                            p.id === pkg.id ? { ...p, billingPeriod: e.target.value } : p
                          );
                          void onUpdateCms({ ...cms, packages: updated }, "Paket Harga");
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">
                        Badge Label
                      </label>
                      <input
                        type="text"
                        value={pkg.badgeText}
                        onChange={(e) => {
                          const updated = cms.packages.map((p) =>
                            p.id === pkg.id ? { ...p, badgeText: e.target.value } : p
                          );
                          void onUpdateCms({ ...cms, packages: updated }, "Paket Harga");
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">
                        Subjudul Paket
                      </label>
                      <input
                        type="text"
                        value={pkg.subtitle}
                        onChange={(e) => {
                          const updated = cms.packages.map((p) =>
                            p.id === pkg.id ? { ...p, subtitle: e.target.value } : p
                          );
                          void onUpdateCms({ ...cms, packages: updated }, "Paket Harga");
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-xs"
                      />
                    </div>
                    <div className="flex flex-wrap items-end gap-3 text-xs">
                      <label className="inline-flex items-center gap-1.5 font-semibold">
                        <input
                          type="checkbox"
                          checked={pkg.askPriceOnly}
                          onChange={(e) => {
                            const updated = cms.packages.map((p) =>
                              p.id === pkg.id
                                ? { ...p, askPriceOnly: e.target.checked }
                                : p
                            );
                            void onUpdateCms({ ...cms, packages: updated }, "Paket Harga");
                          }}
                        />
                        <span>Mode Tanyakan Harga</span>
                      </label>
                      <label className="inline-flex items-center gap-1.5 font-semibold">
                        <input
                          type="checkbox"
                          checked={pkg.highlighted}
                          onChange={(e) => {
                            const updated = cms.packages.map((p) =>
                              p.id === pkg.id
                                ? { ...p, highlighted: e.target.checked }
                                : p
                            );
                            void onUpdateCms({ ...cms, packages: updated }, "Paket Harga");
                          }}
                        />
                        <span>Sorot Paket Utama</span>
                      </label>
                      <label className="inline-flex items-center gap-1.5 font-semibold">
                        <input
                          type="checkbox"
                          checked={pkg.visible}
                          onChange={(e) => {
                            const updated = cms.packages.map((p) =>
                              p.id === pkg.id ? { ...p, visible: e.target.checked } : p
                            );
                            void onUpdateCms({ ...cms, packages: updated }, "Paket Harga");
                          }}
                        />
                        <span>Tampilkan</span>
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          setConfirmDelete({
                            type: "package",
                            id: pkg.id,
                            label: pkg.name,
                          })
                        }
                        className="ml-auto px-2.5 py-1.5 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 inline-flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Hapus</span>
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">
                      Daftar Fitur Paket (1 baris = 1 poin)
                    </label>
                    <textarea
                      rows={4}
                      value={pkg.features.join("\n")}
                      onChange={(e) => {
                        const list = e.target.value
                          .split("\n")
                          .map((s) => s.trim())
                          .filter(Boolean);
                        const updated = cms.packages.map((p) =>
                          p.id === pkg.id ? { ...p, features: list } : p
                        );
                        void onUpdateCms({ ...cms, packages: updated }, "Paket Harga");
                      }}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-xs"
                    />
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* 4. TESTIMONI */}
      {section === "testimonials" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-[#0F2933] dark:text-white">
                Kelola Testimoni Pelanggan
              </h2>
              <p className="text-xs text-slate-500">
                Tampilkan hanya testimoni asli yang telah disetujui pelanggan.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                const newT: TestimonialItem = {
                  id: `test-${Date.now()}`,
                  customerName: "Nama Pelanggan",
                  businessName: "Nama Usaha",
                  rating: 5,
                  comment: "Tuliskan ulasan jujur pelanggan di sini.",
                  visible: true,
                  order: cms.testimonials.length + 1,
                };
                void onUpdateCms(
                  { ...cms, testimonials: [...cms.testimonials, newT] },
                  "Testimoni"
                );
              }}
              className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold inline-flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Testimoni</span>
            </button>
          </div>

          <div className="space-y-3">
            {cms.testimonials.map((t) => (
              <div
                key={t.id}
                className="p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 space-y-3"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                  <div className="md:col-span-4">
                    <input
                      type="text"
                      value={t.customerName}
                      onChange={(e) => {
                        const updated = cms.testimonials.map((x) =>
                          x.id === t.id ? { ...x, customerName: e.target.value } : x
                        );
                        void onUpdateCms({ ...cms, testimonials: updated }, "Testimoni");
                      }}
                      placeholder="Nama Pelanggan"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-xs font-bold"
                    />
                  </div>
                  <div className="md:col-span-4">
                    <input
                      type="text"
                      value={t.businessName}
                      onChange={(e) => {
                        const updated = cms.testimonials.map((x) =>
                          x.id === t.id ? { ...x, businessName: e.target.value } : x
                        );
                        void onUpdateCms({ ...cms, testimonials: updated }, "Testimoni");
                      }}
                      placeholder="Nama Usaha"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-xs"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <select
                      value={t.rating}
                      onChange={(e) => {
                        const updated = cms.testimonials.map((x) =>
                          x.id === t.id
                            ? { ...x, rating: Number(e.target.value) || 5 }
                            : x
                        );
                        void onUpdateCms({ ...cms, testimonials: updated }, "Testimoni");
                      }}
                      className="w-full px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                    >
                      {[5, 4, 3, 2, 1].map((r) => (
                        <option key={r} value={r}>
                          {r} Bintang
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="md:col-span-2 flex justify-end gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        const updated = cms.testimonials.map((x) =>
                          x.id === t.id ? { ...x, visible: !x.visible } : x
                        );
                        void onUpdateCms({ ...cms, testimonials: updated }, "Testimoni");
                      }}
                      className={`px-2.5 py-1.5 rounded-lg border text-xs font-bold ${
                        t.visible
                          ? "border-emerald-300 bg-emerald-50 text-emerald-700"
                          : "border-slate-200 text-slate-400"
                      }`}
                    >
                      {t.visible ? "Tampil" : "Sembunyi"}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setConfirmDelete({
                          type: "testimonial",
                          id: t.id,
                          label: t.customerName,
                        })
                      }
                      className="p-2 rounded-lg border border-rose-200 text-rose-600"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <textarea
                  rows={2}
                  value={t.comment}
                  onChange={(e) => {
                    const updated = cms.testimonials.map((x) =>
                      x.id === t.id ? { ...x, comment: e.target.value } : x
                    );
                    void onUpdateCms({ ...cms, testimonials: updated }, "Testimoni");
                  }}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-xs"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. ARTIKEL & BLOG */}
      {section === "articles" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-[#0F2933] dark:text-white">
                Kelola Artikel & Blog
              </h2>
              <p className="text-xs text-slate-500">
                Simpan sebagai Draft sebelum siap diterbitkan (Published) ke website publik.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                const today = new Date().toISOString().slice(0, 10);
                const title = `Artikel Baru ${cms.articles.length + 1}`;
                const newArt: BlogArticle = {
                  id: `art-${Date.now()}`,
                  slug: `${makeSlug(title)}-${Date.now().toString().slice(-4)}`,
                  title,
                  category: "Tips Bisnis",
                  thumbnailUrl: "",
                  excerpt: "Ringkasan artikel singkat...",
                  content: "Tulis isi artikel lengkap di sini...",
                  status: "DRAFT",
                  author: "Tim KELOKRA",
                  publishedAt: today,
                  updatedAt: today,
                };
                void onUpdateCms(
                  { ...cms, articles: [newArt, ...cms.articles] },
                  "Artikel & Blog"
                );
              }}
              className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold inline-flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Buat Artikel</span>
            </button>
          </div>

          <div className="space-y-4">
            {cms.articles.map((art) => (
              <div
                key={art.id}
                className="p-5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 space-y-3"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                  <div className="md:col-span-5">
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">
                      Judul Artikel
                    </label>
                    <input
                      type="text"
                      value={art.title}
                      onChange={(e) => {
                        const title = e.target.value;
                        const updated = cms.articles.map((a) =>
                          a.id === art.id ? { ...a, title } : a
                        );
                        void onUpdateCms({ ...cms, articles: updated }, "Artikel & Blog");
                      }}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-xs font-bold"
                    />
                  </div>
                  <div className="md:col-span-3">
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">
                      Slug URL
                    </label>
                    <input
                      type="text"
                      value={art.slug}
                      onChange={(e) => {
                        const updated = cms.articles.map((a) =>
                          a.id === art.id
                            ? { ...a, slug: makeSlug(e.target.value) }
                            : a
                        );
                        void onUpdateCms({ ...cms, articles: updated }, "Artikel & Blog");
                      }}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-xs font-mono"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">
                      Kategori
                    </label>
                    <input
                      type="text"
                      value={art.category}
                      onChange={(e) => {
                        const updated = cms.articles.map((a) =>
                          a.id === art.id ? { ...a, category: e.target.value } : a
                        );
                        void onUpdateCms({ ...cms, articles: updated }, "Artikel & Blog");
                      }}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-xs"
                    />
                  </div>
                  <div className="md:col-span-2 flex items-end justify-end gap-1.5">
                    <select
                      value={art.status}
                      onChange={(e) => {
                        const updated = cms.articles.map((a) =>
                          a.id === art.id
                            ? { ...a, status: e.target.value as "DRAFT" | "PUBLISHED" }
                            : a
                        );
                        void onUpdateCms({ ...cms, articles: updated }, "Artikel & Blog");
                      }}
                      className={`px-2 py-2 rounded-lg text-xs font-bold border ${
                        art.status === "PUBLISHED"
                          ? "bg-emerald-50 border-emerald-300 text-emerald-700"
                          : "bg-amber-50 border-amber-300 text-amber-800"
                      }`}
                    >
                      <option value="DRAFT">DRAFT</option>
                      <option value="PUBLISHED">PUBLISHED</option>
                    </select>
                    <button
                      type="button"
                      onClick={() =>
                        setConfirmDelete({
                          type: "article",
                          id: art.id,
                          label: art.title,
                        })
                      }
                      className="p-2 rounded-lg border border-rose-200 text-rose-600"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <input
                  type="text"
                  value={art.thumbnailUrl}
                  onChange={(e) => {
                    const updated = cms.articles.map((a) =>
                      a.id === art.id ? { ...a, thumbnailUrl: e.target.value } : a
                    );
                    void onUpdateCms({ ...cms, articles: updated }, "Artikel & Blog");
                  }}
                  placeholder="URL Thumbnail (opsional)"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-xs"
                />

                <input
                  type="text"
                  value={art.excerpt}
                  onChange={(e) => {
                    const updated = cms.articles.map((a) =>
                      a.id === art.id ? { ...a, excerpt: e.target.value } : a
                    );
                    void onUpdateCms({ ...cms, articles: updated }, "Artikel & Blog");
                  }}
                  placeholder="Ringkasan singkat artikel..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-xs"
                />

                <textarea
                  rows={4}
                  value={art.content}
                  onChange={(e) => {
                    const updated = cms.articles.map((a) =>
                      a.id === art.id ? { ...a, content: e.target.value } : a
                    );
                    void onUpdateCms({ ...cms, articles: updated }, "Artikel & Blog");
                  }}
                  placeholder="Isi artikel (pisahkan paragraf dengan baris kosong)..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-xs"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. FAQ */}
      {section === "faqs" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-[#0F2933] dark:text-white">
                Kelola FAQ (Tanya Jawab)
              </h2>
              <p className="text-xs text-slate-500">
                Tambah, edit, atau atur urutan pertanyaan umum calon pelanggan.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                const newFaq: FaqItem = {
                  id: `faq-${Date.now()}`,
                  question: "Pertanyaan Baru?",
                  answer: "Jawaban singkat dan jelas di sini.",
                  category: "Umum",
                  visible: true,
                  order: cms.faqs.length + 1,
                };
                void onUpdateCms({ ...cms, faqs: [...cms.faqs, newFaq] }, "FAQ");
              }}
              className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold inline-flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah FAQ</span>
            </button>
          </div>

          <div className="space-y-3">
            {[...cms.faqs]
              .sort((a, b) => a.order - b.order)
              .map((f, idx) => (
                <div
                  key={f.id}
                  className="p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 space-y-3"
                >
                  <div className="flex flex-wrap gap-2 items-center">
                    <input
                      type="text"
                      value={f.question}
                      onChange={(e) => {
                        const updated = cms.faqs.map((x) =>
                          x.id === f.id ? { ...x, question: e.target.value } : x
                        );
                        void onUpdateCms({ ...cms, faqs: updated }, "FAQ");
                      }}
                      className="flex-1 min-w-[220px] px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-xs font-bold"
                    />
                    <input
                      type="text"
                      value={f.category}
                      onChange={(e) => {
                        const updated = cms.faqs.map((x) =>
                          x.id === f.id ? { ...x, category: e.target.value } : x
                        );
                        void onUpdateCms({ ...cms, faqs: updated }, "FAQ");
                      }}
                      className="w-32 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const reordered = moveOrdered(cms.faqs, idx, -1);
                        void onUpdateCms({ ...cms, faqs: reordered }, "FAQ");
                      }}
                      className="p-2 rounded-lg border border-slate-200 dark:border-slate-700"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const reordered = moveOrdered(cms.faqs, idx, 1);
                        void onUpdateCms({ ...cms, faqs: reordered }, "FAQ");
                      }}
                      className="p-2 rounded-lg border border-slate-200 dark:border-slate-700"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setConfirmDelete({
                          type: "faq",
                          id: f.id,
                          label: f.question,
                        })
                      }
                      className="p-2 rounded-lg border border-rose-200 text-rose-600"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    value={f.answer}
                    onChange={(e) => {
                      const updated = cms.faqs.map((x) =>
                        x.id === f.id ? { ...x, answer: e.target.value } : x
                      );
                      void onUpdateCms({ ...cms, faqs: updated }, "FAQ");
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-xs"
                  />
                </div>
              ))}
          </div>
        </div>
      )}

      {saving && (
        <p className="text-[11px] text-emerald-600 font-bold">
          Menyimpan perubahan ke database...
        </p>
      )}

      {/* Delete Confirmation Modal */}
      {confirmDelete && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="max-w-sm w-full bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-700 space-y-4">
            <h3 className="text-base font-extrabold text-[#0F2933] dark:text-white">
              Konfirmasi Hapus Item
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Yakin ingin menghapus <b>{confirmDelete.label}</b>? Tindakan ini tidak dapat dibatalkan.
            </p>
            <div className="flex gap-2.5 justify-end">
              <button
                type="button"
                onClick={() => setConfirmDelete(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => void executeDelete()}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold"
              >
                Ya, Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
