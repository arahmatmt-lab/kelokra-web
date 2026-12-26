import React from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Sparkles,
  Shirt,
  Store,
  Building2,
  Printer,
  ShieldCheck,
  Users,
  BellRing,
  Smartphone,
  ArrowRight,
  Clock,
  Receipt,
  TrendingUp,
  DoorOpen,
  FileText,
  Zap,
  Globe,
  Wrench,
  MessageCircle,
  ExternalLink,
  Check,
  Palette,
  Search,
  Layers,
  Headphones,
} from "lucide-react";
import type { PromoCmsContent } from "@/types/promo";
import { PublicShell } from "@/components/public/PublicShell";
import { WhatsAppButton } from "@/components/public/WhatsAppButton";
import {
  PricingPackagesSection,
  type KelokraSystemType,
} from "@/components/public/PricingPackagesSection";
import { DynamicIcon } from "@/components/DynamicIcon";
import { AppPreviewMockup } from "@/components/AppPreviewMockup";

interface ProductDetailViewProps {
  product: KelokraSystemType;
  cms: PromoCmsContent;
}

const WASH_FEATURES = [
  {
    title: "Kategori Layanan Laundry Lengkap & Fleksibel",
    desc: "Bebas atur layanan Cuci Kiloan (Reguler/Express/Kilat), Cuci Satuan (Bedcover, Jas, Sepatu, Karpet), Cuci + Setrika, maupun Setrika Saja dengan satuan kg/pcs.",
    icon: Shirt,
  },
  {
    title: "Cetak Struk Thermal & Kirim Nota ke WA Pelanggan",
    desc: "Cetak nota cucian rapi di printer Bluetooth 58mm/80mm dan kirim rincian nota digital lengkap langsung ke nomor WhatsApp pelanggan.",
    icon: Printer,
  },
  {
    title: "Manajemen Shift Laci & Rekap Kasir Pagi vs Sore",
    desc: "Catat modal awal laci saat buka shift, hitung otomatis uang tunai yang masuk, dan pantau perbandingan omzet Kasir 1 (Shift Pagi) vs Kasir 2 (Shift Sore).",
    icon: Users,
  },
  {
    title: "Kontrol Stok Parfum, Deterjen & Biaya Operasional",
    desc: "Dilengkapi Batas Peringatan Habis untuk stok deterjen, parfum, plastik kemasan, serta pencatatan pengeluaran listrik/gas untuk hitung Laba Bersih otomatis.",
    icon: BellRing,
  },
  {
    title: "Akses Owner & Kasir Terpisah + Diskon Khusus Owner",
    desc: "Kasir fokus melayani penerimaan & pembayaran cucian, sementara pembuatan promo diskon dan Laporan Laba Bersih hanya bisa diakses Owner.",
    icon: ShieldCheck,
  },
  {
    title: "Pantau dari HP di Rumah & Mode Offline PWA",
    desc: "Owner dapat memantau uang laci dan transaksi harian dari HP kapan saja. Kasir tetap bisa memproses transaksi Tunai meski koneksi internet terputus.",
    icon: Smartphone,
  },
];

const WASH_WORKFLOW = [
  {
    step: "01",
    title: "Terima & Timbang Cucian",
    desc: "Pilih kategori Kiloan, Express, atau Satuan (Bedcover/Sepatu), masukkan berat/qty & nama/WA pelanggan dalam hitungan detik.",
    icon: Clock,
  },
  {
    step: "02",
    title: "Cetak Struk / Kirim Nota WA",
    desc: "Cetak struk thermal 58/80mm untuk ditempel di keranjang cucian atau langsung kirim nota digital ke WhatsApp pelanggan.",
    icon: Receipt,
  },
  {
    step: "03",
    title: "Proses Bayar Tunai / QRIS / Transfer",
    desc: "Terima pembayaran di awal (Lunas) maupun saat pengambilan dengan pilihan Tunai, QRIS toko, atau transfer M-Banking.",
    icon: Smartphone,
  },
  {
    step: "04",
    title: "Tutup Shift Laci & Cek Laba Bersih",
    desc: "Saat ganti shift atau tutup outlet, kasir setor sesuai hitungan laci dan Owner langsung melihat Laba Bersih setelah dikurangi biaya bahan & operasional.",
    icon: TrendingUp,
  },
];

