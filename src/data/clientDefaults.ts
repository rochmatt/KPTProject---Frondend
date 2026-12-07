import type {
  BillingDetails,
  ClientApiKey,
  ClientLicense,
  ClientProfile,
  ClientWebhook,
  SupportTicket,
} from '../types/store';

export const DEFAULT_CLIENT_PROFILE: ClientProfile = {
  fullName: 'Adit Wibowo',
  email: 'admin@kptproject.com',
  company: 'KPT Project',
  twoFactorEnabled: true,
  loginNotifications: true,
};

export const DEFAULT_BILLING_DETAILS: BillingDetails = {
  company: 'KPT Project',
  npwp: '00.000.000.0-000.000',
  address: 'Kabupaten Pati, Jawa Tengah 59111',
};

export const DEFAULT_CLIENT_LICENSES: ClientLicense[] = [
  {
    id: 'lic-kpt-studio-01',
    productName: 'KPT Uploader',
    planName: 'Studio (3 Perangkat · Lifetime)',
    licenseKey: 'KPT-UP-ZJUS-4B3R-DN05-XX01',
    purchasedAt: '26 Sep 2026',
    expiryLabel: 'Seumur Hidup',
    status: 'active',
    maxDevices: 3,
    devices: [
      {
        id: 'dev-1',
        name: 'WORKSTATION-PATI-01',
        os: 'Windows 11 Pro 64-bit',
        boundAt: '26 Sep 2026',
      },
      {
        id: 'dev-2',
        name: 'STUDIO-EDITING-PC',
        os: 'Windows 11 Home 64-bit',
        boundAt: '14 Okt 2026',
      },
    ],
  },
];

export const DEFAULT_CLIENT_TICKETS: SupportTicket[] = [];

export const DEFAULT_CLIENT_API_KEYS: ClientApiKey[] = [
  {
    id: 'key-prod-1',
    label: 'Produksi Konten Bot',
    prefix: 'kpt_live_98f2••••••••4a1c',
    createdAt: '12 Nov 2026',
    lastUsed: 'Hari ini',
    status: 'active',
  },
];

export const DEFAULT_CLIENT_WEBHOOKS: ClientWebhook[] = [
  {
    id: 'wh-order-1',
    url: 'https://api.kptproject.com/webhooks/orders',
    events: 'order.paid, license.issued',
    status: 'active',
    lastStatus: '200 OK',
  },
];

export const CLIENT_DOWNLOADS = [
  {
    id: 'dl-uploader-win',
    title: 'KPT Uploader Installer (Windows 64-bit)',
    version: 'v2.4.1',
    size: '64.2 MB',
    updatedAt: '02 Des 2026',
    sha256: '8f9a4c1d2e7b0a5f3312d4e89b10c7a4f8d21e6c',
    notes: 'Mendukung preset TikTok 4K60, perbaikan profil warna sRGB, dan akselerasi GPU NVENC.',
  },
  {
    id: 'dl-preset-pack',
    title: 'KPT Encoding Profile & LUT Suite',
    version: 'v1.3.0',
    size: '18.4 MB',
    updatedAt: '19 Nov 2026',
    sha256: '3a11c9e8d044f1b76c2a9d30e8f51b7a90c3e412',
    notes: 'Berisi 24 profil bitrate untuk video pencahayaan rendah dan foto ketajaman tinggi.',
  },
  {
    id: 'dl-guide-pdf',
    title: 'Panduan Aktivasi Hardware ID & 2FA Akun',
    version: 'PDF',
    size: '2.1 MB',
    updatedAt: '10 Nov 2026',
    sha256: 'e54b2a9d108c7f334b6d8e1a9c0f2b4e7a1d3c59',
    notes: 'Dokumentasi langkah demi langkah migrasi lisensi antar PC serta login aman akun FB & TikTok.',
  },
];

export const ACTIVE_SESSIONS = [
  {
    id: 'sess-1',
    device: 'Chrome pada Windows 11 · Sesi Saat Ini',
    location: 'Pati, Jawa Tengah',
    lastActive: 'Aktif sekarang',
    current: true,
  },
  {
    id: 'sess-2',
    device: 'Desktop App KPT Uploader v2.4.1',
    location: 'Pati, Jawa Tengah',
    lastActive: '2 jam lalu',
    current: false,
  },
];
