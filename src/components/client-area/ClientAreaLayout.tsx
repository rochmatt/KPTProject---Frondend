import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  ArrowLeft,
  Code2,
  CreditCard,
  Download,
  Heart,
  KeyRound,
  LayoutGrid,
  LifeBuoy,
  Menu,
  PackageCheck,
  Plus,
  Receipt,
  Search,
  UserCheck,
  Webhook,
  X,
} from 'lucide-react';
import type { ClientProfile, ClientTab, OrderReceipt } from '../../types/store';
import { OrderNotifications } from './OrderNotifications';

interface ClientAreaLayoutProps {
  activeTab: ClientTab;
  onSelectTab: (tab: ClientTab) => void;
  onBackToStorefront: (scrollToId?: string) => void;
  profile: ClientProfile;
  orders: OrderReceipt[];
  licenseCount: number;
  orderCount: number;
  wishlistCount: number;
  openTicketCount: number;
  onTrackOrder: (orderNumber: string) => void;
  children: ReactNode;
}

const TAB_LABELS: Record<ClientTab, string> = {
  dashboard: 'Dashboard',
  orders: 'Riwayat Pembelian',
  tracking: 'Order Tracking',
  wishlist: 'Wishlist',
  licenses: 'Lisensi Saya',
  downloads: 'Unduhan',
  billing: 'Billing',
  support: 'Support',
  'api-keys': 'API Keys',
  webhooks: 'Webhooks',
  profile: 'Profil & Keamanan',
};

const SEARCH_COMMANDS: { tab: ClientTab; label: string; hint: string }[] = [
  { tab: 'dashboard', label: 'Dashboard Ringkasan', hint: 'Lisensi & perangkat aktif' },
  { tab: 'orders', label: 'Riwayat Pembelian', hint: 'Pesanan saya, invoice & status bayar' },
  { tab: 'tracking', label: 'Order Tracking', hint: 'Lacak status pesanan secara real-time' },
  { tab: 'wishlist', label: 'Wishlist Produk', hint: 'Daftar produk yang disimpan' },
  { tab: 'licenses', label: 'Lisensi Saya', hint: 'Kunci lisensi & reset Hardware ID' },
  { tab: 'downloads', label: 'Unduhan Installer', hint: 'KPT Uploader Windows & panduan' },
  { tab: 'billing', label: 'Billing & Faktur Pajak', hint: 'NPWP, riwayat belanja & QRIS' },
  { tab: 'support', label: 'Tiket Dukungan', hint: 'Buat tiket & bantuan tim KPT' },
  { tab: 'api-keys', label: 'Developer API Keys', hint: 'Kelola token & kredensial API' },
  { tab: 'webhooks', label: 'Developer Webhooks', hint: 'Endpoint notifikasi transaksi' },
  { tab: 'profile', label: 'Profil & Keamanan', hint: 'Ubah nama, password & 2FA' },
];

