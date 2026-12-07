import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, ShoppingBag, X } from 'lucide-react';
import { CATEGORY_STRUCTURE } from '../data/catalog';
import type { ProductCategory, ProductSubCategory } from '../types/store';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenClientArea: () => void;
  onSelectCategoryAndScroll: (
    category: ProductCategory,
    subCategory?: ProductSubCategory | 'Semua'
  ) => void;
}

type DropdownKey = Exclude<ProductCategory, 'Semua'>;

const DROPDOWN_CATEGORIES: {
  key: DropdownKey;
  label: string;
  items: { label: string; subCategory: ProductSubCategory; description: string }[];
}[] = [
  {
    key: 'OTP',
    label: 'OTP',
    items: [
      {
        label: 'OTP Email',
        subCategory: 'OTP Email',
        description: 'Inbox verifikasi OTP privat & cepat',
      },
      {
        label: 'OTP Nomor',
        subCategory: 'OTP Nomor',
        description: 'SMS virtual Indonesia (+62) & Global',
      },
    ],
  },
  {
    key: 'Akun',
    label: 'Akun',
    items: [
      {
        label: 'Akun AI',
        subCategory: 'Akun AI',
        description: 'Workspace privat & saldo API developer',
      },
      {
        label: 'Akun FB',
        subCategory: 'Akun FB',
        description: 'Akun Facebook terverifikasi + 2FA',
      },
      {
        label: 'Akun TikTok',
        subCategory: 'Akun TikTok',
        description: 'Akun kreator siap unggah & affiliate',
      },
    ],
  },
  {
    key: 'Software',
    label: 'Software',
    items: [
      {
        label: 'KPT Uploader',
        subCategory: 'KPT Uploader',
        description: 'Optimasi video 4K lokal tanpa pecah',
      },
    ],
  },
];

function getPromoRemainingSeconds(): number {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(23, 59, 59, 999);
  return Math.max(1, Math.floor((midnight.getTime() - now.getTime()) / 1000));
}

function formatCountdown(totalSeconds: number): string {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return [hours, minutes, seconds].map((n) => String(n).padStart(2, '0')).join(':');
}