const STAY_FEATURES = [
  {
    title: "Peta & Status Kamar Visual Real-Time",
    desc: "Pantau seluruh unit kamar per lantai dan cabang dalam 1 layar — langsung terlihat kamar Kosong, Terisi, Dibooking DP, atau Perbaikan lengkap dengan fasilitas & tarifnya.",
    icon: DoorOpen,
  },
  {
    title: "Check-in Cepat, Booking DP & Cetak E-Kontrak PDF",
    desc: "Proses masuk penghuni, tambah teman sekamar, perpanjangan kontrak, pindah kamar, hingga kalkulator pengembalian deposit saat Check-out, lengkap cetak Surat Perjanjian Sewa (PDF).",
    icon: FileText,
  },
  {
    title: "Saklar ON/OFF Listrik, Air, WiFi & Iuran Fleksibel",
    desc: "Bebas aktif/nonaktifkan komponen tagihan sesuai aturan kos Anda: hitung otomatis meteran listrik (kWh) & air (m³), tarif tetap bulanan, atau mode token listrik pribadi.",
    icon: Zap,
  },
  {
    title: "Status Pembayaran Per Kamar & Per Nama Penyewa",
    desc: "Cek cepat siapa yang sudah Lunas, Cicilan/DP, atau Jatuh Tempo baik dikelompokkan per Nomor Kamar maupun per Nama Penyewa — anti bingung meski puluhan kamar.",
    icon: Users,
  },
  {
    title: "Portal Anak Kos Publik + Cetak PDF dari HP",
    desc: "Cukup bagikan 1 link portal resmi kos Anda. Anak kos dapat mengecek status pembayaran mereka sendiri berdasarkan Kamar/Nama dan langsung mengunduh Invoice/Kuitansi PDF tanpa akses admin.",
    icon: Globe,
  },
  {
    title: "Auto-Draft Tagihan Bulanan & Cetak Kuitansi PDF",
    desc: "Terbitkan tagihan bulanan untuk seluruh penghuni aktif dalam sekali klik (H-7 jatuh tempo), cetak Kuitansi Lunas maupun Invoice PDF resmi siap kirim ke penghuni/orang tua.",
    icon: Printer,
  },
  {
    title: "Pengingat WhatsApp 1-Klik & Log Komunikasi",
    desc: "Kirim rincian tagihan, info rekening transfer, kuitansi lunas, dan pengingat perpanjangan kontrak langsung ke WhatsApp penghuni dengan format profesional + tercatat rapi di riwayat.",
    icon: MessageCircle,
  },
  {
    title: "Tiket Komplain Perbaikan & Biaya Perawatan",
    desc: "Catat laporan kerusakan AC, lampu, keran, atau WiFi per kamar, pantau progres penanganan, hingga masukkan biaya perbaikan otomatis ke pengeluaran operasional kos.",
    icon: Wrench,
  },
  {
    title: "Laporan Laba Bersih Kos & Keamanan Cloud Terisolasi",
    desc: "Hitung otomatis pemasukan sewa dikurangi biaya perawatan & operasional bulanan, pisahkan hak akses Pemilik Kos vs Penjaga Kos, dan pantau aman lewat HP maupun Laptop.",
    icon: ShieldCheck,
  },
];

const STAY_WORKFLOW = [
  {
    step: "01",
    title: "Atur Kamar & Saklar Utilitas",
    desc: "Masukkan daftar kamar, tarif bulanan, deposit, fasilitas, dan tentukan apakah listrik/air/WiFi ditagihkan atau token pribadi.",
    icon: Building2,
  },
  {
    step: "02",
    title: "Check-in & Cetak E-Kontrak PDF",
    desc: "Catat data penghuni atau booking DP dalam hitungan detik, cetak E-Kontrak PDF, dan kamar otomatis berubah status Terisi.",
    icon: FileText,
  },
  {
    step: "03",
    title: "Terbitkan Tagihan, WA & Portal",
    desc: "Buat tagihan bulanan otomatis, kirim rincian ke WA penghuni, dan bagikan link Portal Anak Kos agar penghuni bisa cek status bayar & cetak PDF.",
    icon: Globe,
  },
  {
    step: "04",
    title: "Verifikasi Bayar & Cek Laba Bersih",
    desc: "Verifikasi pembayaran Tunai, QRIS kos, atau transfer bank — kuitansi PDF siap cetak dan Laporan Laba Bersih Kos langsung terupdate real-time.",
    icon: TrendingUp,
  },
];

const STAY_PAIN_POINTS = [
  {
    before: "Tagihan & catatan kamar masih tercecer di buku tulis atau chat WA yang tenggelam",
    after: "Semua kamar, kontrak, status bayar per kamar/nama, & riwayat tercatat rapi di Cloud",
  },
  {
    before: "Penghuni sering tanya 'Bu/Pak, bulan ini saya sudah bayar belum?' atau minta nota ulang",
    after: "Cukup kasih 1 link Portal Anak Kos — penghuni cek status bayar & cetak PDF sendiri dari HP",
  },
  {
    before: "Bingung hitung listrik meteran kWh, air, WiFi, denda telat, & potongan deposit check-out",
    after: "Tinggal aktifkan saklar utilitas — sistem menghitung otomatis sampai total & kuitansi resmi",
  },
  {
    before: "Takut penjaga kos melihat total omzet/laba bersih atau mengubah rekening transfer kos",
    after: "Hak akses Pemilik vs Penjaga Kos terkunci aman dari server — keuangan tetap privat",
  },
];

const POS_TARGETS = [
  "☕ Kafe & Resto",
  "🛍️ Toko Ritel & Fashion",
  "💈 Barbershop & Salon",
  "🔧 Bengkel & Sparepart",
  "🏪 Minimarket & Grosir",
];

const WASH_TARGETS = [
  "🧺 Laundry Kiloan Harian",
  "🛏️ Laundry Satuan & Bedcover",
  "⚡ Laundry Express 3–6 Jam",
  "👟 Cuci Sepatu, Tas & Helm",
  "👔 Dry Cleaning & Jas",
];

const STAY_TARGETS = [
  "🏠 Kos Putra & Putri",
  "🏢 Kos Eksklusif & Residence",
  "🔑 Kontrakan & Paviliun",
  "🛏️ Kost Harian / Bulanan",
  "🏘️ Multi-Cabang Properti Kos",
];