export function ClientAreaLayout({
  activeTab,
  onSelectTab,
  onBackToStorefront,
  profile,
  orders,
  licenseCount,
  orderCount,
  wishlistCount,
  openTicketCount,
  onTrackOrder,
  children,
}: ClientAreaLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const searchBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchRef.current?.focus();
        setSearchFocused(true);
      } else if (e.key === 'Escape') {
        setSearchFocused(false);
        setSidebarOpen(false);
      }
    };
    const handleOutside = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleOutside);
    };
  }, []);

  const initials = profile.fullName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('') || 'KP';

  const primaryItems: { id: ClientTab; label: string; icon: typeof LayoutGrid; count?: number }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutGrid },
    { id: 'orders', label: 'Riwayat Pembelian', icon: Receipt, count: orderCount > 0 ? orderCount : undefined },
    { id: 'tracking', label: 'Order Tracking', icon: PackageCheck },
    { id: 'wishlist', label: 'Wishlist', icon: Heart, count: wishlistCount > 0 ? wishlistCount : undefined },
    { id: 'licenses', label: 'Lisensi Saya', icon: KeyRound, count: licenseCount },
    { id: 'downloads', label: 'Unduhan', icon: Download },
    { id: 'billing', label: 'Billing', icon: CreditCard },
    { id: 'support', label: 'Support', icon: LifeBuoy, count: openTicketCount > 0 ? openTicketCount : undefined },
  ];

  const developerItems: { id: ClientTab; label: string; icon: typeof Code2 }[] = [
    { id: 'api-keys', label: 'API Keys', icon: Code2 },
    { id: 'webhooks', label: 'Webhooks', icon: Webhook },
  ];

  const accountItems: { id: ClientTab; label: string; icon: typeof UserCheck }[] = [
    { id: 'profile', label: 'Profil & Keamanan', icon: UserCheck },
  ];

  const filteredCommands = searchTerm.trim()
    ? SEARCH_COMMANDS.filter(
        (cmd) =>
          cmd.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
          cmd.hint.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : [];

  const handleNavSelect = (tab: ClientTab) => {
    onSelectTab(tab);
    setSidebarOpen(false);
  };

  const renderSidebarContent = () => (
    <div className="flex h-full flex-col justify-between bg-slate-50/70 px-3 py-4">
      <div className="space-y-6">
        {/* Brand Row */}
        <div className="flex items-center justify-between px-2">
          <button
            type="button"
            onClick={() => onBackToStorefront()}
            className="flex items-center gap-2.5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 rounded-md"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-blue-700 font-display text-xs font-bold text-white">
              K
            </span>
            <span className="font-display text-sm font-bold tracking-tight text-slate-900">
              KPT Project
            </span>
          </button>
          <span className="text-[11px] font-medium text-slate-500">Client</span>
        </div>

        {/* Main Navigation */}
        <nav aria-label="Navigasi Client Area" className="space-y-6">
          <div className="space-y-1">
            {primaryItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavSelect(item.id)}
                  className={`flex min-h-[38px] w-full items-center justify-between rounded-lg px-2.5 py-2 text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-blue-50 text-blue-800 border border-blue-200/70'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <span className="flex items-center gap-2.5 truncate">
                    <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-blue-700' : 'text-slate-400'}`} />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.count !== undefined && (
                    <span className="font-mono text-xs text-slate-500 tabular-nums">{item.count}</span>
                  )}
                </button>
              );
            })}
          </div>

          <div>
            <p className="px-2.5 text-[11px] font-semibold tracking-wider text-slate-400">
              Developer
            </p>
            <div className="mt-1.5 space-y-1">
              {developerItems.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavSelect(item.id)}
                    className={`flex min-h-[38px] w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-blue-50 text-blue-800 border border-blue-200/70'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-blue-700' : 'text-slate-400'}`} />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="px-2.5 text-[11px] font-semibold tracking-wider text-slate-400">
              Akun
            </p>
            <div className="mt-1.5 space-y-1">
              {accountItems.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavSelect(item.id)}
                    className={`flex min-h-[38px] w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-blue-50 text-blue-800 border border-blue-200/70'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-blue-700' : 'text-slate-400'}`} />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </nav>
      </div>

      {/* Bottom Profile & Back to Store */}
      <div className="space-y-2 border-t border-slate-200 pt-3">
        <button
          type="button"
          onClick={() => onBackToStorefront()}
          className="flex min-h-[38px] w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4 shrink-0 text-slate-400" />
          <span>Kembali ke Halaman Toko</span>
        </button>

        <button
          type="button"
          onClick={() => handleNavSelect('profile')}
          className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors hover:bg-slate-100 cursor-pointer"
        >
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-900 font-display text-xs font-semibold text-white">
            {initials}
          </span>
          <span className="min-w-0">
            <span className="block truncate text-xs font-semibold text-slate-900">
              {profile.fullName}
            </span>
            <span className="block truncate text-[11px] text-slate-500">{profile.email}</span>
          </span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white text-slate-900 lg:flex">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block lg:w-64 lg:shrink-0 lg:border-r lg:border-slate-200">
        <div className="sticky top-0 h-screen overflow-y-auto">{renderSidebarContent()}</div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden bg-slate-900/40 backdrop-blur-xs"
          onClick={() => setSidebarOpen(false)}
        >
          <aside
            className="h-full w-72 border-r border-slate-200 bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-end border-b border-slate-200 px-3 py-2">
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                aria-label="Tutup menu Client Area"
                className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="h-[calc(100%-48px)] overflow-y-auto">{renderSidebarContent()}</div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar Contract: Breadcrumb Left — Search & Action Right */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur-sm sm:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Buka navigasi Client Area"
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-slate-200 text-slate-700 lg:hidden cursor-pointer"
            >
              <Menu className="h-4 w-4" />
            </button>

            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs sm:text-sm min-w-0">
              <span className="text-slate-500 whitespace-nowrap">Client Area</span>
              <span aria-hidden="true" className="text-slate-300">/</span>
              <span className="font-medium text-slate-900 truncate">{TAB_LABELS[activeTab]}</span>
            </nav>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <OrderNotifications
              orders={orders}
              onSelectTab={onSelectTab}
              onTrackOrder={onTrackOrder}
            />

            {/* Search Input (⌘K) */}
            <div ref={searchBoxRef} className="relative hidden sm:block sm:w-60">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                ref={searchRef}
                type="search"
                value={searchTerm}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setSearchFocused(true);
                }}
                placeholder="Cari menu... (Ctrl+K)"
                aria-label="Cari halaman Client Area"
                className="min-h-[36px] w-full rounded-lg border border-slate-200 bg-slate-50 pl-8 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:bg-white focus:outline-none"
              />

              {searchFocused && searchTerm.trim() && (
                <div className="absolute left-0 right-0 top-full z-40 mt-1.5 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg">
                  {filteredCommands.length === 0 ? (
                    <p className="px-3 py-2.5 text-xs text-slate-500">Menu tidak ditemukan.</p>
                  ) : (
                    <ul className="divide-y divide-slate-100">
                      {filteredCommands.map((cmd) => (
                        <li key={cmd.tab}>
                          <button
                            type="button"
                            onClick={() => {
                              onSelectTab(cmd.tab);
                              setSearchTerm('');
                              setSearchFocused(false);
                            }}
                            className="block w-full px-3 py-2 text-left hover:bg-slate-50 cursor-pointer"
                          >
                            <p className="text-xs font-semibold text-slate-900">{cmd.label}</p>
                            <p className="text-[11px] text-slate-500">{cmd.hint}</p>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => onBackToStorefront('katalog')}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Lihat Katalog</span>
            </button>
          </div>
        </header>

        <main className="flex-1 bg-slate-50/40 px-4 py-7 sm:px-8 lg:py-8">
          <div className="mx-auto max-w-5xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
