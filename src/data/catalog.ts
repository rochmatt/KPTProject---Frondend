import type { FaqItem, PaymentChannelId, ProductCategory, ProductSubCategory, VirtualProduct } from '../types/store';

export const PROMO_CODES: Record<string, { code: string; discountPercent: number; label: string }> = {
  LAUNCH50: {
    code: 'LAUNCH50',
    discountPercent: 50,
    label: 'Diskon peluncuran 50% untuk paket lisensi KPT Uploader',
  },
};

export const CATEGORY_STRUCTURE: Record<Exclude<ProductCategory, 'Semua'>, ProductSubCategory[]> = {
  OTP: ['OTP Email', 'OTP Nomor'],
  Akun: ['Akun AI', 'Akun FB', 'Akun TikTok'],
  Software: ['KPT Uploader'],
};

export function formatIDR(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export const PRODUCTS: VirtualProduct[] = [
  {
    id: 'otp-email',
    slug: 'otp-email',
    name: 'OTP Email Instan',
    category: 'OTP',
    subCategory: 'OTP Email',
    deliveryType: 'Verifikasi Otomatis',
    platform: 'Berbagai Layanan Web & App',
    summary: 'Layanan penerimaan kode verifikasi OTP berbasis email privat yang cepat untuk registrasi dan validasi akun baru.',
    description:
      'Terima kode verifikasi OTP berbasis email secara langsung tanpa menunggu lama. Cocok untuk kebutuhan pendaftaran layanan SaaS, media sosial, maupun pengujian aplikasi yang membutuhkan alamat email terverifikasi.',
    visualPreset: 'otp-email',
    highlightNote: 'Cepat & Privat',
    variants: [
      {
        id: 'otp-email-1',
        label: '1x Verifikasi Email',
        capacityNote: '1 alamat email aktif untuk 1x OTP',
        normalPrice: 5000,
        features: [
          'Inbox sementara privat khusus satu pesanan',
          'Kode OTP terbaca otomatis dalam hitungan detik',
          'Mendukung berbagai domain email terpercaya',
        ],
      },
      {
        id: 'otp-email-10',
        label: 'Paket 10x OTP Email',
        capacityNote: 'Kuota 10 kali verifikasi email',
        normalPrice: 42000,
        features: [
          'Hemat 16% dibanding pemesanan satuan',
          'Dapat digunakan bertahap kapan saja tanpa batas hari',
          'Garansi ganti email baru jika kode gagal masuk',
        ],
      },
      {
        id: 'otp-email-50',
        label: 'Paket 50x OTP Email',
        capacityNote: 'Untuk tim operasional & otomasi',
        normalPrice: 175000,
        features: [
          'Kuota 50 verifikasi email prioritas tinggi',
          'Cocok untuk agensi, QA testing, dan manajemen akun',
          'Dukungan bantuan langsung via WhatsApp',
        ],
      },
    ],
    specs: [
      { label: 'Kategori', value: 'OTP · OTP Email' },
      { label: 'Kecepatan Masuk', value: 'Rata-rata 5–20 detik' },
      { label: 'Kebijakan Gagal', value: 'Saldo/kuota tidak terpotong jika OTP gagal diterima' },
      { label: 'Pembayaran', value: 'QRIS, E-Wallet, Virtual Account' },
    ],
  },
  {
    id: 'otp-nomor',
    slug: 'otp-nomor',
    name: 'OTP Nomor Virtual',
    category: 'OTP',
    subCategory: 'OTP Nomor',
    deliveryType: 'SMS Instan',
    platform: 'Nomor Indonesia (+62) & Global',
    summary: 'Nomor virtual khusus untuk menerima kode OTP SMS verifikasi akun baru berbagai platform tanpa perlu kartu SIM fisik.',
    description:
      'Solusi verifikasi nomor telepon cepat untuk pembuatan maupun pemulihan akun platform digital. Tersedia pilihan nomor Indonesia (+62) dan negara lain dengan sistem pemantauan SMS masuk secara langsung.',
    visualPreset: 'otp-nomor',
    highlightNote: 'Nomor Fresh',
    variants: [
      {
        id: 'otp-nomor-id',
        label: 'OTP Nomor Indonesia (+62)',
        capacityNote: '1x penerimaan SMS OTP lokal',
        normalPrice: 8500,
        features: [
          'Nomor seluler Indonesia (+62) bersih dan belum terpakai',
          'Kompatibel untuk verifikasi media sosial & platform global',
          'Otomatis batal jika SMS tidak diterima dalam 15 menit',
        ],
      },
      {
        id: 'otp-nomor-global',
        label: 'OTP Nomor Global (Multi-Negara)',
        capacityNote: 'Pilihan US, UK, SG, atau MY',
        normalPrice: 15000,
        features: [
          'Nomor khusus negara pilihan sesuai kebutuhan platform',
          'Tingkat keberhasilan penerimaan SMS tinggi',
          'Garansi penggantian nomor bila kode tidak masuk',
        ],
      },
      {
        id: 'otp-nomor-rent',
        label: 'Sewa Nomor Privat 30 Hari',
        capacityNote: 'Terima OTP berulang di nomor yang sama',
        normalPrice: 145000,
        features: [
          'Nomor eksklusif khusus milik Anda selama 30 hari penuh',
          'Dapat menerima SMS OTP berkali-kali untuk login ulang',
          'Opsi perpanjangan masa sewa sebelum kedaluwarsa',
        ],
      },
    ],
    specs: [
      { label: 'Kategori', value: 'OTP · OTP Nomor' },
      { label: 'Cakupan Operator', value: 'Indonesia (+62) & Internasional' },
      { label: 'Keamanan', value: '1 nomor hanya diberikan ke 1 pengguna per layanan' },
      { label: 'Garansi', value: 'Pengembalian penuh jika SMS tidak masuk' },
    ],
  },
  {
    id: 'akun-ai',
    slug: 'akun-ai',
    name: 'Akun AI',
    category: 'Akun',
    subCategory: 'Akun AI',
    deliveryType: 'Pengiriman Otomatis',
    platform: 'Web, Mobile & Saldo API',
    summary: 'Akun AI privat siap pakai serta pilihan akun baru bersaldo API untuk riset, coding, dan otomasi konten.',
    description:
      'Dapatkan akun AI privat baru (bukan akun sharing) yang langsung aktif dengan email khusus, atau pilih paket akun baru bersaldo API untuk integrasi developer. Seluruh kredensial diserahkan penuh kepada pembeli.',
    imageUrl: '/src/assets/images/product_ai_workspace_1796598865497.jpg',
    highlightNote: 'Privat 1 Pengguna',
    variants: [
      {
        id: 'akun-ai-1m',
        label: 'Akun AI Workspace (1 Bulan)',
        capacityNote: 'Akun baru privat penuh, bukan sharing',
        normalPrice: 185000,
        features: [
          'Email & kata sandi penuh diserahkan ke pembeli',
          'Akses prioritas model AI multimodal terbaru',
          'Garansi penggantian penuh selama masa aktif',
        ],
      },
      {
        id: 'akun-ai-api5',
        label: 'Akun Baru Bersaldo API ($5 USD)',
        capacityNote: 'Termasuk saldo API $5 siap integrasi',
        normalPrice: 115000,
        features: [
          'Akun developer terverifikasi dengan saldo resmi $5 USD',
          'Siap dihubungkan ke Node.js, Python, maupun n8n',
          'Saldo terlihat transparan di dashboard billing resmi',
        ],
      },
      {
        id: 'akun-ai-api25',
        label: 'Akun Baru Bersaldo API ($25 USD)',
        capacityNote: 'Termasuk saldo API $25 untuk skala produksi',
        normalPrice: 465000,
        features: [
          'Akun developer terverifikasi dengan saldo resmi $25 USD',
          'Rate limit tier standar lebih longgar',
          'Dukungan teknis cepat via WhatsApp',
        ],
      },
    ],
    specs: [
      { label: 'Kategori', value: 'Akun · Akun AI' },
      { label: 'Kepemilikan', value: '100% Akun Privat (Bukan Sharing)' },
      { label: 'Waktu Kirim', value: 'Otomatis 1–5 menit setelah pembayaran' },
      { label: 'Garansi', value: 'Garansi penuh sesuai paket yang dipilih' },
    ],
  },
  {
    id: 'akun-fb',
    slug: 'akun-fb',
    name: 'Akun FB',
    category: 'Akun',
    subCategory: 'Akun FB',
    deliveryType: 'Kredensial Lengkap',
    platform: 'Facebook Web & Ads Manager',
    summary: 'Akun Facebook siap pakai dengan verifikasi email dan 2FA aktif untuk kebutuhan manajemen halaman, komunitas, maupun iklan.',
    description:
      'Akun Facebook berkualitas dengan riwayat pembuatan rapi, dilengkapi akses email asli dan kode 2FA (Two-Factor Authentication) agar mudah diamankan serta dipindahkan ke perangkat atau browser kerja Anda.',
    visualPreset: 'akun-fb',
    highlightNote: 'Lengkap 2FA',
    variants: [
      {
        id: 'akun-fb-fresh',
        label: 'Akun FB Verifikasi Email + 2FA',
        capacityNote: 'Siap login & atur ulang kata sandi',
        normalPrice: 35000,
        features: [
          'Login UID/Email + Password + Secret Key 2FA',
          'Akses penuh ke email utama yang terdaftar',
          'Panduan login aman agar tidak terkena checkpoint',
        ],
      },
      {
        id: 'akun-fb-aged',
        label: 'Akun FB Aged (Riwayat Lama)',
        capacityNote: 'Lebih stabil untuk halaman & aktivitas rutin',
        normalPrice: 85000,
        features: [
          'Usia akun lebih matang dengan profil terisi rapi',
          'Dilengkapi data pemulihan lengkap & kode 2FA',
          'Garansi ganti akun baru jika gagal login pertama kali',
        ],
      },
    ],
    specs: [
      { label: 'Kategori', value: 'Akun · Akun FB' },
      { label: 'Format Data', value: 'UID | Password | Kode 2FA | Email Akses' },
      { label: 'Keamanan', value: 'Disarankan ubah password setelah login pertama' },
      { label: 'Garansi', value: 'Garansi login pertama berhasil 100%' },
    ],
  },
  {
    id: 'akun-tiktok',
    slug: 'akun-tiktok',
    name: 'Akun TikTok',
    category: 'Akun',
    subCategory: 'Akun TikTok',
    deliveryType: 'Kredensial Lengkap',
    platform: 'TikTok App & TikTok Studio',
    summary: 'Akun TikTok siap unggah konten yang telah terverifikasi email dan nomor, cocok dipasangkan langsung dengan KPT Uploader.',
    description:
      'Akun TikTok bersih yang siap digunakan untuk membangun kanal kreator, promosi produk, maupun manajemen konten agensi. Sangat ideal dikombinasikan dengan KPT Uploader agar setiap unggahan video tetap jernih.',
    visualPreset: 'akun-tiktok',
    highlightNote: 'Siap Konten',
    variants: [
      {
        id: 'akun-tiktok-fresh',
        label: 'Akun TikTok Fresh Terverifikasi',
        capacityNote: 'Email aktif + username dapat diganti',
        normalPrice: 29000,
        features: [
          'Sudah verifikasi email sehingga siap ganti profil & bio',
          'Bersih tanpa riwayat pelanggaran komunitas',
          'Akses email asli disertakan penuh',
        ],
      },
      {
        id: 'akun-tiktok-creator',
        label: 'Akun TikTok Siap Affiliate / Live',
        capacityNote: 'Profil siap optimasi konten harian',
        normalPrice: 125000,
        features: [
          'Akun siap pakai untuk publikasi konten rutin dan affiliate',
          'Panduan pemanasan akun & jadwal unggah awal',
          'Garansi login pertama aman dan sesuai deskripsi',
        ],
      },
    ],
    specs: [
      { label: 'Kategori', value: 'Akun · Akun TikTok' },
      { label: 'Format Data', value: 'Username/Email | Password | Akses Email' },
      { label: 'Rekomendasi', value: 'Ideal dipasangkan dengan KPT Uploader Windows' },
      { label: 'Garansi', value: 'Garansi ganti akun jika bermasalah saat login awal' },
    ],
  },
  {
    id: 'kpt-uploader',
    slug: 'kpt-uploader',
    name: 'KPT Uploader',
    category: 'Software',
    subCategory: 'KPT Uploader',
    deliveryType: 'Lisensi Instan',
    platform: 'Windows 10 / 11',
    summary: 'Proses ulang video 4K/1080p dan foto secara lokal agar tetap tajam saat diunggah ke TikTok tanpa kompresi berlebih.',
    description:
      'Perangkat lunak desktop Windows untuk kreator dan agensi. Seluruh pemrosesan encoding dilakukan 100% secara lokal di perangkat Anda untuk menjaga kerahasiaan file mentah sekaligus mempertahankan ketajaman bitrate saat diunggah ke media sosial.',
    imageUrl: '/src/assets/images/product_kpt_uploader_1796598866221.jpg',
    promoCodeEligible: true,
    highlightNote: 'Produk Unggulan',
    variants: [
      {
        id: 'uploader-solo',
        label: 'Solo (1 Perangkat)',
        capacityNote: '1 PC / Hardware ID aktif',
        normalPrice: 349000,
        promoPrice: 174500,
        features: [
          'Semua fitur optimasi video & foto selamanya',
          'Update gratis selama 1 tahun penuh',
          'Reset Hardware ID hingga 2x per tahun',
          'Akses dukungan komunitas resmi',
        ],
      },
      {
        id: 'uploader-studio',
        label: 'Studio (3 Perangkat)',
        capacityNote: '3 PC aktif bersamaan',
        normalPrice: 799000,
        promoPrice: 399500,
        features: [
          'Seluruh fitur paket Solo untuk 3 perangkat',
          'Update gratis selama 3 tahun penuh',
          'Reset Hardware ID tanpa batas via dashboard',
          'Dukungan email prioritas',
        ],
      },
      {
        id: 'uploader-team',
        label: 'Team (5 Perangkat)',
        capacityNote: '5 PC aktif bersamaan',
        normalPrice: 1200000,
        promoPrice: 600000,
        features: [
          'Seluruh fitur paket Studio untuk 5 perangkat',
          'Update perangkat lunak seumur hidup',
          'Dukungan WhatsApp khusus tim (dedicated)',
          'Tersedia dokumen Invoice & PO perusahaan',
        ],
      },
    ],
    specs: [
      { label: 'Kategori', value: 'Software · KPT Uploader' },
      { label: 'Sistem Operasi', value: 'Windows 10 / Windows 11 (64-bit)' },
      { label: 'Model Lisensi', value: 'Sekali Bayar (Lifetime) terikat Hardware ID' },
      { label: 'Garansi', value: '7 Hari Uang Kembali' },
    ],
  },
];

export const PAYMENT_CHANNELS: {
  id: PaymentChannelId;
  name: string;
  subtitle: string;
  feeNote: string;
}[] = [
  {
    id: 'qris',
    name: 'QRIS Instan',
    subtitle: 'Scan dari semua m-banking & e-wallet Indonesia',
    feeNote: 'Verifikasi otomatis',
  },
  {
    id: 'va_bca',
    name: 'Virtual Account Bank',
    subtitle: 'BCA, Mandiri, BRI, BNI & Permata via Duitku',
    feeNote: 'Konfirmasi cepat',
  },
  {
    id: 'ewallet',
    name: 'E-Wallet Langsung',
    subtitle: 'GoPay, OVO, DANA, dan ShopeePay',
    feeNote: 'Tanpa input nomor rekening',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Bagaimana cara kerja layanan OTP Email dan OTP Nomor?',
    answer:
      'Setelah memilih paket OTP Email atau OTP Nomor, Anda akan mendapatkan akses alamat email atau nomor virtual khusus untuk menerima kode verifikasi. Jika kode OTP tidak masuk dalam batas waktu sesi, kuota tidak akan terpotong dan dapat diganti dengan nomor/email baru.',
  },
  {
    id: 'faq-2',
    question: 'Apakah Akun AI, Akun FB, dan Akun TikTok bersifat privat?',
    answer:
      'Ya. Seluruh produk kategori Akun (Akun AI, Akun FB, dan Akun TikTok) diberikan secara privat untuk satu pembeli lengkap dengan data akses email atau 2FA sehingga Anda dapat mengamankan ulang kata sandi secara mandiri.',
  },
  {
    id: 'faq-3',
    question: 'Bagaimana lisensi seumur hidup KPT Uploader dan fitur reset perangkatnya?',
    answer:
      'Semua paket KPT Uploader (Solo, Studio, Team) menggunakan lisensi bayar sekali untuk selamanya yang terikat pada Hardware ID perangkat Windows. Jika berganti PC atau instal ulang, Anda dapat mereset perangkat via dashboard (2x/tahun untuk Solo, tanpa batas untuk Studio dan Team).',
  },
  {
    id: 'faq-4',
    question: 'Metode pembayaran apa saja yang didukung dan bagaimana garansinya?',
    answer:
      'Pembayaran diproses aman melalui payment gateway Duitku yang mendukung QRIS, GoPay, OVO, DANA, serta Virtual Account bank besar di Indonesia. Setiap pembelian dilindungi garansi 7 hari uang kembali apabila produk tidak sesuai deskripsi.',
  },
];