const WEB_FEATURES = [
  {
    title: "Desain Modern & Responsif (HP & Laptop)",
    desc: "Tampilan website rapi, ringan, dan menyesuaikan ukuran layar secara otomatis baik dibuka dari smartphone, tablet, maupun komputer.",
    icon: Smartphone,
  },
  {
    title: "Tampilan Sesuai Identitas Brand Bisnis",
    desc: "Warna, tipografi, logo, dan tata letak dirancang mengikuti karakter usaha Anda agar terlihat profesional dan dipercaya calon pelanggan.",
    icon: Palette,
  },
  {
    title: "Integrasi Tombol WhatsApp & Form Kontak",
    desc: "Pengunjung bisa langsung menghubungi Anda via chat WhatsApp 1-klik atau mengisi formulir pesan dari halaman website.",
    icon: MessageCircle,
  },
  {
    title: "Struktur SEO Dasar Siap Diindeks Google",
    desc: "Dilengkapi pengaturan judul halaman, deskripsi meta, dan struktur semantic yang rapi agar website mudah dikenali mesin pencari.",
    icon: Search,
  },
  {
    title: "Fleksibel & Bisa Custom Sesuai Kebutuhan",
    desc: "Mulai dari landing page sederhana, company profile multi-halaman, katalog produk/jasa, hingga website custom dengan dashboard admin.",
    icon: Layers,
  },
  {
    title: "Konsultasi Ramah & Pendampingan Tayang",
    desc: "Bingung mulai dari mana? Tim KELOKRA siap bantu diskusi konsep, isi konten awal, sampai website Anda siap dibagikan ke pelanggan.",
    icon: Headphones,
  },
];

const WEB_WORKFLOW = [
  {
    step: "01",
    title: "Konsultasi & Konsep via WA",
    desc: "Ceritakan jenis bisnis, contoh referensi yang disukai, serta fitur yang dibutuhkan langsung lewat chat WhatsApp.",
    icon: MessageCircle,
  },
  {
    step: "02",
    title: "Estimasi Harga Transparan",
    desc: "Harga dimulai Rp 500.000 saja — kami berikan rincian biaya & estimasi pengerjaan yang jelas sesuai cakupan proyek.",
    icon: Receipt,
  },
  {
    step: "03",
    title: "Proses Pembuatan & Review",
    desc: "Tim mulai merancang tampilan & fitur website, lalu mengirimkan tautan pratinjau untuk Anda cek bersama.",
    icon: Layers,
  },
  {
    step: "04",
    title: "Website Online & Siap Pakai",
    desc: "Setelah disetujui, website dipublikasikan dan siap dibagikan ke pelanggan, Google, maupun media sosial Anda.",
    icon: Globe,
  },
];

const WEB_TARGETS = [
  "🏪 UMKM & Toko Lokal",
  "🏢 Company Profile & Jasa",
  "🍽️ Resto, Kafe & Katalog",
  "👤 Portofolio & Personal Brand",
  "⚙️ Web Custom & Sistem Bisnis",
];

