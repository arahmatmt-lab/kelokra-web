"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Moon,
  Sun,
  MessageCircle,
  Mail,
  MapPin,
  Wrench,
  CheckCircle2,
  ChevronDown,
  Store,
  Shirt,
  Building2,
  Globe,
} from "lucide-react";
import type { PromoCmsContent } from "@/types/promo";
import { buildWhatsAppOrderUrl, trackWaClickClient } from "@/lib/wa-helper";
import { WhatsAppButton } from "@/components/public/WhatsAppButton";

const PRODUCT_SUBMENU = [
  {
    href: "/produk/pos",
    label: "KELOKRA POS",
    desc: "Kasir Multi-Usaha (Kafe, Ritel, Barbershop, Bengkel)",
    icon: "pos" as const,
  },
  {
    href: "/produk/wash",
    label: "KELOKRA WASH",
    desc: "Sistem Kasir Khusus Usaha Laundry Kiloan & Satuan",
    icon: "wash" as const,
  },
  {
    href: "/produk/stay",
    label: "KELOKRA STAY",
    desc: "Sistem Manajemen Kos, Kontrakan, Tagihan & Portal Penghuni",
    icon: "stay" as const,
  },
  {
    href: "/produk/web",
    label: "KELOKRA WEB",
    desc: "Jasa Pembuatan Website Mulai Rp 500.000 • Konsultasi WA",
    icon: "web" as const,
  },
];

const NAV_LINKS = [
  { href: "/", label: "Beranda", mobileLabel: "Beranda" },
  { href: "/tentang", label: "Tentang", mobileLabel: "Tentang Kami" },
  { href: "/produk", label: "Produk", mobileLabel: "Produk Kami", hasDropdown: true },
  { href: "/galeri", label: "Galeri", mobileLabel: "Galeri Aplikasi" },
  { href: "/harga", label: "Harga", mobileLabel: "Harga / Paket" },
  { href: "/testimoni", label: "Testimoni", mobileLabel: "Testimoni" },
  { href: "/kontak", label: "Kontak", mobileLabel: "Kontak" },
];

