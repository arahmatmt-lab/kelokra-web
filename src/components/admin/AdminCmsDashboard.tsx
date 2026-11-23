"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Activity,
  BarChart3,
  BookOpen,
  ExternalLink,
  Eye,
  FileText,
  HelpCircle,
  Home,
  Image as ImageIcon,
  Info,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageCircle,
  MessageSquare,
  Package,
  Save,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Star,
  UserCog,
  X,
} from "lucide-react";
import type { PromoSessionPayload } from "@/lib/promo-auth";
import type { PromoCmsContent, PromoFullState } from "@/types/promo";
import { CmsCatalogEditors } from "@/components/admin/CmsCatalogEditors";
import { CmsOperationsPanels } from "@/components/admin/CmsOperationsPanels";

type AdminMenu =
  | "dashboard"
  | "site"
  | "home"
  | "about"
  | "features"
  | "gallery"
  | "packages"
  | "testimonials"
  | "articles"
  | "faqs"
  | "messages"
  | "whatsapp"
  | "seo"
  | "admins"
  | "logs";

const ADMIN_MENUS: { id: AdminMenu; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "site", label: "Pengaturan Website", icon: Settings },
  { id: "home", label: "Kelola Beranda", icon: Home },
  { id: "about", label: "Tentang Kami", icon: Info },
  { id: "features", label: "Kelola Fitur", icon: Sparkles },
  { id: "gallery", label: "Galeri & Media", icon: ImageIcon },
  { id: "packages", label: "Paket Harga", icon: Package },
  { id: "testimonials", label: "Testimoni", icon: Star },
  { id: "articles", label: "Artikel & Blog", icon: BookOpen },
  { id: "faqs", label: "FAQ", icon: HelpCircle },
  { id: "messages", label: "Pesan Masuk", icon: MessageSquare },
  { id: "whatsapp", label: "Pengaturan WhatsApp", icon: MessageCircle },
  { id: "seo", label: "SEO", icon: Search },
  { id: "admins", label: "Manajemen Admin", icon: UserCog },
  { id: "logs", label: "Log Aktivitas", icon: Activity },
];

