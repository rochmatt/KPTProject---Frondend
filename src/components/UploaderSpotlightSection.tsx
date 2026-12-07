import { useState } from 'react';
import { Check, Tag } from 'lucide-react';
import { PRODUCTS, formatIDR } from '../data/catalog';
import type { ProductVariant, VirtualProduct } from '../types/store';

interface UploaderSpotlightSectionProps {
  onSelectPlan: (product: VirtualProduct, variant: ProductVariant) => void;
}

export function UploaderSpotlightSection({ onSelectPlan }: UploaderSpotlightSectionProps) {
  const uploader = PRODUCTS.find((p) => p.id === 'kpt-uploader')!;
  const [promoApplied, setPromoApplied] = useState(true);

  return (
    <section id="uploader" className="border-y border-slate-200 bg-slate-50/70">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        {/* Header + Interactive Promo Switch */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-blue-700">
              Produk Unggulan <span aria-hidden="true">·</span> KPT Uploader (Windows)
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Lisensi Sekali Bayar untuk Kualitas Video Tanpa Kompromi
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
              Semua paket lisensi berlaku seumur hidup dan terikat ke Hardware ID perangkat. Anda dapat memindahkan atau
              mereset perangkat langsung melalui dashboard resmi.
            </p>
          </div>

          <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-4 py-3 sm:justify-start">
            <div className="flex items-center gap-2.5">
              <Tag className="h-4 w-4 text-blue-700 shrink-0" />
              <div className="text-xs">
                <p className="font-medium text-slate-900">
                  Kode Promo <span className="font-mono font-semibold">LAUNCH50</span>
                </p>
                <p className="text-slate-500">Potongan langsung 50% harga normal</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setPromoApplied((prev) => !prev)}
              aria-pressed={promoApplied}
              className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
                promoApplied
                  ? 'bg-blue-700 text-white hover:bg-blue-800'
                  : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {promoApplied ? 'Promo Aktif' : 'Terapkan Promo'}
            </button>
          </div>
        </div>

        {/* 3-Column License Tier Comparison */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {uploader.variants.map((variant, idx) => {
            const isPopular = idx === 0;
            const displayPrice = promoApplied && variant.promoPrice ? variant.promoPrice : variant.normalPrice;

            return (
              <div
                key={variant.id}
                className={`flex flex-col rounded-xl bg-white p-6 ${
                  isPopular ? 'border-2 border-blue-700' : 'border border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-slate-900">{variant.label}</h3>
                  {isPopular && (
                    <span className="text-xs font-medium text-blue-700">Paling Laku</span>
                  )}
                </div>

                <p className="mt-1 text-xs text-slate-500">{variant.capacityNote}</p>

                <div className="mt-5 flex items-baseline gap-2.5 border-b border-slate-100 pb-5">
                  <span className="font-mono text-2xl font-bold text-slate-900 tabular-nums">
                    {formatIDR(displayPrice)}
                  </span>
                  {promoApplied && variant.promoPrice && (
                    <span className="font-mono text-sm text-slate-400 line-through tabular-nums">
                      {formatIDR(variant.normalPrice)}
                    </span>
                  )}
                </div>

                <ul className="mt-5 flex-1 space-y-3 text-sm text-slate-600">
                  {variant.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onSelectPlan(uploader, variant)}
                  className={`mt-7 min-h-[44px] w-full rounded-lg px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 ${
                    isPopular
                      ? 'bg-blue-700 text-white hover:bg-blue-800'
                      : 'bg-slate-900 text-white hover:bg-slate-800'
                  }`}
                >
                  Pilih {variant.label.split(' ')[0]}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
