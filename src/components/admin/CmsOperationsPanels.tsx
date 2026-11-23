"use client";

import React, { useState } from "react";
import {
  Download,
  Mail,
  MessageCircle,
  Plus,
  ShieldCheck,
  Trash2,
  Upload,
} from "lucide-react";
import type { PromoCmsContent, PromoFullState } from "@/types/promo";
import { buildWhatsAppOrderUrl, normalizeWaDigits } from "@/lib/wa-helper";

interface OperationsPanelsProps {
  section: "messages" | "whatsapp" | "seo" | "admins" | "logs";
  state: PromoFullState;
  currentAdminId: string;
  currentAdminRole: "SUPER_ADMIN" | "EDITOR";
  onUpdateCms: (nextCms: PromoCmsContent, sectionName: string) => Promise<void>;
  onRefreshState: () => Promise<void>;
  onToast: (msg: string) => void;
}

export function CmsOperationsPanels({
  section,
  state,
  currentAdminId,
  currentAdminRole,
  onUpdateCms,
  onRefreshState,
  onToast,
}: OperationsPanelsProps) {
  const { cms, messages, subscribers, admins, logs } = state;

  // Create Admin Form
  const [admName, setAdmName] = useState("");
  const [admUser, setAdmUser] = useState("");
  const [admPass, setAdmPass] = useState("");
  const [admRole, setAdmRole] = useState<"SUPER_ADMIN" | "EDITOR">("EDITOR");
  const [busy, setBusy] = useState(false);

  const callAdminAction = async (payload: Record<string, unknown>) => {
    setBusy(true);
    try {
      const res = await fetch("/api/admin/actions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        onToast(data.error || "Aksi gagal.");
        return false;
      }
      await onRefreshState();
      return true;
    } catch {
      onToast("Gagal terhubung ke server.");
      return false;
    } finally {
      setBusy(false);
    }
  };

  const handleDownloadBackup = () => {
    const blob = new Blob([JSON.stringify(cms, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `kelokra-promo-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    onToast("Backup konten CMS (.json) berhasil diunduh.");
  };

  return (
    <div className="space-y-6">
      {/* 1. PESAN MASUK & NEWSLETTER */}
      {section === "messages" && (
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-extrabold text-[#0F2933] dark:text-white">
              Pesan Masuk Formulir Kontak ({messages.length})
            </h2>
            <p className="text-xs text-slate-500">
              Ubah status tindak lanjut pesan calon pelanggan atau balas cepat via WhatsApp.
            </p>
          </div>

          {messages.length === 0 ? (
            <div className="p-8 text-center rounded-2xl border border-dashed border-slate-300 text-xs text-slate-500">
              Belum ada pesan masuk dari halaman Kontak.
            </div>
          ) : (
            <div className="space-y-3">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className="p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-extrabold text-[#0F2933] dark:text-white">
                        {m.subject}
                      </p>
                      <p className="text-xs text-slate-500">
                        Dari <b>{m.name}</b> • Balasan: <b>{m.replyContact}</b> •{" "}
                        {new Date(m.createdAt).toLocaleString("id-ID")}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <select
                        value={m.status}
                        disabled={busy}
                        onChange={(e) =>
                          void callAdminAction({
                            action: "update_message_status",
                            id: m.id,
                            status: e.target.value,
                          })
                        }
                        className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold"
                      >
                        <option value="BARU">BARU</option>
                        <option value="DIPROSES">DIPROSES</option>
                        <option value="SELESAI">SELESAI</option>
                      </select>
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() =>
                          void callAdminAction({ action: "delete_message", id: m.id })
                        }
                        className="p-2 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800 p-3 rounded-xl">
                    {m.message}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 space-y-3">
            <h3 className="text-sm font-extrabold flex items-center gap-2">
              <Mail className="w-4 h-4 text-emerald-500" />
              <span>Daftar Email Newsletter ({subscribers.length})</span>
            </h3>
            {subscribers.length === 0 ? (
              <p className="text-xs text-slate-400">Belum ada pendaftar newsletter.</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {subscribers.map((s) => (
                  <span
                    key={s.id}
                    className="px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-semibold"
                  >
                    {s.email}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 2. PENGATURAN WHATSAPP (Section 6 Exact Match) */}
      {section === "whatsapp" && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 space-y-5">
          <div>
            <h2 className="text-lg font-extrabold text-[#0F2933] dark:text-white flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-emerald-500" />
              <span>Pengaturan Pemesanan WhatsApp</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Perubahan nomor dan pesan otomatis langsung diterapkan pada seluruh tombol Order/Konsultasi di website publik.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div>
              <label className="block font-bold mb-1">Nomor WhatsApp Tampilan</label>
              <input
                type="text"
                value={cms.whatsapp.phoneDisplay}
                onChange={(e) => {
                  const display = e.target.value;
                  const digits = normalizeWaDigits(display);
                  void onUpdateCms(
                    {
                      ...cms,
                      whatsapp: {
                        ...cms.whatsapp,
                        phoneDisplay: display,
                        phoneDigits: digits,
                      },
                    },
                    "Pengaturan WhatsApp"
                  );
                }}
                placeholder="+62 851-8205-4649"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent"
              />
              <p className="text-[11px] text-emerald-600 mt-1 font-mono">
                Tautan aktif: {buildWhatsAppOrderUrl(cms.whatsapp).split("?")[0]}
              </p>
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl border border-slate-200 dark:border-slate-700">
              <div>
                <p className="font-bold">Status Tombol WhatsApp</p>
                <p className="text-xs text-slate-500">Aktif/nonaktifkan seluruh CTA WA</p>
              </div>
              <input
                type="checkbox"
                checked={cms.whatsapp.enabled}
                onChange={(e) =>
                  void onUpdateCms(
                    {
                      ...cms,
                      whatsapp: { ...cms.whatsapp, enabled: e.target.checked },
                    },
                    "Pengaturan WhatsApp"
                  )
                }
                className="w-5 h-5 accent-emerald-500"
              />
            </div>
          </div>

          <div className="space-y-3 text-xs sm:text-sm">
            <div>
              <label className="block font-bold mb-1">Pesan Otomatis Umum</label>
              <textarea
                rows={4}
                value={cms.whatsapp.generalMessage}
                onChange={(e) =>
                  void onUpdateCms(
                    {
                      ...cms,
                      whatsapp: { ...cms.whatsapp, generalMessage: e.target.value },
                    },
                    "Pengaturan WhatsApp"
                  )
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent"
              />
            </div>
            <div>
              <label className="block font-bold mb-1">
                Template Pesan Per Paket (gunakan {"{paket}"} untuk nama paket otomatis)
              </label>
              <textarea
                rows={3}
                value={cms.whatsapp.packageMessageTemplate}
                onChange={(e) =>
                  void onUpdateCms(
                    {
                      ...cms,
                      whatsapp: {
                        ...cms.whatsapp,
                        packageMessageTemplate: e.target.value,
                      },
                    },
                    "Pengaturan WhatsApp"
                  )
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
            {(
              [
                ["navbar", "Teks Navbar"],
                ["hero", "Teks Hero"],
                ["feature", "Teks Fitur"],
                ["package", "Teks Pilih Paket"],
                ["askPrice", "Teks Tanyakan Harga"],
              ] as const
            ).map(([k, label]) => (
              <div key={k}>
                <label className="block font-bold text-slate-500 mb-1">{label}</label>
                <input
                  type="text"
                  value={cms.whatsapp.buttonLabels[k]}
                  onChange={(e) =>
                    void onUpdateCms(
                      {
                        ...cms,
                        whatsapp: {
                          ...cms.whatsapp,
                          buttonLabels: {
                            ...cms.whatsapp.buttonLabels,
                            [k]: e.target.value,
                          },
                        },
                      },
                      "Pengaturan WhatsApp"
                    )
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent font-semibold"
                />
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2 text-xs">
            <p className="font-bold text-slate-500 uppercase">Posisi Tombol Tampil</p>
            <div className="flex flex-wrap gap-4">
              {(
                [
                  ["navbar", "Navbar Atas"],
                  ["hero", "Hero Beranda"],
                  ["footer", "Footer Bawah"],
                  ["floating", "Floating Button Mengambang"],
                ] as const
              ).map(([posKey, posLabel]) => (
                <label key={posKey} className="inline-flex items-center gap-2 font-semibold">
                  <input
                    type="checkbox"
                    checked={cms.whatsapp.positions[posKey]}
                    onChange={(e) =>
                      void onUpdateCms(
                        {
                          ...cms,
                          whatsapp: {
                            ...cms.whatsapp,
                            positions: {
                              ...cms.whatsapp.positions,
                              [posKey]: e.target.checked,
                            },
                          },
                        },
                        "Pengaturan WhatsApp"
                      )
                    }
                    className="accent-emerald-500"
                  />
                  <span>{posLabel}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 3. SEO */}
      {section === "seo" && (
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 space-y-4 text-xs sm:text-sm">
          <div>
            <h2 className="text-lg font-extrabold text-[#0F2933] dark:text-white">
              Pengaturan SEO & Metadata Pencarian
            </h2>
            <p className="text-xs text-slate-500">
              Membantu halaman website KELOKRA lebih mudah ditemukan di Google dan rapi saat dibagikan ke WhatsApp.
            </p>
          </div>
          <div>
            <label className="block font-bold mb-1">Meta Title Website</label>
            <input
              type="text"
              value={cms.seo.metaTitle}
              onChange={(e) =>
                void onUpdateCms(
                  { ...cms, seo: { ...cms.seo, metaTitle: e.target.value } },
                  "SEO"
                )
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent font-bold"
            />
          </div>
          <div>
            <label className="block font-bold mb-1">Meta Description</label>
            <textarea
              rows={3}
              value={cms.seo.metaDescription}
              onChange={(e) =>
                void onUpdateCms(
                  { ...cms, seo: { ...cms.seo, metaDescription: e.target.value } },
                  "SEO"
                )
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent"
            />
          </div>
          <div>
            <label className="block font-bold mb-1">Kata Kunci (Keywords, pisahkan koma)</label>
            <input
              type="text"
              value={cms.seo.keywords}
              onChange={(e) =>
                void onUpdateCms(
                  { ...cms, seo: { ...cms.seo, keywords: e.target.value } },
                  "SEO"
                )
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent"
            />
          </div>
          <div>
            <label className="block font-bold mb-1">URL Gambar Berbagi (OG Image)</label>
            <input
              type="text"
              value={cms.seo.ogImageUrl}
              onChange={(e) =>
                void onUpdateCms(
                  { ...cms, seo: { ...cms.seo, ogImageUrl: e.target.value } },
                  "SEO"
                )
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent"
            />
          </div>
        </div>
      )}

      {/* 4. MANAJEMEN ADMIN */}
      {section === "admins" && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 space-y-4">
            <h2 className="text-lg font-extrabold flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-500" />
              <span>Manajemen Akun Pengelola Website</span>
            </h2>
            {currentAdminRole !== "SUPER_ADMIN" ? (
              <p className="text-xs text-amber-600 font-semibold">
                Hanya Super Admin yang dapat menambah atau menonaktifkan akun pengelola lain.
              </p>
            ) : (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const ok = await callAdminAction({
                    action: "create_admin",
                    name: admName,
                    username: admUser,
                    password: admPass,
                    role: admRole,
                  });
                  if (ok) {
                    setAdmName("");
                    setAdmUser("");
                    setAdmPass("");
                    onToast("Akun pengelola baru berhasil dibuat!");
                  }
                }}
                className="grid grid-cols-1 md:grid-cols-5 gap-3 text-xs"
              >
                <input
                  type="text"
                  required
                  value={admName}
                  onChange={(e) => setAdmName(e.target.value)}
                  placeholder="Nama Pengelola"
                  className="px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent"
                />
                <input
                  type="text"
                  required
                  value={admUser}
                  onChange={(e) => setAdmUser(e.target.value)}
                  placeholder="Username"
                  className="px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent"
                />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={admPass}
                  onChange={(e) => setAdmPass(e.target.value)}
                  placeholder="Password (min 6)"
                  className="px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent"
                />
                <select
                  value={admRole}
                  onChange={(e) =>
                    setAdmRole(e.target.value as "SUPER_ADMIN" | "EDITOR")
                  }
                  className="px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                >
                  <option value="EDITOR">EDITOR KONTEN</option>
                  <option value="SUPER_ADMIN">SUPER ADMIN</option>
                </select>
                <button
                  type="submit"
                  disabled={busy}
                  className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold inline-flex items-center justify-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tambah</span>
                </button>
              </form>
            )}
          </div>

          <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 space-y-3">
            <h3 className="text-sm font-extrabold">Daftar Pengelola Tambahan ({admins.length})</h3>
            {admins.length === 0 ? (
              <p className="text-xs text-slate-400">
                Belum ada pengelola tambahan. Akun Super Admin utama dikonfigurasi di server.
              </p>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                {admins.map((a) => (
                  <div
                    key={a.id}
                    className="py-3 flex flex-wrap items-center justify-between gap-2"
                  >
                    <div>
                      <p className="font-extrabold">
                        {a.name}{" "}
                        <span className="font-mono text-slate-400">@{a.username}</span>
                      </p>
                      <p className="text-slate-500">
                        Role: {a.role} • Login terakhir: {a.lastLogin}
                      </p>
                    </div>
                    {currentAdminRole === "SUPER_ADMIN" && a.id !== currentAdminId && (
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            void callAdminAction({ action: "toggle_admin", id: a.id })
                          }
                          className={`px-3 py-1.5 rounded-lg font-bold border ${
                            a.active
                              ? "border-emerald-300 bg-emerald-50 text-emerald-700"
                              : "border-slate-200 text-slate-400"
                          }`}
                        >
                          {a.active ? "Aktif" : "Nonaktif"}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            void callAdminAction({ action: "delete_admin", id: a.id })
                          }
                          className="p-2 rounded-lg border border-rose-200 text-rose-600"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 5. LOG AKTIVITAS & BACKUP */}
      {section === "logs" && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 space-y-4">
            <h2 className="text-lg font-extrabold text-[#0F2933] dark:text-white">
              Backup & Pemulihan Konten Website
            </h2>
            <p className="text-xs text-slate-500">
              Unduh seluruh teks, fitur, artikel, FAQ, paket, dan pengaturan WhatsApp ke file JSON atau pulihkan sewaktu-waktu.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleDownloadBackup}
                className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold inline-flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Unduh Backup CMS (.JSON)</span>
              </button>
              {currentAdminRole === "SUPER_ADMIN" && (
                <label className="cursor-pointer px-4 py-2.5 rounded-xl bg-[#0F2933] text-white text-xs font-bold inline-flex items-center gap-2">
                  <Upload className="w-4 h-4" />
                  <span>Pulihkan / Restore (.JSON)</span>
                  <input
                    type="file"
                    accept=".json,application/json"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      const reader = new FileReader();
                      reader.onload = async () => {
                        try {
                          const parsed = JSON.parse(String(reader.result || "{}"));
                          const ok = await callAdminAction({
                            action: "restore_backup",
                            cms: parsed,
                          });
                          if (ok) onToast("Backup CMS berhasil dipulihkan!");
                        } catch {
                          onToast("File JSON tidak valid.");
                        }
                      };
                      reader.readAsText(file);
                      e.target.value = "";
                    }}
                  />
                </label>
              )}
            </div>
          </div>

          <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 space-y-3">
            <h3 className="text-base font-extrabold">Log Aktivitas & Audit Perubahan</h3>
            {logs.length === 0 ? (
              <p className="text-xs text-slate-400">Belum ada aktivitas tercatat.</p>
            ) : (
              <div className="space-y-2 max-h-96 overflow-y-auto text-xs">
                {logs.map((l) => (
                  <div
                    key={l.id}
                    className="p-3 rounded-xl border border-slate-100 dark:border-slate-800 flex flex-wrap justify-between gap-2"
                  >
                    <div>
                      <span className="font-bold text-emerald-600">[{l.action}]</span>{" "}
                      <span className="font-semibold">{l.actor}</span> —{" "}
                      <span className="text-slate-600 dark:text-slate-300">
                        {l.details}
                      </span>
                    </div>
                    <span className="text-slate-400">{l.timestamp}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