export function AdminCmsDashboard({
  session,
  initialState,
  cloudConfigured,
}: {
  session: PromoSessionPayload;
  initialState: PromoFullState;
  cloudConfigured: boolean;
}) {
  const router = useRouter();
  const [activeMenu, setActiveMenu] = useState<AdminMenu>("dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [state, setState] = useState<PromoFullState>(initialState);
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const latestCmsRef = useRef<PromoCmsContent>(initialState.cms);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const refreshState = async () => {
    const res = await fetch("/api/admin/cms", { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      if (data.state) {
        setState(data.state);
        latestCmsRef.current = data.state.cms;
      }
    }
  };

  const persistCmsNow = async (cmsToSave: PromoCmsContent, sectionName: string) => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/cms", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cms: cmsToSave, sectionName }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        showToast(err.error || "Gagal menyimpan ke server.");
        return;
      }
      setDirty(false);
      await refreshState();
      showToast(`Tersimpan: ${sectionName} sudah diperbarui di halaman publik!`);
    } catch {
      showToast("Gagal terhubung ke server.");
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateCms = async (
    nextCms: PromoCmsContent,
    sectionName: string
  ) => {
    latestCmsRef.current = nextCms;
    setState((prev) => ({ ...prev, cms: nextCms }));
    setDirty(true);

    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => {
      void persistCmsNow(latestCmsRef.current, sectionName);
    }, 750);
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" }).catch(() => {});
    router.replace("/admin/login");
    router.refresh();
  };

  const { cms, messages, logs, analytics } = state;
  const unreadMessages = messages.filter((m) => m.status === "BARU").length;

  return (
    <div className="min-h-screen flex bg-[#F8FAFC] dark:bg-[#091B22] text-[#0F2933] dark:text-slate-100">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#0F2933] text-white flex flex-col justify-between transition-transform duration-200 lg:static lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-4 space-y-4 overflow-y-auto">
          <div className="flex items-center justify-between">
            <div>
              <div className="bg-white rounded-xl px-2.5 py-1 inline-block">
                <img
                  src="/kelokra-logo.png"
                  alt="KELOKRA"
                  className="h-6 w-auto object-contain"
                />
              </div>
              <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider mt-1.5">
                CMS Super Admin Promosi
              </p>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="space-y-1">
            {ADMIN_MENUS.map((m) => {
              const Icon = m.icon;
              const active = activeMenu === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    setActiveMenu(m.id);
                    setMobileOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition ${
                    active
                      ? "bg-emerald-500 text-white shadow-xs"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{m.label}</span>
                  </span>
                  {m.id === "messages" && unreadMessages > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full bg-rose-500 text-white text-[10px]">
                      {unreadMessages}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-white/10 space-y-2.5 text-xs">
          <div className="p-2.5 rounded-xl bg-white/5 flex items-center justify-between">
            <span className="text-slate-300">Database</span>
            <span className="font-bold text-emerald-400">
              {cloudConfigured ? "Cloud Neon" : "Local JSON"}
            </span>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-rose-300 hover:bg-rose-500/15 font-bold transition"
          >
            <LogOut className="w-4 h-4" />
            <span>Keluar ({session.username})</span>
          </button>
        </div>
      </aside>

      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 bg-white/95 dark:bg-[#091B22]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-slate-200 dark:border-slate-700"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-sm sm:text-base font-extrabold">
                {ADMIN_MENUS.find((m) => m.id === activeMenu)?.label}
              </h1>
              <p className="text-[11px] text-slate-400">
                Masuk sebagai {session.name} ({session.role})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
                void persistCmsNow(
                  latestCmsRef.current,
                  ADMIN_MENUS.find((m) => m.id === activeMenu)?.label || "CMS"
                );
              }}
              disabled={saving}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition ${
                dirty
                  ? "bg-emerald-500 hover:bg-emerald-600 text-white shadow-sm"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-emerald-50"
              }`}
            >
              <Save className="w-3.5 h-3.5" />
              <span>{saving ? "Menyimpan..." : dirty ? "Simpan Sekarang*" : "Simpan"}</span>
            </button>

            <Link
              href="/"
              target="_blank"
              className="px-3.5 py-2 rounded-xl bg-[#0F2933] hover:bg-[#091B22] text-white text-xs font-bold inline-flex items-center gap-1.5"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Lihat Web Publik</span>
            </Link>
          </div>
        </header>

        <main className="p-4 sm:p-6 max-w-6xl w-full mx-auto space-y-6">
          {toast && (
            <div className="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl bg-[#0F2933] text-white text-xs font-bold shadow-xl border border-emerald-500/40">
              {toast}
            </div>
          )}

          {/* 1. DASHBOARD OVERVIEW */}
          {activeMenu === "dashboard" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    label: "Kunjungan Website",
                    val: String(analytics.pageViews),
                    icon: Eye,
                    sub: "Total sesi halaman publik",
                  },
                  {
                    label: "Klik Order WhatsApp",
                    val: String(analytics.whatsappClicks),
                    icon: MessageCircle,
                    sub: `Tujuan ${cms.whatsapp.phoneDisplay}`,
                  },
                  {
                    label: "Pesan Masuk Kontak",
                    val: String(messages.length),
                    icon: MessageSquare,
                    sub: `${unreadMessages} pesan berstatus BARU`,
                  },
                  {
                    label: "Artikel & Paket",
                    val: `${cms.articles.filter((a) => a.status === "PUBLISHED").length} / ${cms.packages.length}`,
                    icon: FileText,
                    sub: "Artikel terbit / Paket aktif",
                  },
                ].map((card) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={card.label}
                      className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2"
                    >
                      <div className="flex items-center justify-between text-slate-500">
                        <span className="text-xs font-bold">{card.label}</span>
                        <Icon className="w-4 h-4 text-emerald-500" />
                      </div>
                      <p className="text-2xl font-extrabold text-[#0F2933] dark:text-white">
                        {card.val}
                      </p>
                      <p className="text-[11px] text-slate-400">{card.sub}</p>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-extrabold flex items-center gap-2">
                      <BarChart3 className="w-4 h-4 text-emerald-500" />
                      <span>Ringkasan Konten Aktif</span>
                    </h2>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="p-3 rounded-xl bg-emerald-50/70 dark:bg-emerald-500/10">
                      <p className="text-slate-500">Fitur Aktif</p>
                      <p className="text-base font-extrabold text-emerald-700 dark:text-emerald-300">
                        {cms.features.filter((f) => f.active).length} Fitur
                      </p>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
                      <p className="text-slate-500">Media Galeri</p>
                      <p className="text-base font-extrabold">
                        {cms.gallery.filter((g) => g.visible).length} Item
                      </p>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
                      <p className="text-slate-500">Testimoni Tampil</p>
                      <p className="text-base font-extrabold">
                        {cms.testimonials.filter((t) => t.visible).length} Ulasan
                      </p>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
                      <p className="text-slate-500">FAQ Aktif</p>
                      <p className="text-base font-extrabold">
                        {cms.faqs.filter((f) => f.visible).length} Pertanyaan
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
                  <h2 className="text-sm font-extrabold flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                    <span>Aktivitas Terbaru CMS</span>
                  </h2>
                  {logs.length === 0 ? (
                    <p className="text-xs text-slate-400">Belum ada aktivitas log.</p>
                  ) : (
                    <div className="space-y-2 text-xs">
                      {logs.slice(0, 5).map((l) => (
                        <div
                          key={l.id}
                          className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 flex justify-between gap-2"
                        >
                          <span className="truncate">
                            <b>[{l.module}]</b> {l.details}
                          </span>
                          <span className="text-slate-400 shrink-0">{l.timestamp}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* 2. PENGATURAN WEBSITE */}
          {activeMenu === "site" && (
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4 text-xs sm:text-sm">
              <h2 className="text-lg font-extrabold">Pengaturan Identitas Website</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold mb-1">Nama Website / Brand</label>
                  <input
                    type="text"
                    value={cms.site.siteName}
                    onChange={(e) =>
                      void handleUpdateCms(
                        { ...cms, site: { ...cms.site, siteName: e.target.value } },
                        "Pengaturan Website"
                      )
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent font-bold"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Tagline</label>
                  <input
                    type="text"
                    value={cms.site.tagline}
                    onChange={(e) =>
                      void handleUpdateCms(
                        { ...cms, site: { ...cms.site, tagline: e.target.value } },
                        "Pengaturan Website"
                      )
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">URL Logo</label>
                  <input
                    type="text"
                    value={cms.site.logoUrl}
                    onChange={(e) =>
                      void handleUpdateCms(
                        { ...cms, site: { ...cms.site, logoUrl: e.target.value } },
                        "Pengaturan Website"
                      )
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Font Utama</label>
                  <select
                    value={cms.site.fontFamily}
                    onChange={(e) =>
                      void handleUpdateCms(
                        {
                          ...cms,
                          site: {
                            ...cms.site,
                            fontFamily: e.target.value as "Plus Jakarta Sans" | "Inter",
                          },
                        },
                        "Pengaturan Website"
                      )
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                  >
                    <option value="Plus Jakarta Sans">Plus Jakarta Sans</option>
                    <option value="Inter">Inter</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold mb-1">Email Kontak</label>
                  <input
                    type="email"
                    value={cms.site.contactEmail}
                    onChange={(e) =>
                      void handleUpdateCms(
                        { ...cms, site: { ...cms.site, contactEmail: e.target.value } },
                        "Pengaturan Website"
                      )
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Alamat / Area Layanan</label>
                  <input
                    type="text"
                    value={cms.site.contactAddress}
                    onChange={(e) =>
                      void handleUpdateCms(
                        { ...cms, site: { ...cms.site, contactAddress: e.target.value } },
                        "Pengaturan Website"
                      )
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <input
                  type="text"
                  value={cms.site.socialInstagram}
                  onChange={(e) =>
                    void handleUpdateCms(
                      { ...cms, site: { ...cms.site, socialInstagram: e.target.value } },
                      "Pengaturan Website"
                    )
                  }
                  placeholder="URL Instagram (opsional)"
                  className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-xs"
                />
                <input
                  type="text"
                  value={cms.site.socialTiktok}
                  onChange={(e) =>
                    void handleUpdateCms(
                      { ...cms, site: { ...cms.site, socialTiktok: e.target.value } },
                      "Pengaturan Website"
                    )
                  }
                  placeholder="URL TikTok (opsional)"
                  className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-xs"
                />
                <input
                  type="text"
                  value={cms.site.socialYoutube}
                  onChange={(e) =>
                    void handleUpdateCms(
                      { ...cms, site: { ...cms.site, socialYoutube: e.target.value } },
                      "Pengaturan Website"
                    )
                  }
                  placeholder="URL YouTube (opsional)"
                  className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-xs"
                />
              </div>

              <div>
                <label className="block font-bold mb-1">Catatan Kaki Footer</label>
                <input
                  type="text"
                  value={cms.site.footerNote}
                  onChange={(e) =>
                    void handleUpdateCms(
                      { ...cms, site: { ...cms.site, footerNote: e.target.value } },
                      "Pengaturan Website"
                    )
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent"
                />
              </div>

              <div className="flex flex-wrap gap-6 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
                <label className="inline-flex items-center gap-2 font-bold">
                  <input
                    type="checkbox"
                    checked={cms.site.darkModeAllowToggle}
                    onChange={(e) =>
                      void handleUpdateCms(
                        {
                          ...cms,
                          site: { ...cms.site, darkModeAllowToggle: e.target.checked },
                        },
                        "Pengaturan Website"
                      )
                    }
                    className="accent-emerald-500"
                  />
                  <span>Izinkan Dark Mode di Website Publik</span>
                </label>
                <label className="inline-flex items-center gap-2 font-bold">
                  <input
                    type="checkbox"
                    checked={cms.site.newsletterEnabled}
                    onChange={(e) =>
                      void handleUpdateCms(
                        {
                          ...cms,
                          site: { ...cms.site, newsletterEnabled: e.target.checked },
                        },
                        "Pengaturan Website"
                      )
                    }
                    className="accent-emerald-500"
                  />
                  <span>Tampilkan Form Newsletter Footer</span>
                </label>
                <label className="inline-flex items-center gap-2 font-bold text-amber-600">
                  <input
                    type="checkbox"
                    checked={cms.site.maintenanceMode}
                    onChange={(e) =>
                      void handleUpdateCms(
                        {
                          ...cms,
                          site: { ...cms.site, maintenanceMode: e.target.checked },
                        },
                        "Pengaturan Website"
                      )
                    }
                    className="accent-amber-500"
                  />
                  <span>Aktifkan Maintenance Mode (Halaman Publik)</span>
                </label>
              </div>
            </div>
          )}

          {/* 3. KELOLA BERANDA */}
          {activeMenu === "home" && (
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4 text-xs sm:text-sm">
              <h2 className="text-lg font-extrabold">Kelola Konten Beranda (Home)</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold mb-1">Badge Hero Atas</label>
                  <input
                    type="text"
                    value={cms.home.heroBadge}
                    onChange={(e) =>
                      void handleUpdateCms(
                        { ...cms, home: { ...cms.home, heroBadge: e.target.value } },
                        "Kelola Beranda"
                      )
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Teks Tombol Sekunder Hero</label>
                  <input
                    type="text"
                    value={cms.home.heroSecondaryCta}
                    onChange={(e) =>
                      void handleUpdateCms(
                        {
                          ...cms,
                          home: { ...cms.home, heroSecondaryCta: e.target.value },
                        },
                        "Kelola Beranda"
                      )
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent"
                  />
                </div>
              </div>
              <div>
                <label className="block font-bold mb-1">Judul Utama Hero (Headline)</label>
                <input
                  type="text"
                  value={cms.home.heroTitle}
                  onChange={(e) =>
                    void handleUpdateCms(
                      { ...cms, home: { ...cms.home, heroTitle: e.target.value } },
                      "Kelola Beranda"
                    )
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent font-bold"
                />
              </div>
              <div>
                <label className="block font-bold mb-1">Deskripsi Hero</label>
                <textarea
                  rows={3}
                  value={cms.home.heroSubtitle}
                  onChange={(e) =>
                    void handleUpdateCms(
                      { ...cms, home: { ...cms.home, heroSubtitle: e.target.value } },
                      "Kelola Beranda"
                    )
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold mb-1">Judul Section Keunggulan</label>
                  <input
                    type="text"
                    value={cms.home.benefitsTitle}
                    onChange={(e) =>
                      void handleUpdateCms(
                        { ...cms, home: { ...cms.home, benefitsTitle: e.target.value } },
                        "Kelola Beranda"
                      )
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Judul CTA Penutup</label>
                  <input
                    type="text"
                    value={cms.home.closingTitle}
                    onChange={(e) =>
                      void handleUpdateCms(
                        { ...cms, home: { ...cms.home, closingTitle: e.target.value } },
                        "Kelola Beranda"
                      )
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent"
                  />
                </div>
              </div>
              <div>
                <label className="block font-bold mb-1">Deskripsi CTA Penutup</label>
                <input
                  type="text"
                  value={cms.home.closingSubtitle}
                  onChange={(e) =>
                    void handleUpdateCms(
                      { ...cms, home: { ...cms.home, closingSubtitle: e.target.value } },
                      "Kelola Beranda"
                    )
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent"
                />
              </div>
              <label className="inline-flex items-center gap-2 text-xs font-bold pt-2">
                <input
                  type="checkbox"
                  checked={cms.home.showStats}
                  onChange={(e) =>
                    void handleUpdateCms(
                      { ...cms, home: { ...cms.home, showStats: e.target.checked } },
                      "Kelola Beranda"
                    )
                  }
                  className="accent-emerald-500"
                />
                <span>Tampilkan Bar Statistik Ringkas di Hero</span>
              </label>
            </div>
          )}

          {/* 4. TENTANG KAMI */}
          {activeMenu === "about" && (
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4 text-xs sm:text-sm">
              <h2 className="text-lg font-extrabold">Kelola Halaman Tentang Kami</h2>
              <div>
                <label className="block font-bold mb-1">Judul Halaman</label>
                <input
                  type="text"
                  value={cms.about.headline}
                  onChange={(e) =>
                    void handleUpdateCms(
                      { ...cms, about: { ...cms.about, headline: e.target.value } },
                      "Tentang Kami"
                    )
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent font-bold"
                />
              </div>
              <div>
                <label className="block font-bold mb-1">Profil & Latar Belakang KELOKRA</label>
                <textarea
                  rows={3}
                  value={cms.about.profile}
                  onChange={(e) =>
                    void handleUpdateCms(
                      { ...cms, about: { ...cms.about, profile: e.target.value } },
                      "Tentang Kami"
                    )
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent"
                />
              </div>
              <div>
                <label className="block font-bold mb-1">Visi</label>
                <textarea
                  rows={2}
                  value={cms.about.vision}
                  onChange={(e) =>
                    void handleUpdateCms(
                      { ...cms, about: { ...cms.about, vision: e.target.value } },
                      "Tentang Kami"
                    )
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold mb-1">Misi (1 baris = 1 poin)</label>
                  <textarea
                    rows={4}
                    value={cms.about.missions.join("\n")}
                    onChange={(e) =>
                      void handleUpdateCms(
                        {
                          ...cms,
                          about: {
                            ...cms.about,
                            missions: e.target.value
                              .split("\n")
                              .map((s) => s.trim())
                              .filter(Boolean),
                          },
                        },
                        "Tentang Kami"
                      )
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">
                    Masalah Bisnis yang Dibantu (1 baris = 1 poin)
                  </label>
                  <textarea
                    rows={4}
                    value={cms.about.problemsSolved.join("\n")}
                    onChange={(e) =>
                      void handleUpdateCms(
                        {
                          ...cms,
                          about: {
                            ...cms.about,
                            problemsSolved: e.target.value
                              .split("\n")
                              .map((s) => s.trim())
                              .filter(Boolean),
                          },
                        },
                        "Tentang Kami"
                      )
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent"
                  />
                </div>
              </div>
              <div>
                <label className="block font-bold mb-1">Keunggulan Produk (1 baris = 1 poin)</label>
                <textarea
                  rows={3}
                  value={cms.about.advantages.join("\n")}
                  onChange={(e) =>
                    void handleUpdateCms(
                      {
                        ...cms,
                        about: {
                          ...cms.about,
                          advantages: e.target.value
                            .split("\n")
                            .map((s) => s.trim())
                            .filter(Boolean),
                        },
                      },
                      "Tentang Kami"
                    )
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent"
                />
              </div>
              <div>
                <label className="block font-bold mb-1">Informasi Tim Pengembang</label>
                <input
                  type="text"
                  value={cms.about.teamNote}
                  onChange={(e) =>
                    void handleUpdateCms(
                      { ...cms, about: { ...cms.about, teamNote: e.target.value } },
                      "Tentang Kami"
                    )
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent"
                />
              </div>
            </div>
          )}

          {/* 5-10. CATALOG EDITORS */}
          {(activeMenu === "features" ||
            activeMenu === "gallery" ||
            activeMenu === "packages" ||
            activeMenu === "testimonials" ||
            activeMenu === "articles" ||
            activeMenu === "faqs") && (
            <CmsCatalogEditors
              section={activeMenu}
              cms={cms}
              onUpdateCms={handleUpdateCms}
              saving={saving}
            />
          )}

          {/* 11-15. OPERATIONS PANELS */}
          {(activeMenu === "messages" ||
            activeMenu === "whatsapp" ||
            activeMenu === "seo" ||
            activeMenu === "admins" ||
            activeMenu === "logs") && (
            <CmsOperationsPanels
              section={activeMenu}
              state={state}
              currentAdminId={session.adminId}
              currentAdminRole={session.role}
              onUpdateCms={handleUpdateCms}
              onRefreshState={refreshState}
              onToast={showToast}
            />
          )}
        </main>
      </div>
    </div>
  );
}
