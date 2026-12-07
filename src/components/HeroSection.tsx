import { useState } from 'react';
import { ArrowRight, Monitor } from 'lucide-react';

interface HeroSectionProps {
  onBrowseCatalog: () => void;
  onExploreUploader: () => void;
  onOpenHistory: () => void;
  orderCount: number;
}

const CAPABILITIES = [
  {
    index: '01.',
    title: 'Proses Lokal 100%',
    description: 'Encoding video 4K dan foto berjalan langsung di Windows tanpa unggah ke server luar.',
  },
  {
    index: '02.',
    title: 'Lisensi Seumur Hidup',
    description: 'Bayar sekali tanpa biaya berlangganan bulanan, lengkap dengan reset perangkat.',
  },
  {
    index: '03.',
    title: 'Pengiriman Otomatis',
    description: 'Kredensial akun AI dan saldo API langsung terkirim begitu pembayaran terkonfirmasi.',
  },
  {
    index: '04.',
    title: 'Pembayaran Lokal Lengkap',
    description: 'QRIS, GoPay, OVO, DANA, dan Virtual Account bank besar Indonesia via Duitku.',
  },
];

export function HeroSection({
  onBrowseCatalog,
  onExploreUploader,
  onOpenHistory,
  orderCount,
}: HeroSectionProps) {
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <section id="top" className="border-b border-slate-200 bg-slate-50/70">
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Value Proposition */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-medium text-slate-500">
              Toko Produk Virtual Resmi <span aria-hidden="true">·</span> Pati, Jawa Tengah
            </p>

            <h1
              className="mt-4 font-display font-bold tracking-tight text-slate-900"
              style={{ fontSize: 'clamp(2.15rem, 3.6vw, 3.25rem)', lineHeight: 1.12, textWrap: 'balance' }}
            >
              Layanan OTP, Akun Siap Pakai &amp; Software Kreator
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600">
              Dapatkan OTP Email dan OTP Nomor instan, akun privat AI, Facebook, dan TikTok siap pakai, serta
              perangkat lunak KPT Uploader untuk optimasi video lokal dengan pembayaran QRIS dan Virtual Account.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBrowseCatalog}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
              >
                <span>Jelajahi Katalog</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onExploreUploader}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
              >
                <span>Paket KPT Uploader</span>
              </button>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-500">
              <span>Kode Promo KPT Uploader: <strong className="font-mono font-semibold text-slate-900">LAUNCH50</strong></span>
              <span aria-hidden="true">·</span>
              <span>Garansi 7 Hari Uang Kembali</span>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={onOpenHistory}
                className="font-medium text-blue-700 underline underline-offset-2 hover:text-blue-800 cursor-pointer"
              >
                Riwayat Pembelian ({orderCount})
              </button>
            </div>
          </div>

          {/* Right Column: Studio Workstation Showcase */}
          <div className="lg:col-span-6">
            <div className="h-full overflow-hidden rounded-xl border border-slate-200 bg-white">
              {!heroImgError ? (
                <img
                  src="/src/assets/images/hero_kpt_studio_1796598865074.jpg"
                  alt="Stasiun kerja kreator digital menampilkan perangkat lunak optimasi video KPT Project"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  className="aspect-[16/10] w-full object-cover lg:aspect-auto lg:h-full"
                />
              ) : (
                <div className="flex aspect-[16/10] w-full flex-col items-center justify-center bg-slate-100 p-8 text-center lg:h-full">
                  <Monitor className="mb-3 h-8 w-8 text-blue-700" />
                  <p className="font-display text-base font-semibold text-slate-900">
                    KPT Project Digital Workstation
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    Perangkat Lunak Desktop &amp; Infrastruktur Akun AI
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Capability Strip */}
        <div className="mt-10 grid grid-cols-1 gap-6 border-t border-slate-200 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {CAPABILITIES.map((item) => (
            <div key={item.index}>
              <p className="font-display text-sm font-semibold text-slate-900">
                <span className="mr-1.5 font-mono text-xs text-blue-700">{item.index}</span>
                {item.title}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