export function Navbar({
  cartCount,
  onOpenCart,
  onOpenClientArea,
  onSelectCategoryAndScroll,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey | null>(null);
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(() => getPromoRemainingSeconds());
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!showAnnouncement) return;
    const interval = window.setInterval(() => {
      setRemainingSeconds(getPromoRemainingSeconds());
    }, 1000);
    return () => window.clearInterval(interval);
  }, [showAnnouncement]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleNavClick = (
    sectionId: string,
    category?: ProductCategory,
    subCategory: ProductSubCategory | 'Semua' = 'Semua'
  ) => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
    if (category) {
      onSelectCategoryAndScroll(category, subCategory);
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {showAnnouncement && (
        <div
          role="region"
          aria-label="Pengumuman Promo"
          className="w-full border-b border-slate-800 bg-slate-900 text-slate-100"
        >
          <div className="mx-auto flex min-h-[36px] max-w-6xl items-center justify-between gap-2.5 px-4 py-1.5 text-xs sm:px-6">
            <div className="flex flex-1 items-center justify-center gap-2 min-w-0">
              <span className="truncate text-slate-200">
                Promo <strong className="font-mono font-semibold text-white">LAUNCH50</strong>{' '}
                <span className="hidden md:inline">· Diskon 50% KPT Uploader</span>
              </span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="inline-flex items-center gap-1.5 text-slate-300 whitespace-nowrap shrink-0">
                <span className="hidden sm:inline">Berakhir dalam</span>
                <time
                  aria-live="off"
                  className="font-mono font-semibold text-white tabular-nums"
                >
                  {formatCountdown(remainingSeconds)}
                </time>
              </span>
              <button
                type="button"
                onClick={() => handleNavClick('uploader')}
                className="font-medium text-blue-300 underline underline-offset-2 hover:text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded-sm"
              >
                Lihat Paket
              </button>
            </div>
            <button
              type="button"
              onClick={() => setShowAnnouncement(false)}
              aria-label="Tutup pengumuman promo"
              className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-slate-400 transition-colors hover:bg-slate-800 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 rounded-sm"
        >
          KPT Project
        </a>

        {/* Zone 2: Clean single-line text navigation links with category dropdowns */}
        <nav
          ref={navRef}
          aria-label="Navigasi Utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          <button
            type="button"
            onClick={() => handleNavClick('katalog', 'Semua')}
            className="hover:text-slate-900 hover:underline underline-offset-4 decoration-slate-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 rounded-sm"
          >
            Katalog
          </button>

          {DROPDOWN_CATEGORIES.map((group) => {
            const isOpen = openDropdown === group.key;
            return (
              <div
                key={group.key}
                className="relative"
                onMouseEnter={() => setOpenDropdown(group.key)}
                onMouseLeave={() => setOpenDropdown((prev) => (prev === group.key ? null : prev))}
              >
                <button
                  type="button"
                  aria-haspopup="menu"
                  aria-expanded={isOpen}
                  onClick={() => setOpenDropdown(isOpen ? null : group.key)}
                  className={`inline-flex items-center gap-1 py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 rounded-sm ${
                    isOpen ? 'text-blue-700' : 'hover:text-slate-900'
                  }`}
                >
                  <span>{group.label}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-blue-700' : 'text-slate-400'
                    }`}
                  />
                </button>

                {isOpen && (
                  <div
                    role="menu"
                    aria-label={`Menu kategori ${group.label}`}
                    className="absolute left-0 top-full pt-2 w-64 z-50"
                  >
                    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg">
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => handleNavClick('katalog', group.key, 'Semua')}
                        className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-semibold text-blue-700 hover:bg-slate-50 cursor-pointer"
                      >
                        <span>Semua Kategori {group.label}</span>
                        <span className="font-mono text-[11px] text-slate-400">
                          {CATEGORY_STRUCTURE[group.key].length} produk
                        </span>
                      </button>

                      <div className="my-1 border-t border-slate-100" />

                      {group.items.map((item) => (
                        <button
                          key={item.subCategory}
                          type="button"
                          role="menuitem"
                          onClick={() => handleNavClick('katalog', group.key, item.subCategory)}
                          className="block w-full rounded-lg px-3 py-2 text-left transition-colors hover:bg-slate-50 cursor-pointer"
                        >
                          <div className="text-sm font-medium text-slate-900">{item.label}</div>
                          <div className="text-xs text-slate-500">{item.description}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              setOpenDropdown(null);
              onOpenClientArea();
            }}
            className="hover:text-slate-900 hover:underline underline-offset-4 decoration-slate-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 rounded-sm"
          >
            Client Area
          </button>
        </nav>

        {/* Zone 3: Single primary action (+ mobile menu trigger on narrow screens) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
            aria-label={`Buka keranjang belanja, ${cartCount} item`}
          >
            <ShoppingBag className="h-4 w-4 shrink-0" />
            <span>Keranjang</span>
            <span className="font-mono text-xs tabular-nums text-blue-100">({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-slate-200 text-slate-700 md:hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
            aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive mobile drawer with grouped categories */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navigasi Seluler"
          className="max-h-[75vh] overflow-y-auto border-t border-slate-200 bg-white px-4 py-3 md:hidden"
        >
          <div className="space-y-3">
            <button
              type="button"
              onClick={() => handleNavClick('katalog', 'Semua')}
              className="min-h-[44px] w-full rounded-lg px-3 text-left text-sm font-semibold text-slate-900 hover:bg-slate-50"
            >
              Semua Katalog Produk
            </button>

            {DROPDOWN_CATEGORIES.map((group) => (
              <div key={group.key} className="border-t border-slate-100 pt-2">
                <button
                  type="button"
                  onClick={() => handleNavClick('katalog', group.key, 'Semua')}
                  className="w-full px-3 py-1.5 text-left text-xs font-semibold text-blue-700"
                >
                  Kategori {group.label}
                </button>
                <div className="mt-1 space-y-0.5">
                  {group.items.map((item) => (
                    <button
                      key={item.subCategory}
                      type="button"
                      onClick={() => handleNavClick('katalog', group.key, item.subCategory)}
                      className="min-h-[40px] w-full rounded-lg px-3 text-left text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            <div className="border-t border-slate-100 pt-2 space-y-1">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenClientArea();
                }}
                className="min-h-[44px] w-full rounded-lg px-3 text-left text-sm font-semibold text-blue-700 hover:bg-blue-50"
              >
                Client Area (Dashboard)
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('panduan')}
                className="min-h-[44px] w-full rounded-lg px-3 text-left text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900"
              >
                Panduan &amp; FAQ
              </button>
            </div>
          </div>
        </nav>
      )}
      </header>
    </>
  );
}
