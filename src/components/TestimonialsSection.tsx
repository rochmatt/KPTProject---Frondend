import { useState } from 'react';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import type { ProductCategory } from '../types/store';

interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  organization: string;
  category: Exclude<ProductCategory, 'Semua'>;
  productId: string;
  productLabel: string;
  purchasedDate: string;
  quote: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'testi-raka',
    name: 'Raka Pratama',
    role: 'Head of Content',
    organization: 'Studio Visual Nusantara',
    category: 'Software',
    productId: 'kpt-uploader',
    productLabel: 'KPT Uploader Studio',
    purchasedDate: 'November 2026',
    quote:
      'Sebelumnya video 4K klien kami sering pecah dan buram saat masuk feed TikTok. Setelah memakai KPT Uploader secara lokal di Windows, ketajaman teks dan gradasi warna tetap terjaga sehingga rata-rata retensi tonton naik 28% dalam 3 minggu.',
  },
  {
    id: 'testi-dimas',
    name: 'Dimas Wijaya',
    role: 'Full-Stack Engineer',
    organization: 'Karya Digital Mandiri',
    category: 'Akun',
    productId: 'akun-ai',
    productLabel: 'Akun AI & Saldo API',
    purchasedDate: 'November 2026',
    quote:
      'Tim kami sempat terhambat verifikasi kartu kredit luar negeri saat butuh saldo API cepat. Melalui KPT Project, akun privat bersaldo API langsung aktif dalam 4 menit via QRIS dan mempercepat rilis bot internal kami hingga 2 minggu lebih awal.',
  },
  {
    id: 'testi-sinta',
    name: 'Sinta Rahmawati',
    role: 'Performance Advertiser',
    organization: 'Lokamarket ID',
    category: 'OTP',
    productId: 'otp-nomor',
    productLabel: 'OTP Nomor & Akun FB',
    purchasedDate: 'Oktober 2026',
    quote:
      'Pengelolaan beberapa akun kampanye dulunya sering terhenti karena verifikasi nomor lambat dan checkpoint. Layanan OTP Nomor +62 masuk dalam hitungan detik, dan Akun FB dengan secret 2FA berjalan stabil untuk operasional harian.',
  },
  {
    id: 'testi-bagas',
    name: 'Bagas Aditya',
    role: 'Kreator Konten & Affiliate',
    organization: 'Kanal Tech Pagi',
    category: 'Akun',
    productId: 'akun-tiktok',
    productLabel: 'Akun TikTok & KPT Uploader',
    purchasedDate: 'Oktober 2026',
    quote:
      'Awalnya hasil ekspor kamera sering terkompresi berat saat diunggah rutin setiap hari. Kombinasi akun TikTok terverifikasi dan lisensi seumur hidup KPT Uploader Solo membuat kualitas rekaman konsisten jernih di semua perangkat.',
  },
];

interface TestimonialsSectionProps {
  onInspectProductId: (productId: string) => void;
}

const FILTER_OPTIONS: ('Semua' | Exclude<ProductCategory, 'Semua'>)[] = [
  'Semua',
  'Software',
  'Akun',
  'OTP',
];

export function TestimonialsSection({ onInspectProductId }: TestimonialsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<'Semua' | Exclude<ProductCategory, 'Semua'>>('Semua');

  const visibleTestimonials =
    activeFilter === 'Semua'
      ? TESTIMONIALS
      : TESTIMONIALS.filter((item) => item.category === activeFilter);

  return (
    <section
      id="testimoni"
      aria-labelledby="testimoni-heading"
      className="border-b border-slate-200 bg-white"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        {/* Section Header + Filter */}
        <div className="flex flex-col gap-6 border-b border-slate-200 pb-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-blue-700">
              Testimoni Pelanggan <span aria-hidden="true">·</span> Pembeli Terverifikasi
            </p>
            <h2
              id="testimoni-heading"
              className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
            >
              Dipercaya Kreator, Advertiser, dan Tim Developer Indonesia
            </h2>
            <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
                <ShieldCheck className="h-4 w-4 text-blue-700" />
                <span>Ulasan terhubung ke nomor pesanan</span>
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">4.9/5 rata-rata kepuasan dari 340+ transaksi selesai</span>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filter testimoni berdasarkan kategori produk"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter)}
                  className={`min-h-[34px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {filter === 'Semua' ? 'Semua Ulasan' : filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Editorial Review Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleTestimonials.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/40 p-6"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-medium text-slate-800">{item.productLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>Pembelian Terverifikasi</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{item.purchasedDate}</span>
                </div>

                <blockquote className="mt-3.5 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                  “{item.quote}”
                </blockquote>
              </div>

              <div className="mt-6 flex items-end justify-between gap-4 border-t border-slate-200/80 pt-4">
                <div>
                  <p className="font-display text-sm font-semibold text-slate-900">{item.name}</p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {item.role} <span aria-hidden="true">·</span> {item.organization}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onInspectProductId(item.productId)}
                  className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:text-blue-700 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                >
                  <span>Lihat Produk</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