export function ProductDetailView({ product, cms }: ProductDetailViewProps) {
  const isWash = product === "WASH";
  const isStay = product === "STAY";
  const isPos = product === "POS";
  const isWeb = product === "WEB";

  const activePosFeatures = cms.features
    .filter(
      (f) =>
        f.active &&
        f.id !== "feat-kelokra-wash" &&
        f.id !== "feat-kelokra-stay" &&
        f.id !== "feat-kelokra-web"
    )
    .sort((a, b) => a.order - b.order);
  const visiblePackages = cms.packages
    .filter((p) => p.visible)
    .sort((a, b) => a.order - b.order);

  const productName = isWeb
    ? "KELOKRA WEB"
    : isStay
    ? "KELOKRA STAY"
    : isWash
    ? "KELOKRA WASH"
    : "KELOKRA POS";

  return (
    <PublicShell cms={cms}>
      {/* Top Product Switcher Bar */}
      <div className="border-b border-slate-200/80 dark:border-slate-800 bg-slate-50/80 dark:bg-[#091B22]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-semibold">
            <Link href="/" className="hover:text-emerald-600">
              Beranda
            </Link>
            <span>/</span>
            <span>Produk</span>
            <span>/</span>
            <span className="text-[#0F2933] dark:text-white font-bold">
              {productName}
            </span>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
            <Link
              href="/produk/pos"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-extrabold transition ${
                isPos
                  ? "bg-emerald-500 text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              <Store className="w-3.5 h-3.5" />
              <span>KELOKRA POS</span>
            </Link>
            <Link
              href="/produk/wash"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-extrabold transition ${
                isWash
                  ? "bg-sky-600 text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              <Shirt className="w-3.5 h-3.5" />
              <span>KELOKRA WASH</span>
            </Link>
            <Link
              href="/produk/stay"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-extrabold transition ${
                isStay
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>KELOKRA STAY</span>
            </Link>
            <Link
              href="/produk/web"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-extrabold transition ${
                isWeb
                  ? "bg-violet-600 text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>KELOKRA WEB</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Product Hero */}
      <section
        className={`border-b border-slate-100 dark:border-slate-800 ${
          isWeb
            ? "bg-gradient-to-b from-violet-50/80 via-white to-white dark:from-[#0F2933] dark:via-[#091B22] dark:to-[#091B22]"
            : isStay
            ? "bg-gradient-to-b from-indigo-50/80 via-white to-white dark:from-[#0F2933] dark:via-[#091B22] dark:to-[#091B22]"
            : isWash
            ? "bg-gradient-to-b from-sky-50/80 via-white to-white dark:from-[#0F2933] dark:via-[#091B22] dark:to-[#091B22]"
            : "bg-gradient-to-b from-emerald-50/70 via-white to-white dark:from-[#0F2933] dark:via-[#091B22] dark:to-[#091B22]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-extrabold ${
                isWeb
                  ? "bg-violet-600 text-white"
                  : isStay
                  ? "bg-indigo-600 text-white"
                  : isWash
                  ? "bg-sky-600 text-white"
                  : "bg-emerald-500 text-white"
              }`}
            >
              {isWeb ? (
                <Globe className="w-3.5 h-3.5" />
              ) : isStay ? (
                <Building2 className="w-3.5 h-3.5" />
              ) : isWash ? (
                <Shirt className="w-3.5 h-3.5" />
              ) : (
                <Store className="w-3.5 h-3.5" />
              )}
              <span>
                {isWeb
                  ? "KELOKRA WEB • Jasa Pembuatan Website Profesional"
                  : isStay
                  ? "KELOKRA STAY • Sistem Manajemen Kos & Kontrakan Pintar"
                  : isWash
                  ? "KELOKRA WASH • Khusus Usaha Laundry"
                  : "KELOKRA POS • Kasir Multi-Usaha Cloud"}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F2933] dark:text-white leading-tight">
              {isWeb
                ? "Jasa Pembuatan Website Profesional Mulai Rp 500.000 — Konsultasi Harga via WA"
                : isStay
                ? "Kelola Kamar Kos, Tagihan Bulanan, Listrik/Air & Portal Penghuni Tanpa Ribet Manual"
                : isWash
                ? "Sistem Kasir Laundry Modern: Nota Cucian, Uang Laci & Laba Bersih Tanpa Selisih"
                : "Sistem Kasir POS, Kontrol Stok & Laba Rugi Lengkap untuk Semua Jenis Usaha"}
            </h1>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {isWeb ? (
                <>
                  Selain aplikasi cloud POS, WASH, dan STAY, tim KELOKRA juga menerima <b>jasa pembuatan website</b> untuk UMKM, toko, jasa, portofolio, company profile, hingga web custom. <b>Dimulai Rp 500.000 saja</b> — ceritakan kebutuhan Anda dan konsultasikan estimasi harga langsung via WhatsApp!
                </>
              ) : isStay ? (
                <>
                  Dirancang khusus untuk <b>Pemilik Kos Putra/Putri, Kos Eksklusif, Residence, hingga Kontrakan</b>. Pantau peta kamar, check-in &amp; E-Kontrak PDF, atur saklar listrik/air/WiFi fleksibel, cek status bayar per kamar maupun nama penyewa, hingga bagikan <b>Portal Anak Kos (Cek Bayar &amp; Cetak PDF)</b> — lengkap <b>FREE 25 Hari Uji Coba Full Fitur</b>!
                </>
              ) : isWash ? (
                <>
                  Dirancang khusus untuk operasional <b>Laundry Kiloan, Satuan, Express &amp; Dry Cleaning</b>. Dilengkapi cetak struk thermal, kirim nota otomatis ke WhatsApp pelanggan, manajemen shift laci Kasir Pagi vs Sore, serta <b>FREE 25 Hari Uji Coba Full Fitur</b> + gratis input daftar harga layanan pertama Anda!
                </>
              ) : (
                <>
                  Solusi kasir cloud &amp; mode offline PWA untuk <b>Kafe, Resto, Toko Ritel, Barbershop, Bengkel, hingga Minimarket</b>. Pantau omzet real-time, HPP, stok opname, dan performa kasir langsung dari HP maupun laptop dengan <b>FREE 25 Hari Uji Coba Full Fitur</b>!
                </>
              )}
            </p>

            <ul className="space-y-2 text-xs sm:text-sm text-[#0F2933] dark:text-slate-200 font-semibold">
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  className={`w-4 h-4 shrink-0 mt-0.5 ${
                    isWeb
                      ? "text-violet-600 dark:text-violet-400"
                      : isStay
                      ? "text-indigo-600 dark:text-indigo-400"
                      : isWash
                      ? "text-sky-600 dark:text-sky-400"
                      : "text-emerald-600 dark:text-emerald-400"
                  }`}
                />
                <span>
                  {isWeb ? (
                    <>
                      <b>Harga Terjangkau:</b> Pembuatan website dimulai dari{" "}
                      <b>Rp 500.000 saja</b> (menyesuaikan kebutuhan &amp; fitur)
                    </>
                  ) : (
                    <>
                      <b>Promo Free 25 Hari:</b> Uji coba gratis 25 hari penuh
                      semua fitur tanpa biaya setup
                    </>
                  )}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  className={`w-4 h-4 shrink-0 mt-0.5 ${
                    isWeb
                      ? "text-violet-600 dark:text-violet-400"
                      : isStay
                      ? "text-indigo-600 dark:text-indigo-400"
                      : isWash
                      ? "text-sky-600 dark:text-sky-400"
                      : "text-emerald-600 dark:text-emerald-400"
                  }`}
                />
                <span>
                  {isWeb
                    ? "Desain modern, responsif di HP & Laptop, serta langsung terhubung tombol chat WhatsApp"
                    : isStay
                    ? "Portal Anak Kos Resmi: Penghuni cukup buka link dari HP untuk cek status bayar & unduh PDF"
                    : isWash
                    ? "Gratis bantu inputkan seluruh daftar layanan & harga Laundry Anda sampai siap pakai"
                    : "Gratis pendampingan setup kategori, daftar produk, & metode pembayaran toko Anda"}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  className={`w-4 h-4 shrink-0 mt-0.5 ${
                    isWeb
                      ? "text-violet-600 dark:text-violet-400"
                      : isStay
                      ? "text-indigo-600 dark:text-indigo-400"
                      : isWash
                      ? "text-sky-600 dark:text-sky-400"
                      : "text-emerald-600 dark:text-emerald-400"
                  }`}
                />
                <span>
                  {isWeb ? (
                    <>
                      <b>Konsultasi Gratis via WA:</b> Diskusikan jenis website,
                      tampilan, dan estimasi biaya sebelum pengerjaan
                    </>
                  ) : isStay ? (
                    <>
                      Mulai <b>Rp 60.000 / bulan</b> (sudah termasuk 1 Pemilik Kos
                      + 1 Penjaga Kos, semua fitur aktif 100%)
                    </>
                  ) : (
                    <>
                      Mulai <b>Rp 50.000 / bulan</b> (sudah termasuk 1 Akun Owner
                      + 1 Akun Kasir Utama)
                    </>
                  )}
                </span>
              </li>
            </ul>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <WhatsAppButton
                whatsapp={cms.whatsapp}
                packageName={
                  isWeb
                    ? "Konsultasi Jasa Pembuatan Website KELOKRA WEB (Mulai Rp 500.000)"
                    : `Klaim FREE 25 Hari — ${
                        isStay
                          ? "KELOKRA STAY (Manajemen Kos)"
                          : isWash
                          ? "KELOKRA WASH (Laundry)"
                          : "KELOKRA POS (Multi-Usaha)"
                      }`
                }
                label={
                  isWeb
                    ? "Konsultasi Harga via WA"
                    : isStay
                    ? "Coba Gratis 25 Hari (STAY)"
                    : isWash
                    ? "Coba Gratis 25 Hari (WASH)"
                    : "Coba Gratis 25 Hari (POS)"
                }
                source={`produk_${product.toLowerCase()}_hero`}
                className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-white font-bold text-sm shadow-md transition ${
                  isWeb
                    ? "bg-violet-600 hover:bg-violet-700"
                    : isStay
                    ? "bg-indigo-600 hover:bg-indigo-700"
                    : isWash
                    ? "bg-sky-600 hover:bg-sky-700"
                    : "bg-emerald-500 hover:bg-emerald-600"
                }`}
              />
              {isStay && (
                <a
                  href="https://stay.kelokra.web.id"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#0F2933] hover:bg-slate-900 text-white font-bold text-sm transition"
                >
                  <span>stay.kelokra.web.id</span>
                  <ExternalLink className="w-4 h-4 text-emerald-400" />
                </a>
              )}
              <a
                href="#harga-paket"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-emerald-400 text-[#0F2933] dark:text-white font-bold text-sm transition"
              >
                <span>{isWeb ? "Lihat Opsi Website" : "Lihat Harga Paket"}</span>
                <ArrowRight className="w-4 h-4 text-emerald-500" />
              </a>
            </div>
          </div>

          {/* Right Hero Mockup */}
          <div className="lg:col-span-6">
            {isWeb ? (
              <div className="rounded-2xl bg-[#0F2933] text-white p-4 sm:p-5 border border-violet-400/30 shadow-xl space-y-4">
                <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-400 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-amber-400 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-emerald-400 inline-block" />
                    <span className="text-xs font-extrabold text-violet-300 ml-2">
                      KELOKRA WEB — Preview Website Bisnis Anda
                    </span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-violet-500/20 text-violet-200 text-[11px] font-bold">
                    ● Mulai Rp 500rb
                  </span>
                </div>

                <div className="rounded-xl bg-slate-900/90 border border-slate-700/80 p-4 space-y-3">
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-200 font-mono">
                      https://bisnis-anda.id
                    </span>
                    <span className="text-emerald-400 font-bold">
                      SSL &amp; Responsif ✓
                    </span>
                  </div>

                  <div className="p-4 rounded-xl bg-gradient-to-br from-violet-600/30 via-indigo-600/20 to-emerald-500/15 border border-violet-400/30 space-y-2">
                    <span className="inline-block px-2 py-0.5 rounded-md bg-amber-400 text-[#0F2933] text-[10px] font-extrabold uppercase">
                      Tampilan Brand Anda
                    </span>
                    <p className="text-base sm:text-lg font-extrabold text-white leading-snug">
                      Hadir Lebih Profesional di Google &amp; Dipercaya Calon
                      Pelanggan
                    </p>
                    <p className="text-[11px] text-slate-200">
                      Profil usaha, katalog produk/jasa, galeri, peta lokasi, &amp;
                      tombol order WhatsApp dalam 1 website rapi.
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <span className="px-3 py-1 rounded-lg bg-emerald-500 text-white text-[11px] font-bold">
                        Chat WhatsApp
                      </span>
                      <span className="px-3 py-1 rounded-lg bg-white/10 text-white text-[11px] font-bold">
                        Lihat Katalog
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-[11px]">
                    <div className="p-2.5 rounded-xl bg-slate-800/90 border border-slate-700">
                      <p className="text-violet-300 font-extrabold">Landing Page</p>
                      <p className="text-slate-300">Mulai Rp 500k</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-800/90 border border-slate-700">
                      <p className="text-sky-300 font-extrabold">Company Profile</p>
                      <p className="text-slate-300">Konsultasi WA</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-800/90 border border-slate-700">
                      <p className="text-emerald-300 font-extrabold">Web Custom</p>
                      <p className="text-slate-300">Sesuai Fitur</p>
                    </div>
                  </div>
                </div>
              </div>
            ) : isStay ? (
              <div className="rounded-2xl bg-[#0F2933] text-white p-4 sm:p-5 border border-indigo-400/30 shadow-xl space-y-4">
                <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-400 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-amber-400 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-emerald-400 inline-block" />
                    <span className="text-xs font-extrabold text-indigo-300 ml-2">
                      KELOKRA STAY — Peta Kamar &amp; Tagihan Kos
                    </span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold">
                    ● stay.kelokra.web.id
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5 text-[11px] font-bold">
                  <span className="px-2.5 py-1 rounded-lg bg-indigo-500 text-white">
                    Per Kamar &amp; Nama
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-emerald-300">
                    ⚡ Listrik kWh ON
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-sky-300">
                    💧 Air &amp; WiFi ON
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-amber-300">
                    📄 Portal PDF Aktif
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div className="p-3 rounded-xl bg-slate-800/90 border border-emerald-500/40 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-extrabold text-emerald-300">
                        KAMAR 101 • TERISI
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[9px] font-extrabold">
                        LUNAS
                      </span>
                    </div>
                    <p className="font-extrabold text-white">
                      Andi Pratama (AC + KM Dalam)
                    </p>
                    <p className="text-emerald-400 font-extrabold">
                      Rp 1.250.000 / bln
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-800/90 border border-amber-500/40 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-extrabold text-amber-300">
                        KAMAR 102 • TERISI
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[9px] font-extrabold">
                        BELUM BAYAR
                      </span>
                    </div>
                    <p className="font-extrabold text-white">
                      Siti Rahma (+Listrik 42 kWh)
                    </p>
                    <p className="text-amber-300 font-extrabold">
                      Tagihan: Rp 913.000
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-800/90 border border-sky-500/40 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-extrabold text-sky-300">
                        KAMAR 103 • BOOKING DP
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 text-[9px] font-extrabold">
                        DP MASUK
                      </span>
                    </div>
                    <p className="font-extrabold text-white">
                      Rizky Maulana (Masuk Tgl 10)
                    </p>
                    <p className="text-sky-300 font-extrabold">
                      DP: Rp 500.000
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-800/90 border border-slate-700 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-extrabold text-slate-300">
                        KAMAR 104 • KOSONG
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[9px] font-extrabold">
                        SIAP HUNI
                      </span>
                    </div>
                    <p className="font-extrabold text-white">
                      Standard 3x4m • Lantai 1
                    </p>
                    <p className="text-emerald-400 font-extrabold">
                      Rp 850.000 / bln
                    </p>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-700/80 grid grid-cols-3 gap-2 text-[11px]">
                  <div>
                    <p className="text-slate-400">Okupansi Kamar</p>
                    <p className="font-extrabold text-white">85% (17/20)</p>
                  </div>
                  <div>
                    <p className="text-slate-400">Masuk Bulan Ini</p>
                    <p className="font-extrabold text-emerald-400">
                      Rp 16.850.000
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-400">Portal Anak Kos</p>
                    <p className="font-extrabold text-indigo-300">
                      Cek &amp; PDF ✓
                    </p>
                  </div>
                </div>
              </div>
            ) : isWash ? (
              <div className="rounded-2xl bg-[#0F2933] text-white p-4 sm:p-5 border border-sky-400/30 shadow-xl space-y-4">
                <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-400 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-amber-400 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-emerald-400 inline-block" />
                    <span className="text-xs font-extrabold text-sky-300 ml-2">
                      KELOKRA WASH — Layar Kasir &amp; Shift Laundry
                    </span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold">
                    ● Cloud Sync Aktif
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5 text-[11px] font-bold">
                  <span className="px-2.5 py-1 rounded-lg bg-sky-500 text-white">
                    Semua Layanan
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300">
                    Cuci Kiloan
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300">
                    Express 6 Jam
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300">
                    Bedcover &amp; Satuan
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300">
                    Setrika Saja
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div className="p-3 rounded-xl bg-slate-800/90 border border-sky-500/40 space-y-1">
                    <span className="text-[10px] font-bold text-sky-300">
                      Cuci Kiloan
                    </span>
                    <p className="font-extrabold text-white">
                      Cuci + Setrika Reguler (Kg)
                    </p>
                    <p className="text-emerald-400 font-extrabold">
                      Rp 7.000 / kg
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-800/90 border border-sky-500/40 space-y-1">
                    <span className="text-[10px] font-bold text-amber-300">
                      Express
                    </span>
                    <p className="font-extrabold text-white">
                      Cuci Express Selesai Hari Ini
                    </p>
                    <p className="text-emerald-400 font-extrabold">
                      Rp 12.000 / kg
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-800/90 border border-slate-700 space-y-1">
                    <span className="text-[10px] font-bold text-emerald-300">
                      Cuci Satuan
                    </span>
                    <p className="font-extrabold text-white">
                      Cuci Bedcover Jumbo (Pcs)
                    </p>
                    <p className="text-emerald-400 font-extrabold">
                      Rp 35.000 / pcs
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-800/90 border border-slate-700 space-y-1">
                    <span className="text-[10px] font-bold text-purple-300">
                      Setrika
                    </span>
                    <p className="font-extrabold text-white">
                      Jasa Setrika Uap Rapi (Kg)
                    </p>
                    <p className="text-emerald-400 font-extrabold">
                      Rp 5.000 / kg
                    </p>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-700/80 grid grid-cols-3 gap-2 text-[11px]">
                  <div>
                    <p className="text-slate-400">Modal Awal Laci</p>
                    <p className="font-extrabold text-white">Rp 300.000</p>
                  </div>
                  <div>
                    <p className="text-slate-400">Penjualan Masuk Laci</p>
                    <p className="font-extrabold text-emerald-400">
                      +Rp 845.000
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-400">Total Uang di Laci</p>
                    <p className="font-extrabold text-sky-300">Rp 1.145.000</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <AppPreviewMockup variant="pos" />
                <p className="text-[11px] text-center text-slate-500 dark:text-slate-400">
                  Preview Layar Kasir KELOKRA POS • Mendukung Barcode, Hold
                  Pesanan &amp; QRIS
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Cocok Untuk Usaha */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 space-y-5">
        <div className="text-center max-w-2xl mx-auto space-y-1.5">
          <span
            className={`text-xs font-extrabold uppercase tracking-wider ${
              isWeb
                ? "text-violet-600"
                : isStay
                ? "text-indigo-600"
                : isWash
                ? "text-sky-600"
                : "text-emerald-600"
            }`}
          >
            {isWeb
              ? "Jenis Website yang Bisa Dibuat"
              : isStay
              ? "Jenis Properti yang Cocok"
              : "Bidang Usaha yang Cocok"}
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F2933] dark:text-white">
            {isWeb
              ? "Cocok untuk Bisnis Kecil, Brand Profesional hingga Kebutuhan Custom"
              : isStay
              ? "Dibuat Khusus untuk Semua Skala Usaha Kos & Kontrakan"
              : isWash
              ? "Dibuat Khusus untuk Semua Skala Usaha Laundry"
              : "Satu Aplikasi Kasir Fleksibel untuk Berbagai Jenis Bisnis"}
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center text-xs font-extrabold">
          {(isWeb
            ? WEB_TARGETS
            : isStay
            ? STAY_TARGETS
            : isWash
            ? WASH_TARGETS
            : POS_TARGETS
          ).map((label, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-2xl border text-[#0F2933] dark:text-white ${
                isWeb
                  ? "bg-violet-50/70 dark:bg-slate-900 border-violet-500/20"
                  : isStay
                  ? "bg-indigo-50/70 dark:bg-slate-900 border-indigo-500/20"
                  : isWash
                  ? "bg-sky-50/70 dark:bg-slate-900 border-sky-500/20"
                  : "bg-emerald-50/70 dark:bg-slate-900 border-emerald-500/20"
              }`}
            >
              {label}
            </div>
          ))}
        </div>
      </section>

      {/* STAY Pain Points -> Solutions Promotional Banner */}
      {isStay && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12">
          <div className="rounded-3xl bg-gradient-to-br from-[#0F2933] via-[#133B49] to-indigo-950 text-white p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="max-w-2xl space-y-1.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-extrabold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Kenapa Pemilik Kos Beralih ke KELOKRA STAY?</span>
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold">
                Tinggalkan Buku Catatan Manual — Kelola Kos Lebih Modern &amp;
                Profesional
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {STAY_PAIN_POINTS.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2.5 text-xs sm:text-sm"
                >
                  <p className="text-rose-300/90 line-through decoration-rose-400/60">
                    ✕ {item.before}
                  </p>
                  <p className="text-emerald-300 font-bold flex items-start gap-2">
                    <Check className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
                    <span>{item.after}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Detailed Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-8">
        <div className="max-w-3xl space-y-2">
          <span
            className={`text-xs font-extrabold uppercase tracking-wider ${
              isWeb
                ? "text-violet-600"
                : isStay
                ? "text-indigo-600"
                : isWash
                ? "text-sky-600"
                : "text-emerald-600"
            }`}
          >
            {isWeb
              ? "Keunggulan Jasa Pembuatan Website KELOKRA WEB"
              : isStay
              ? "Detail Lengkap Fitur KELOKRA STAY"
              : isWash
              ? "Detail Lengkap Fitur KELOKRA WASH"
              : "Detail Lengkap Modul KELOKRA POS"}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2933] dark:text-white">
            {isWeb
              ? "Website Rapi, Responsif & Siap Dipakai untuk Promosi Bisnis"
              : isStay
              ? "9 Modul Lengkap dari Peta Kamar hingga Portal Pembayaran Anak Kos"
              : isWash
              ? "Semua Kemampuan Khusus untuk Operasional Laundry Harian"
              : "Semua Modul Kasir, Stok, Pembelian & Keuangan Siap Pakai"}
          </h2>
        </div>

        {isWeb ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {WEB_FEATURES.map((wf, idx) => {
                const IconComp = wf.icon;
                return (
                  <div
                    key={idx}
                    className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:border-violet-400 transition space-y-3"
                  >
                    <div className="w-11 h-11 rounded-xl bg-violet-500/10 text-violet-600 dark:text-violet-400 flex items-center justify-center">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <h3 className="text-base sm:text-lg font-extrabold text-[#0F2933] dark:text-white">
                      {wf.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {wf.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Workflow Steps for Website Creation */}
            <div className="rounded-3xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 space-y-6">
              <div className="space-y-1">
                <span className="text-xs font-extrabold uppercase tracking-wider text-violet-600">
                  Alur Pemesanan Website
                </span>
                <h3 className="text-xl font-extrabold text-[#0F2933] dark:text-white">
                  Semudah 4 Langkah dari Chat WA Hingga Website Online
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {WEB_WORKFLOW.map((item) => {
                  const StepIcon = item.icon;
                  return (
                    <div
                      key={item.step}
                      className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold px-2.5 py-1 rounded-lg bg-violet-600 text-white">
                          Langkah {item.step}
                        </span>
                        <StepIcon className="w-4 h-4 text-violet-600" />
                      </div>
                      <h4 className="text-sm font-extrabold text-[#0F2933] dark:text-white">
                        {item.title}
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        ) : isStay ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {STAY_FEATURES.map((sf, idx) => {
                const IconComp = sf.icon;
                return (
                  <div
                    key={idx}
                    className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:border-indigo-400 transition space-y-3"
                  >
                    <div className="w-11 h-11 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <h3 className="text-base sm:text-lg font-extrabold text-[#0F2933] dark:text-white">
                      {sf.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {sf.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Workflow Steps for Kos */}
            <div className="rounded-3xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 space-y-6">
              <div className="space-y-1">
                <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-600">
                  Alur Kerja Manajemen Kos Pintar
                </span>
                <h3 className="text-xl font-extrabold text-[#0F2933] dark:text-white">
                  Semudah 4 Langkah dari Kamar Masuk Hingga Laporan Laba Bersih
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {STAY_WORKFLOW.map((item) => {
                  const StepIcon = item.icon;
                  return (
                    <div
                      key={item.step}
                      className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold px-2.5 py-1 rounded-lg bg-indigo-600 text-white">
                          Langkah {item.step}
                        </span>
                        <StepIcon className="w-4 h-4 text-indigo-600" />
                      </div>
                      <h4 className="text-sm font-extrabold text-[#0F2933] dark:text-white">
                        {item.title}
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        ) : isWash ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {WASH_FEATURES.map((wf, idx) => {
                const IconComp = wf.icon;
                return (
                  <div
                    key={idx}
                    className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:border-sky-400 transition space-y-3"
                  >
                    <div className="w-11 h-11 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <h3 className="text-base sm:text-lg font-extrabold text-[#0F2933] dark:text-white">
                      {wf.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {wf.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Workflow Steps for Laundry */}
            <div className="rounded-3xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 space-y-6">
              <div className="space-y-1">
                <span className="text-xs font-extrabold uppercase tracking-wider text-sky-600">
                  Alur Kerja Kasir Laundry
                </span>
                <h3 className="text-xl font-extrabold text-[#0F2933] dark:text-white">
                  Semudah 4 Langkah dari Cucian Masuk Hingga Tutup Laci
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {WASH_WORKFLOW.map((item) => {
                  const StepIcon = item.icon;
                  return (
                    <div
                      key={item.step}
                      className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold px-2.5 py-1 rounded-lg bg-sky-600 text-white">
                          Langkah {item.step}
                        </span>
                        <StepIcon className="w-4 h-4 text-sky-600" />
                      </div>
                      <h4 className="text-sm font-extrabold text-[#0F2933] dark:text-white">
                        {item.title}
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {activePosFeatures.map((feat) => (
              <div
                key={feat.id}
                className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:border-emerald-400 transition space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                    <DynamicIcon name={feat.icon} className="w-5 h-5" />
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-[11px] font-bold text-slate-600 dark:text-slate-300">
                    {feat.category}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-extrabold text-[#0F2933] dark:text-white">
                  {feat.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Complete Pricing & 25-Day Free Trial Section */}
      <section
        id="harga-paket"
        className="bg-slate-50/70 dark:bg-slate-900/40 border-t border-slate-200/80 dark:border-slate-800 py-14 sm:py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-xs font-extrabold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {isWeb
                  ? "Mulai Rp 500.000 • Konsultasi Harga via WhatsApp"
                  : "Harga Transparan & Promo Free 25 Hari"}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2933] dark:text-white">
              {isWeb ? "Opsi Layanan & Estimasi Harga KELOKRA WEB" : `Harga Paket ${productName}`}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              {isWeb
                ? "Pembuatan website dimulai dari Rp 500.000 saja. Harga akhir menyesuaikan halaman, desain, dan fitur yang Anda butuhkan — konsultasi gratis langsung lewat chat WhatsApp."
                : isStay
                ? "Semua fitur kos aktif 100% tanpa dikunci! Mulai Rp 60.000/bulan (1 Pemilik Kos + 1 Penjaga Kos, sudah termasuk Portal Anak Kos & Cetak PDF), tambah penjaga hanya +1/4 harga."
                : "Semua fitur aktif 100% tanpa dikunci! Mulai Rp 50.000/bulan (1 Owner + 1 Kasir), tambah kasir ke-2 atau ke-3 hanya +1/4 harga (+25%)."}
            </p>
          </div>

          <PricingPackagesSection
            packages={visiblePackages}
            whatsapp={cms.whatsapp}
            initialSystem={product}
            sourcePrefix={`produk_${product.toLowerCase()}`}
            showComparisonTable={true}
          />
        </div>
      </section>
    </PublicShell>
  );
}