export function PublicShell({
  cms,
  children,
}: {
  cms: PromoCmsContent;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productDropdownOpen, setProductDropdownOpen] = useState(false);
  const [mobileProductOpen, setMobileProductOpen] = useState(true);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const [pendingHref, setPendingHref] = useState<string | null>(null);
  const [isDark, setIsDark] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<string | null>(null);
  const [isSubscribing, setIsSubscribing] = useState(false);

  useEffect(() => {
    setPendingHref(null);
    setMobileOpen(false);
    setProductDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setProductDropdownOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setProductDropdownOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("kelokra_promo_theme");
      if (saved === "dark" && cms.site.darkModeAllowToggle) {
        document.documentElement.classList.add("dark");
        setIsDark(true);
      } else {
        document.documentElement.classList.remove("dark");
        setIsDark(false);
      }
    } catch {
      // Ignore theme storage error
    }
  }, [cms.site.darkModeAllowToggle]);

  useEffect(() => {
    try {
      if (!sessionStorage.getItem("kelokra_pv_tracked")) {
        sessionStorage.setItem("kelokra_pv_tracked", "1");
        fetch("/api/analytics", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ event: "page_view" }),
        }).catch(() => {});
      }
    } catch {
      // Non-blocking
    }
  }, []);

  const toggleDark = () => {
    const next = !isDark;
    setIsDark(next);
    if (next) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    try {
      localStorage.setItem("kelokra_promo_theme", next ? "dark" : "light");
    } catch {
      // Ignore
    }
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || isSubscribing) return;
    setIsSubscribing(true);
    setNewsletterStatus(null);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: newsletterEmail }),
      });
      const data = await res.json();
      if (!res.ok) {
        setNewsletterStatus(data.error || "Gagal mendaftar.");
      } else {
        setNewsletterEmail("");
        setNewsletterStatus(data.message || "Berhasil berlangganan informasi!");
      }
    } catch {
      setNewsletterStatus("Gagal terhubung ke server.");
    } finally {
      setIsSubscribing(false);
    }
  };

  if (cms.site.maintenanceMode) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-emerald-50 via-white to-slate-50 dark:from-[#091B22] dark:to-[#0F2933] text-center">
        <div className="max-w-lg w-full bg-white dark:bg-[#0F2933] border border-slate-200 dark:border-slate-700 rounded-3xl p-8 shadow-xl space-y-5">
          <div className="flex justify-center">
            <img
              src={cms.site.logoUrl || "/kelokra-logo.png"}
              alt={cms.site.siteName}
              className="h-10 w-auto object-contain bg-white rounded-xl px-3 py-1"
            />
          </div>
          <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center">
            <Wrench className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-extrabold text-[#0F2933] dark:text-white">
            Sedang Pemeliharaan Sistem
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {cms.site.maintenanceMessage}
          </p>
          <div className="pt-2">
            <WhatsAppButton
              whatsapp={cms.whatsapp}
              label="Hubungi WhatsApp KELOKRA"
              source="maintenance"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Sticky Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#091B22]/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 relative">
        {pendingHref && pendingHref !== pathname && (
          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-500 animate-pulse" />
        )}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <Link
            href="/"
            prefetch={true}
            onClick={() => {
              if (pathname !== "/") setPendingHref("/");
            }}
            className="flex items-center gap-2.5 shrink-0"
          >
            <div className="bg-white rounded-xl px-2.5 py-1 border border-slate-100 shadow-xs">
              <img
                src={cms.site.logoUrl || "/kelokra-logo.png"}
                alt={cms.site.siteName}
                className="h-7 w-auto object-contain"
              />
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 min-w-0">
            {NAV_LINKS.map((item) => {
              if (item.hasDropdown) {
                const productActive =
                  pathname.startsWith("/produk") || pathname.startsWith("/fitur");
                return (
                  <div key={item.href} ref={dropdownRef} className="relative">
                    <button
                      type="button"
                      onClick={() => setProductDropdownOpen((v) => !v)}
                      aria-expanded={productDropdownOpen}
                      aria-haspopup="menu"
                      className={`whitespace-nowrap inline-flex items-center gap-1 px-2.5 xl:px-3 py-2 rounded-xl text-xs xl:text-[13px] font-semibold transition active:scale-95 ${
                        productActive || productDropdownOpen
                          ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300 font-bold"
                          : "text-slate-600 dark:text-slate-300 hover:text-[#0F2933] dark:hover:text-white hover:bg-slate-100/70 dark:hover:bg-slate-800"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform ${
                          productDropdownOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {productDropdownOpen && (
                      <div
                        role="menu"
                        className="absolute left-0 mt-2 w-80 rounded-2xl bg-white dark:bg-[#0F2933] border border-slate-200 dark:border-slate-700 shadow-xl p-2 space-y-1 z-50"
                      >
                        {PRODUCT_SUBMENU.map((sub) => {
                          const subActive = pathname === sub.href;
                          return (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              prefetch={true}
                              onClick={() => {
                                setProductDropdownOpen(false);
                                if (pathname !== sub.href) setPendingHref(sub.href);
                              }}
                              className={`flex items-start gap-3 p-3 rounded-xl transition ${
                                subActive
                                  ? "bg-emerald-50 dark:bg-emerald-500/15"
                                  : "hover:bg-slate-50 dark:hover:bg-slate-800/80"
                              }`}
                            >
                              <div
                                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                                  sub.icon === "wash"
                                    ? "bg-sky-500/10 text-sky-600 dark:text-sky-400"
                                    : sub.icon === "stay"
                                    ? "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400"
                                    : sub.icon === "web"
                                    ? "bg-violet-500/10 text-violet-600 dark:text-violet-400"
                                    : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                                }`}
                              >
                                {sub.icon === "wash" ? (
                                  <Shirt className="w-4 h-4" />
                                ) : sub.icon === "stay" ? (
                                  <Building2 className="w-4 h-4" />
                                ) : sub.icon === "web" ? (
                                  <Globe className="w-4 h-4" />
                                ) : (
                                  <Store className="w-4 h-4" />
                                )}
                              </div>
                              <div>
                                <div className="flex items-center gap-1.5">
                                  <p className="text-xs font-extrabold text-[#0F2933] dark:text-white">
                                    {sub.label}
                                  </p>
                                  {sub.icon === "web" && (
                                    <span className="px-1.5 py-0.5 rounded-md bg-violet-600 text-white text-[9px] font-extrabold uppercase">
                                      Baru
                                    </span>
                                  )}
                                  {sub.icon === "stay" && (
                                    <span className="px-1.5 py-0.5 rounded-md bg-indigo-500 text-white text-[9px] font-extrabold uppercase">
                                      Populer
                                    </span>
                                  )}
                                </div>
                                <p className="text-[11px] text-slate-500 dark:text-slate-300 leading-snug mt-0.5">
                                  {sub.desc}
                                </p>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }

              const currentActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              const active = pendingHref ? pendingHref === item.href : currentActive;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch={true}
                  onClick={() => {
                    if (pathname !== item.href) setPendingHref(item.href);
                  }}
                  className={`whitespace-nowrap px-2.5 xl:px-3 py-2 rounded-xl text-xs xl:text-[13px] font-semibold transition active:scale-95 ${
                    active
                      ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300 font-bold"
                      : "text-slate-600 dark:text-slate-300 hover:text-[#0F2933] dark:hover:text-white hover:bg-slate-100/70 dark:hover:bg-slate-800"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            {cms.site.darkModeAllowToggle && (
              <button
                type="button"
                onClick={toggleDark}
                aria-label="Ubah Tema Gelap/Terang"
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition active:scale-95"
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            )}

            {cms.whatsapp.enabled && cms.whatsapp.positions.navbar && (
              <WhatsAppButton
                whatsapp={cms.whatsapp}
                label={cms.whatsapp.buttonLabels.navbar}
                source="navbar"
                className="hidden sm:inline-flex whitespace-nowrap items-center gap-2 px-3.5 xl:px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs xl:text-sm font-bold shadow-sm transition active:scale-95"
              />
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Menu Navigasi"
              className="lg:hidden p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 active:scale-95"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#091B22] px-4 py-3 space-y-1 max-h-[80vh] overflow-y-auto shadow-lg">
            {NAV_LINKS.map((item) => {
              if (item.hasDropdown) {
                const productActive =
                  pathname.startsWith("/produk") || pathname.startsWith("/fitur");
                return (
                  <div key={item.href} className="space-y-1">
                    <button
                      type="button"
                      onClick={() => setMobileProductOpen((v) => !v)}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition ${
                        productActive
                          ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300 font-bold"
                          : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                      }`}
                    >
                      <span>{item.mobileLabel}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          mobileProductOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {mobileProductOpen && (
                      <div className="pl-3 space-y-1">
                        {PRODUCT_SUBMENU.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            prefetch={true}
                            onClick={() => {
                              if (pathname !== sub.href) setPendingHref(sub.href);
                              setMobileOpen(false);
                            }}
                            className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold transition ${
                              pathname === sub.href
                                ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                                : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                            }`}
                          >
                            {sub.icon === "wash" ? (
                              <Shirt className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                            ) : sub.icon === "stay" ? (
                              <Building2 className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                            ) : sub.icon === "web" ? (
                              <Globe className="w-3.5 h-3.5 text-violet-500 shrink-0" />
                            ) : (
                              <Store className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                            )}
                            <span>{sub.label}</span>
                            {sub.icon === "web" && (
                              <span className="px-1.5 py-0.5 rounded bg-violet-600 text-white text-[9px] font-extrabold uppercase">
                                Baru
                              </span>
                            )}
                            {sub.icon === "stay" && (
                              <span className="px-1.5 py-0.5 rounded bg-indigo-500 text-white text-[9px] font-extrabold uppercase">
                                Populer
                              </span>
                            )}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              const currentActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              const active = pendingHref ? pendingHref === item.href : currentActive;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch={true}
                  onClick={() => {
                    if (pathname !== item.href) setPendingHref(item.href);
                    setMobileOpen(false);
                  }}
                  className={`block px-3.5 py-2.5 rounded-xl text-sm font-semibold transition active:scale-[0.99] ${
                    active
                      ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300 font-bold"
                      : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                  }`}
                >
                  {item.mobileLabel}
                </Link>
              );
            })}
            {cms.whatsapp.enabled && cms.whatsapp.positions.navbar && (
              <div className="pt-2">
                <WhatsAppButton
                  whatsapp={cms.whatsapp}
                  label={cms.whatsapp.buttonLabels.navbar}
                  source="mobile_navbar"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-500 text-white text-sm font-bold"
                />
              </div>
            )}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-[#0F2933] text-slate-300 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-4 space-y-4">
            <div className="inline-block bg-white rounded-xl px-3 py-1.5">
              <img
                src={cms.site.logoUrl || "/kelokra-logo.png"}
                alt={cms.site.siteName}
                className="h-7 w-auto object-contain"
              />
            </div>
            <p className="text-sm font-bold text-emerald-400">
              {cms.site.tagline}
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">
              {cms.site.footerNote}
            </p>
            <div className="space-y-1.5 text-xs text-slate-300 pt-1">
              {cms.whatsapp.enabled && cms.whatsapp.positions.footer && (
                <a
                  href={buildWhatsAppOrderUrl(cms.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWaClickClient("footer")}
                  className="flex items-center gap-2 text-emerald-400 hover:underline font-semibold"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>WhatsApp: {cms.whatsapp.phoneDisplay}</span>
                </a>
              )}
              <a
                href={cms.site.socialInstagram || "https://instagram.com/kelokra.web.id"}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-emerald-400 hover:underline font-semibold"
              >
                <span className="w-4 h-4 shrink-0 inline-flex items-center justify-center font-extrabold text-[11px] border border-emerald-400/60 rounded">
                  IG
                </span>
                <span>Instagram: @kelokra.web.id</span>
              </a>
              <a
                href={`mailto:${cms.site.contactEmail || "kelokra@gmail.com"}`}
                className="flex items-center gap-2 text-slate-300 hover:text-emerald-400 transition"
              >
                <Mail className="w-4 h-4 shrink-0 text-emerald-400" />
                <span>Gmail: {cms.site.contactEmail || "kelokra@gmail.com"}</span>
              </a>
              {cms.site.contactAddress && (
                <p className="flex items-center gap-2 text-slate-400">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span>{cms.site.contactAddress}</span>
                </p>
              )}
            </div>
          </div>

          <div className="md:col-span-4 grid grid-cols-2 gap-4 text-xs">
            <div className="space-y-2.5">
              <p className="text-white font-extrabold uppercase tracking-wider text-[11px]">
                Produk
              </p>
              <div className="flex flex-col space-y-2">
                <Link href="/" className="hover:text-emerald-400 transition">Beranda</Link>
                <Link href="/produk/pos" className="hover:text-emerald-400 transition">KELOKRA POS</Link>
                <Link href="/produk/wash" className="hover:text-emerald-400 transition">KELOKRA WASH</Link>
                <Link href="/produk/stay" className="hover:text-emerald-400 transition">KELOKRA STAY</Link>
                <Link href="/produk/web" className="hover:text-emerald-400 transition">KELOKRA WEB (Buat Website)</Link>
                <Link href="/galeri" className="hover:text-emerald-400 transition">Galeri Aplikasi</Link>
                <Link href="/harga" className="hover:text-emerald-400 transition">Harga / Paket</Link>
              </div>
            </div>
            <div className="space-y-2.5">
              <p className="text-white font-extrabold uppercase tracking-wider text-[11px]">
                Informasi
              </p>
              <div className="flex flex-col space-y-2">
                <Link href="/tentang" className="hover:text-emerald-400 transition">Tentang Kami</Link>
                <Link href="/testimoni" className="hover:text-emerald-400 transition">Testimoni</Link>
                <Link href="/kontak" className="hover:text-emerald-400 transition">Kontak</Link>
              </div>
            </div>
          </div>

          <div className="md:col-span-4 space-y-3">
            {cms.site.newsletterEnabled && (
              <>
                <p className="text-white font-extrabold text-sm">
                  Dapatkan Info Pembaruan KELOKRA
                </p>
                <p className="text-xs text-slate-400">
                  Tinggalkan email Anda untuk menerima info fitur baru & promo resmi KELOKRA.
                </p>
                <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="emailanda@gmail.com"
                    className="flex-1 px-3 py-2 rounded-xl bg-white/10 border border-white/15 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-400"
                  />
                  <button
                    type="submit"
                    disabled={isSubscribing}
                    className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold shrink-0"
                  >
                    {isSubscribing ? "..." : "Daftar"}
                  </button>
                </form>
                {newsletterStatus && (
                  <p className="text-[11px] text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{newsletterStatus}</span>
                  </p>
                )}
              </>
            )}

            {(cms.site.socialInstagram ||
              cms.site.socialTiktok ||
              cms.site.socialYoutube) && (
              <div className="flex flex-wrap gap-3 pt-2 text-xs">
                {cms.site.socialInstagram && (
                  <a
                    href={cms.site.socialInstagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-400 hover:underline"
                  >
                    Instagram
                  </a>
                )}
                {cms.site.socialTiktok && (
                  <a
                    href={cms.site.socialTiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-400 hover:underline"
                  >
                    TikTok
                  </a>
                )}
                {cms.site.socialYoutube && (
                  <a
                    href={cms.site.socialYoutube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-400 hover:underline"
                  >
                    YouTube
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="border-t border-white/10 py-4 px-4 sm:px-6 text-center text-[11px] text-slate-400">
          © {new Date().getFullYear()} {cms.site.siteName}. Seluruh hak cipta dilindungi.
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      {cms.whatsapp.enabled && cms.whatsapp.positions.floating && (
        <a
          href={buildWhatsAppOrderUrl(cms.whatsapp)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWaClickClient("floating")}
          aria-label="Order atau Konsultasi via WhatsApp"
          className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs sm:text-sm shadow-xl hover:scale-105 transition"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="hidden sm:inline">{cms.whatsapp.buttonLabels.navbar || "Order Sekarang"}</span>
        </a>
      )}
    </div>
  );
}
