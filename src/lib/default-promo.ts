import type { PromoCmsContent } from "@/types/promo";

export const DEFAULT_PROMO_CMS: PromoCmsContent = {
  site: {
    siteName: "KELOKRA",
    tagline: "Kelola Bisnis Lebih Mudah",
    logoUrl: "/kelokra-logo.png",
    faviconUrl: "/icon-192.png",
    primaryColor: "#10B981",
    fontFamily: "Plus Jakarta Sans",
    darkModeAllowToggle: true,
    maintenanceMode: false,
    maintenanceMessage:
      "Website promosi KELOKRA sedang dalam pembaruan singkat. Untuk pemesanan atau konsultasi, silakan hubungi WhatsApp kami di bawah ini.",
    newsletterEnabled: true,
    contactEmail: "kelokra@gmail.com",
    contactAddress: "Indonesia • Layanan Cloud Online Seluruh Wilayah",
    socialInstagram: "https://instagram.com/kelokra.web.id",
    socialTiktok: "",
    socialYoutube: "",
    footerNote:
      "KELOKRA — Kelola Bisnis Lebih Mudah. Ekosistem Cloud POS, Laundry (WASH), Manajemen Kos (STAY), dan Jasa Pembuatan Website (WEB).",
  },
  home: {
    heroBadge: "🎁 Promo: FREE 25 Hari POS, WASH & STAY • Jasa Website Mulai 500k",
    heroTitle: "Kelola Penjualan, Laundry, Kos & Kontrakan, hingga Pembuatan Website Bisnis dalam Ekosistem KELOKRA",
    heroSubtitle:
      "Platform bisnis cloud modern untuk Toko & Kafe (KELOKRA POS), Laundry (KELOKRA WASH), Manajemen Kos (KELOKRA STAY), serta Jasa Pembuatan Website (KELOKRA WEB) mulai Rp 500.000 — konsultasi harga langsung via WhatsApp.",
    heroSecondaryCta: "Lihat Produk",
    benefitsTitle: "Mengapa Bisnis Memilih KELOKRA?",
    benefitsSubtitle:
      "Dirancang sederhana untuk operasional harian kasir di toko, sekaligus lengkap untuk kontrol pemilik usaha dari mana saja.",
    benefits: [
      {
        id: "ben-1",
        title: "Sinkronisasi Cloud & Mode Offline",
        description:
          "Data transaksi dan stok tersinkron ke database Cloud antar perangkat, tetap bisa mencatat transaksi Tunai saat internet terputus.",
        icon: "Cloud",
      },
      {
        id: "ben-2",
        title: "Kontrol Owner & Kasir Terpisah",
        description:
          "Hak akses kasir dibatasi hanya pada operasional jualan harian, sementara laporan laba rugi dan HPP hanya dapat dibuka Owner.",
        icon: "ShieldCheck",
      },
      {
        id: "ben-3",
        title: "Cetak Struk Thermal & WhatsApp",
        description:
          "Mendukung cetak struk printer thermal 58mm/80mm serta kirim ringkasan struk digital langsung ke WhatsApp pelanggan.",
        icon: "Printer",
      },
      {
        id: "ben-4",
        title: "Pembayaran Fleksibel Toko",
        description:
          "Mendukung pembayaran Tunai hitung kembalian otomatis, upload gambar QRIS toko, serta rekening M-Banking dan E-Wallet.",
        icon: "QrCode",
      },
    ],
    showStats: false,
    stats: [
      { id: "st-1", label: "Mode Operasional", value: "Online & Offline" },
      { id: "st-2", label: "Perangkat", value: "Laptop, Tablet, HP" },
      { id: "st-3", label: "Ukuran Thermal", value: "58mm & 80mm" },
    ],
    closingTitle: "Siap Membuat Pencatatan Toko Anda Lebih Teratur?",
    closingSubtitle:
      "Konsultasikan kebutuhan usaha Anda bersama tim KELOKRA via WhatsApp dan dapatkan panduan aktivasi akun toko.",
  },
  about: {
    headline: "Tentang KELOKRA",
    profile:
      "KELOKRA adalah platform Point of Sale (POS) dan manajemen bisnis berbasis web yang dibangun untuk membantu pelaku UMKM, kedai kopi, toko ritel, kuliner, hingga usaha berkembang mengelola penjualan, stok barang, dan arus kas secara praktis tanpa instalasi rumit.",
    vision:
      "Menjadikan teknologi pencatatan kasir dan keuangan bisnis yang rapi dapat diakses dengan mudah oleh setiap pemilik usaha dari komputer maupun smartphone.",
    missions: [
      "Menghadirkan antarmuka kasir yang cepat dipelajari dalam hitungan menit oleh staf baru.",
      "Menjaga isolasi dan keamanan data setiap toko pada sistem cloud modern.",
      "Menyediakan perhitungan HPP, omzet bersih, dan laba operasional yang transparan bagi pemilik usaha.",
      "Memberikan fleksibilitas transaksi Tunai di kondisi offline agar antrean kasir tidak terhenti.",
    ],
    problemsSolved: [
      "Nota penjualan masih dicatat manual di kertas sehingga rawan hilang dan sulit direkap.",
      "Stok barang di rak sering selisih karena mutasi barang masuk dan keluar tidak tercatat.",
      "Pemilik toko kesulitan mengetahui laba bersih setelah dipotong HPP, diskon, retur, dan biaya operasional.",
      "Data toko terikat di satu komputer saja sehingga Owner tidak bisa memantau dari HP.",
    ],
    advantages: [
      "Akses langsung dari browser web (pos.kelokra.web.id) atau install sebagai aplikasi PWA.",
      "Pilihan paket Owner + Kasir (akun kasir terpisah) maupun Owner Include Kasir (serba sendiri).",
      "Keamanan akun Owner dilengkapi verifikasi OTP Gmail untuk pergantian kata sandi.",
      "Backup & Restore data toko kapan saja dalam format JSON serta Export laporan CSV aman untuk Excel.",
    ],
    teamNote:
      "Dikembangkan oleh tim pengembang KELOKRA dengan fokus pada keandalan operasional toko sehari-hari dan dukungan langsung via WhatsApp.",
  },
  features: [
    {
      id: "feat-kelokra-web",
      title: "KELOKRA WEB (Jasa Pembuatan Website)",
      description:
        "Jasa pembuatan website profesional untuk UMKM, company profile, landing page, katalog, hingga web custom. Mulai Rp 500.000 saja — konsultasi kebutuhan & harga via WhatsApp.",
      category: "KELOKRA WEB",
      icon: "Globe",
      active: true,
      order: 0,
    },
    {
      id: "feat-kelokra-stay",
      title: "KELOKRA STAY (Khusus Usaha Kos & Kontrakan)",
      description:
        "Solusi manajemen kos & kontrakan modern: peta kamar visual, check-in & E-Kontrak PDF, saklar listrik/air/WiFi fleksibel, status bayar per kamar/nama, Portal Anak Kos cetak PDF, & laporan laba bersih.",
      category: "KELOKRA STAY",
      icon: "Building2",
      active: true,
      order: 0,
    },
    {
      id: "feat-kelokra-wash",
      title: "KELOKRA WASH (Khusus Usaha Laundry)",
      description:
        "Solusi kasir khusus Laundry Kiloan, Satuan, Express & Setrika. Catat nota cucian, kirim nota ke WA pelanggan, rekap uang laci Kasir Pagi vs Sore, serta pantau stok deterjen & parfum.",
      category: "KELOKRA WASH",
      icon: "Sparkles",
      active: true,
      order: 0,
    },
    {
      id: "feat-dashboard",
      title: "Dashboard Bisnis Real-Time",
      description:
        "Ringkasan penjualan hari ini, jumlah transaksi, produk terjual, estimasi laba bersih, grafik penjualan per jam, produk terlaris, serta peringatan stok menipis.",
      category: "Analitik",
      icon: "LayoutDashboard",
      active: true,
      order: 1,
    },
    {
      id: "feat-pos",
      title: "Transaksi Kasir (POS) Cepat",
      description:
        "Cari produk/SKU, scan barcode, atur jumlah & diskon, tahan pesanan (Hold Transaksi), dan proses bayar Tunai, QRIS toko, atau M-Banking / E-Wallet.",
      category: "Kasir",
      icon: "ShoppingCart",
      active: true,
      order: 2,
    },
    {
      id: "feat-products",
      title: "Manajemen & Kategori Produk Fleksibel",
      description:
        "Kelola nama produk/jasa, SKU, barcode, harga beli/modal, harga jual, batas peringatan stok habis, serta kategori manual dinamis untuk Kafe, Ritel, Barbershop, Bengkel, dan Minimarket.",
      category: "Produk",
      icon: "Package",
      active: true,
      order: 3,
    },
    {
      id: "feat-inventory",
      title: "Stok Barang & Stok Opname",
      description:
        "Pantau kartu riwayat mutasi stok (IN, OUT, OPNAME, RETURN_IN, RETURN_OUT) dan lakukan Stok Opname untuk menyamakan stok sistem dengan stok fisik rak.",
      category: "Inventaris",
      icon: "Boxes",
      active: true,
      order: 4,
    },
    {
      id: "feat-purchases",
      title: "Pembelian Supplier & Retur",
      description:
        "Buat Purchase Order (PO) ke supplier, terima barang langsung menambah stok, simpan data pemasok, serta catat Retur Pelanggan & Retur Supplier.",
      category: "Inventaris",
      icon: "Truck",
      active: true,
      order: 5,
    },
    {
      id: "feat-reports",
      title: "Laporan Penjualan & Export CSV",
      description:
        "Rekap riwayat transaksi, performa produk beserta margin per unit, data pelanggan aktif, serta unduh laporan CSV aman untuk dibuka di Excel.",
      category: "Laporan",
      icon: "BarChart3",
      active: true,
      order: 6,
    },
    {
      id: "feat-finance",
      title: "Laporan Keuangan & Shift Kasir",
      description:
        "Catat buka/tutup shift kasir (modal awal laci hingga setor tutup kas), catat pengeluaran operasional, dan lihat perhitungan Omzet Bersih, Laba Kotor, hingga Laba Operasional.",
      category: "Keuangan",
      icon: "Wallet",
      active: true,
      order: 7,
    },
    {
      id: "feat-users",
      title: "Manajemen Pengguna & RBAC",
      description:
        "Pemisahan hak akses Owner dan Kasir, pilihan paket Owner + Kasir atau Owner Include Kasir, pantau masa aktif akun, serta ubah sandi Owner dengan OTP Gmail.",
      category: "Keamanan",
      icon: "UserCog",
      active: true,
      order: 8,
    },
    {
      id: "feat-receipt",
      title: "Cetak Struk Thermal & WhatsApp",
      description:
        "Mendukung ukuran kertas printer thermal 58mm dan 80mm, kustomisasi catatan kaki struk, serta pengiriman ringkasan struk langsung ke WhatsApp pelanggan.",
      category: "Kasir",
      icon: "Printer",
      active: true,
      order: 9,
    },
    {
      id: "feat-offline",
      title: "Mode Offline PWA & Cloud Sync",
      description:
        "Dapat di-install di HP/Desktop tanpa Play Store, tetap memproses transaksi Tunai saat internet putus, lalu sinkronisasi ke Cloud saat terhubung kembali.",
      category: "Teknologi",
      icon: "Cloud",
      active: true,
      order: 10,
    },
  ],
  gallery: [
    {
      id: "gal-dashboard",
      title: "Dashboard Monitoring Owner",
      category: "Dashboard",
      mediaType: "mockup",
      mockupKey: "dashboard",
      url: "",
      caption:
        "Tampilan ringkasan omzet harian, grafik jam sibuk, produk terlaris, dan pengingat stok menipis.",
      visible: true,
      order: 1,
    },
    {
      id: "gal-pos",
      title: "Layar Kasir POS Responsif",
      category: "Kasir POS",
      mediaType: "mockup",
      mockupKey: "pos",
      url: "",
      caption:
        "Pencarian produk cepat, barcode scanner, fitur Hold Transaksi, dan pilihan bayar Tunai/QRIS/Transfer.",
      visible: true,
      order: 2,
    },
    {
      id: "gal-products",
      title: "Katalog Produk & Kartu Stok",
      category: "Produk & Stok",
      mediaType: "mockup",
      mockupKey: "products",
      url: "",
      caption:
        "Kelola harga modal (HPP), harga jual, stok minimum, serta mutasi stok opname secara rapi.",
      visible: true,
      order: 3,
    },
    {
      id: "gal-reports",
      title: "Laporan Laba Rugi & Export CSV",
      category: "Laporan",
      mediaType: "mockup",
      mockupKey: "reports",
      url: "",
      caption:
        "Perhitungan otomatis Penjualan Kotor dikurangi diskon, retur, HPP, dan pengeluaran operasional.",
      visible: true,
      order: 4,
    },
    {
      id: "gal-settings",
      title: "Pengaturan QRIS, Struk & Akun",
      category: "Pengaturan",
      mediaType: "mockup",
      mockupKey: "settings",
      url: "",
      caption:
        "Upload QRIS toko, daftar rekening M-Banking/E-Wallet, pilih kertas 58/80mm, dan backup JSON.",
      visible: true,
      order: 5,
    },
  ],
  packages: [
    {
      id: "pkg-1-bulan",
      name: "Paket 1 Bulan",
      subtitle:
        "Semua fitur aktif 100% tanpa dikunci (1 Akun Owner + 1 Akun Kasir Utama) + FREE 25 Hari Uji Coba. Tambah kasir hanya +1/4 harga (+Rp 12.500/kasir).",
      priceText: "Rp 50.000",
      billingPeriod: "Per 1 Bulan (~Rp 1.600/hari)",
      askPriceOnly: false,
      highlighted: false,
      badgeText: "🎁 Free 25 Hari Uji Coba • Full Fitur",
      features: [
        "🎁 GRATIS 25 Hari Uji Coba Full Fitur untuk Pendaftar Baru",
        "Full Fitur 100% (Kafe, Ritel, Barbershop, Bengkel, Minimarket / Laundry)",
        "Sudah termasuk 1 Akun Owner + 1 Akun Kasir Utama",
        "Tambah Kasir ke-2, ke-3 dst. cuma +1/4 harga (+Rp 12.500/bln)",
        "Rekap Penjualan per Kasir (Kasir 1 vs Kasir 2) & Manajemen Shift Laci",
        "Kontrol Diskon & Promo Khusus Owner + Status Diskon Dashboard",
        "Stok Barang, Batas Peringatan Habis, Stok Opname & Laba Rugi",
        "Cetak Struk Thermal 58/80mm, QRIS Toko & Mode Offline PWA",
      ],
      visible: true,
      order: 1,
    },
    {
      id: "pkg-6-bulan",
      name: "Paket 6 Bulan",
      subtitle:
        "Bayar 5 bulan, aktif 6 bulan penuh + FREE 25 Hari Uji Coba! Sudah termasuk 1 Owner + 1 Kasir Utama (+Rp 62.500/kasir tambahan).",
      priceText: "Rp 250.000",
      billingPeriod: "Per 6 Bulan (Gratis 1 Bulan / Hemat Rp 50.000)",
      askPriceOnly: false,
      highlighted: false,
      badgeText: "Hemat 1 Bulan + Free 25 Hari",
      features: [
        "🎁 GRATIS 25 Hari Uji Coba Full Fitur untuk Pendaftar Baru",
        "Hemat Rp 50.000 (Bayar 5 Bulan, Aktif 6 Bulan Penuh)",
        "Sudah termasuk 1 Akun Owner + 1 Akun Kasir Utama (Full Fitur)",
        "Tambah Kasir ke-2, ke-3 dst. cuma +1/4 harga (+Rp 62.500/6 bln)",
        "Rekap Penjualan per Kasir (Kasir 1 vs Kasir 2) & Shift Uang Laci",
        "Kontrol Diskon Owner, Laporan Laba Rugi & Export Excel/CSV/PDF",
        "Gratis Pendampingan Setup Awal Toko & Metode Pembayaran",
        "Sinkronisasi Cloud Real-Time & Mode Offline PWA",
      ],
      visible: true,
      order: 2,
    },
    {
      id: "pkg-1-tahun",
      name: "Paket 1 Tahun (12 Bulan)",
      subtitle:
        "Bayar 10 bulan, aktif 12 bulan penuh + FREE 25 Hari Uji Coba! Sudah termasuk 1 Owner + 1 Kasir Utama (+Rp 125.000/kasir tambahan).",
      priceText: "Rp 500.000",
      billingPeriod: "Per 1 Tahun (Gratis 2 Bulan / Hemat Rp 100.000)",
      askPriceOnly: false,
      highlighted: true,
      badgeText: "Paling Hemat • Free 25 Hari",
      features: [
        "🎁 GRATIS 25 Hari Uji Coba Full Fitur untuk Pendaftar Baru",
        "Hemat Rp 100.000 (Bayar 10 Bulan, Aktif 12 Bulan Penuh)",
        "Sudah termasuk 1 Akun Owner + 1 Akun Kasir Utama (Full Fitur)",
        "Tambah Kasir ke-2, ke-3 dst. cuma +1/4 harga (+Rp 125.000/thn)",
        "Gratis Bantuan Input Produk/Menu Pertama Sampai Siap Jualan",
        "Rekap Penjualan per Kasir (Kasir 1 vs Kasir 2) & Shift Uang Laci",
        "Keamanan Akun Owner dengan OTP Gmail & Backup Cloud",
        "Prioritas Dukungan Teknis & Konsultasi via WhatsApp",
      ],
      visible: true,
      order: 3,
    },
  ],
  testimonials: [
    {
      id: "test-1",
      customerName: "Rama Pratama (Contoh Testimoni)",
      businessName: "Kedai Kopi Nusantara",
      rating: 5,
      comment:
        "Silakan ubah atau tambahkan testimoni asli pelanggan Anda melalui Dashboard Super Admin pada menu Testimoni.",
      visible: false,
      order: 1,
    },
  ],
  articles: [
    {
      id: "art-1",
      slug: "cara-memisahkan-hak-akses-owner-dan-kasir-agar-toko-aman",
      title: "Cara Memisahkan Hak Akses Owner dan Kasir Agar Keuangan Toko Aman",
      category: "Manajemen Toko",
      thumbnailUrl: "",
      excerpt:
        "Mengapa staf kasir tidak seharusnya melihat harga modal (HPP) dan total laba bersih toko, serta bagaimana KELOKRA mengaturnya secara otomatis.",
      content:
        "Salah satu kendala yang sering dialami pemilik toko saat mulai memiliki karyawan kasir adalah keterbukaan data yang berlebihan. Di aplikasi yang tidak memiliki pemisahan hak akses, kasir dapat melihat harga beli modal (HPP), margin keuntungan, hingga laporan keuangan bulanan.\n\nMelalui paket Owner + Kasir di KELOKRA, staf kasir hanya memiliki akses ke layar penjualan (POS), katalog produk, mutasi inventaris, data pelanggan, serta catatan buka/tutup shift kasir.\n\nSementara itu, pemilik usaha (Owner) memegang kendali penuh atas menu Pembelian Supplier, Laporan Laba Rugi, Pengaturan Metode Pembayaran QRIS/Transfer, hingga keamanan kata sandi via OTP Gmail. Dengan pemisahan ini, kasir bekerja cepat dan data strategis bisnis Anda tetap terlindungi.",
      status: "PUBLISHED",
      author: "Tim KELOKRA",
      publishedAt: "2026-11-23",
      updatedAt: "2026-11-23",
    },
    {
      id: "art-2",
      slug: "panduan-stok-opname-rutin-mencegah-selisih-barang",
      title: "Panduan Stok Opname Rutin untuk Mencegah Selisih Barang di Rak",
      category: "Inventaris",
      thumbnailUrl: "",
      excerpt:
        "Langkah praktis mencocokkan stok fisik rak dengan catatan sistem menggunakan fitur Inventaris & Stok Opname KELOKRA.",
      content:
        "Selisih stok sering terjadi karena barang rusak, kesalahan hitung saat barang datang, atau lupa mencatat barang keluar di luar penjualan normal.\n\nDengan melakukan Stok Opname secara berkala minimal seminggu sekali untuk produk terlaris, pemilik usaha dapat langsung mendeteksi selisih lebih awal.\n\nDi KELOKRA, Anda cukup membuka menu Inventaris, memilih tombol Stok Opname, memilih produk, lalu mengisikan jumlah fisik aktual beserta alasannya. Sistem akan otomatis menyesuaikan saldo stok dan merekam jejak mutasinya lengkap dengan nama petugas.",
      status: "PUBLISHED",
      author: "Tim KELOKRA",
      publishedAt: "2026-11-23",
      updatedAt: "2026-11-23",
    },
    {
      id: "art-3",
      slug: "tips-transaksi-tetap-lancar-saat-wifi-toko-gangguan",
      title: "Tips Transaksi Tetap Lancar Saat Internet Toko Sedang Gangguan",
      category: "Tips Kasir",
      thumbnailUrl: "",
      excerpt:
        "Manfaatkan Mode Offline PWA di KELOKRA agar pelayanan kasir tetap berjalan untuk pembayaran Tunai saat koneksi terputus.",
      content:
        "Gangguan sinyal WiFi atau kuota habis di jam ramai pelanggan sering membuat antrean kasir macet. Karena KELOKRA mendukung Progressive Web App (PWA) dan Mode Offline, kasir tetap dapat menyelesaikan transaksi Tunai walaupun koneksi internet terputus sementara.\n\nSetelah koneksi internet kembali menyala, cukup klik tombol Sync pada panel kiri bawah untuk menyinkronkan antrean transaksi lokal ke server Cloud.",
      status: "PUBLISHED",
      author: "Tim KELOKRA",
      publishedAt: "2026-11-23",
      updatedAt: "2026-11-23",
    },
  ],
  faqs: [
    {
      id: "faq-1",
      question: "Apa itu KELOKRA dan perangkat apa saja yang didukung?",
      answer:
        "KELOKRA adalah sistem kasir (POS) dan manajemen bisnis berbasis web cloud. Anda dapat membukanya dari Laptop/PC (Windows/Mac), Tablet, maupun Smartphone Android/iOS melalui browser modern (Chrome/Edge/Safari) dan mendukung printer thermal 58mm serta 80mm.",
      category: "Umum",
      visible: true,
      order: 1,
    },
    {
      id: "faq-2",
      question: "Apakah data penjualan antar toko saling tercampur?",
      answer:
        "Tidak. Setiap toko memiliki ruang data (tenant) terisolasi masing-masing sehingga data produk, pelanggan, stok, dan laporan keuangan hanya dapat diakses oleh akun toko tersebut.",
      category: "Keamanan",
      visible: true,
      order: 2,
    },
    {
      id: "faq-3",
      question: "Apakah kasir tetap bisa berjualan kalau internet tiba-tiba mati?",
      answer:
        "Bisa untuk pembayaran Tunai. Transaksi Tunai disimpan aman di antrean lokal browser dan dapat disinkronkan ke Cloud dengan menekan tombol Sync saat internet kembali aktif.",
      category: "Penggunaan",
      visible: true,
      order: 3,
    },
    {
      id: "faq-4",
      question: "Bagaimana cara memesan atau mencoba KELOKRA?",
      answer:
        "Anda cukup klik tombol Order Sekarang atau Pilih Paket di website ini untuk langsung terhubung ke WhatsApp resmi kami (085764067575). Anda juga dapat menghubungi kami melalui Instagram @kelokra.web.id atau email kelokra@gmail.com.",
      category: "Pemesanan",
      visible: true,
      order: 4,
    },
    {
      id: "faq-5",
      question: "Apa perbedaan paket Owner + Kasir dan Owner Include Kasir?",
      answer:
        "Pada paket Owner + Kasir, Owner dan staf Kasir memiliki login masing-masing dengan pemisahan hak akses ketat. Pada paket Owner Include Kasir, satu akun Owner sekaligus mengakses layar kasir POS untuk usaha yang dioperasikan mandiri.",
      category: "Paket",
      visible: true,
      order: 5,
    },
    {
      id: "faq-6",
      question: "Apa beda KELOKRA POS, KELOKRA WASH, KELOKRA STAY, dan KELOKRA WEB?",
      answer:
        "KELOKRA POS adalah aplikasi kasir serbaguna untuk kafe, toko ritel, barbershop, bengkel, dan minimarket. KELOKRA WASH dirancang khusus untuk usaha laundry kiloan & satuan dengan tracking cucian dan nota WhatsApp otomatis. KELOKRA STAY adalah sistem manajemen kos & kontrakan dengan peta kamar, E-Kontrak PDF, saklar listrik/air/WiFi, serta Portal Anak Kos. Sedangkan KELOKRA WEB adalah layanan jasa pembuatan website profesional mulai Rp 500.000 (landing page, company profile, katalog, hingga web custom).",
      category: "Produk",
      visible: true,
      order: 6,
    },
    {
      id: "faq-7",
      question: "Berapa harga langganan KELOKRA dan apakah ada uji coba gratis?",
      answer:
        "Semua aplikasi cloud KELOKRA mendapatkan GRATIS 25 Hari Uji Coba Full Fitur untuk pendaftar baru. Setelah masa uji coba, KELOKRA POS dan KELOKRA WASH mulai Rp 50.000/bulan (Rp 250.000/6 bulan, Rp 500.000/tahun), sedangkan KELOKRA STAY mulai Rp 60.000/bulan (Rp 260.000/6 bulan, Rp 510.000/tahun). Tambah akun staf hanya +1/4 harga dasar. Untuk jasa pembuatan website (KELOKRA WEB), harga mulai Rp 500.000 — silakan konsultasi harga sesuai kebutuhan via WhatsApp.",
      category: "Harga",
      visible: true,
      order: 7,
    },
    {
      id: "faq-8",
      question: "Bagaimana sistem harga dan pemesanan jasa pembuatan website (KELOKRA WEB)?",
      answer:
        "Jasa pembuatan website di KELOKRA WEB dimulai dari Rp 500.000 saja (sistem proyek, bukan langganan bulanan aplikasi kasir). Total biaya akhir menyesuaikan jenis website, jumlah halaman, dan fitur yang dibutuhkan. Silakan chat WhatsApp kami di 085764067575 untuk konsultasi gratis dan estimasi harga.",
      category: "Website",
      visible: true,
      order: 8,
    },
  ],
  whatsapp: {
    enabled: true,
    phoneDisplay: "085764067575",
    phoneDigits: "6285764067575",
    generalMessage:
      "Halo KELOKRA 👋\nSaya tertarik untuk menggunakan sistem kasir KELOKRA.\nSaya ingin mengetahui:\n1. Informasi paket dan harga.\n2. Fitur yang tersedia.\n3. Cara pemesanan dan penggunaan.\n\nMohon informasi lebih lanjut. Terima kasih.",
    packageMessageTemplate:
      "Halo KELOKRA 👋\nSaya tertarik memilih *{paket}* pada sistem kasir KELOKRA.\nMohon informasi rincian biaya, durasi langganan, dan cara aktivasi akunnya. Terima kasih.",
    buttonLabels: {
      navbar: "Order Sekarang",
      hero: "Pesan KELOKRA",
      feature: "Konsultasi Sekarang",
      package: "Pilih Paket",
      askPrice: "Tanyakan Harga",
    },
    positions: {
      navbar: true,
      hero: true,
      footer: true,
      floating: true,
    },
  },
  seo: {
    metaTitle: "KELOKRA — POS, Laundry (WASH), Manajemen Kos (STAY) & Jasa Website (WEB)",
    metaDescription:
      "Website resmi KELOKRA. Ekosistem aplikasi cloud untuk Toko & Kafe (POS), Laundry (WASH), Manajemen Kos (STAY) gratis uji coba 25 hari, serta Jasa Pembuatan Website (WEB) mulai Rp 500.000.",
    keywords:
      "KELOKRA, KELOKRA POS, KELOKRA WASH, KELOKRA STAY, KELOKRA WEB, jasa pembuatan website, jasa buat website murah, website UMKM 500k, aplikasi kasir, aplikasi laundry, aplikasi manajemen kos, POS cloud Indonesia",
    ogImageUrl: "/og-image.png",
  },
};
