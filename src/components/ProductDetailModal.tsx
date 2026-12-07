import { useEffect, useState } from 'react';
import { Check, Heart, ShieldCheck, X } from 'lucide-react';
import { formatIDR } from '../data/catalog';
import type { ProductVariant, VirtualProduct } from '../types/store';
import { ProductVisual } from './ProductVisual';

interface ProductDetailModalProps {
  product: VirtualProduct | null;
  isWishlisted: boolean;
  onToggleWishlist: (product: VirtualProduct) => void;
  onClose: () => void;
  onAddToCart: (product: VirtualProduct, variant: ProductVariant, openDrawer?: boolean) => void;
}

export function ProductDetailModal({
  product,
  isWishlisted,
  onToggleWishlist,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');

  useEffect(() => {
    if (product) {
      setSelectedVariantId(product.variants[0]?.id ?? '');
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const effectivePrice = activeVariant.promoPrice ?? activeVariant.normalPrice;
  const hasDiscount = Boolean(
    activeVariant.promoPrice && activeVariant.promoPrice < activeVariant.normalPrice
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white/95 px-6 py-4 backdrop-blur-xs">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="font-medium text-slate-800">{product.category}</span>
            <span aria-hidden="true">·</span>
            <span>{product.platform}</span>
            <span aria-hidden="true">·</span>
            <span>{product.deliveryType}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleWishlist(product)}
              aria-pressed={isWishlisted}
              aria-label={isWishlisted ? 'Hapus dari Wishlist' : 'Simpan ke Wishlist'}
              className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                isWishlisted
                  ? 'border-rose-200 bg-rose-50 text-rose-700'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700'
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${isWishlisted ? 'fill-rose-600 text-rose-600' : ''}`} />
              <span>{isWishlisted ? 'Tersimpan' : 'Wishlist'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup detail produk"
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 p-6 lg:grid-cols-12">
          {/* Left: Product Visual + Technical Specs */}
          <div className="space-y-6 lg:col-span-5">
            <ProductVisual
              name={product.name}
              imageUrl={product.imageUrl}
              visualPreset={product.visualPreset}
              className="aspect-[4/3] w-full rounded-xl border border-slate-200"
            />

            <dl className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-slate-50 px-4">
              {product.specs.map((spec) => (
                <div key={spec.label} className="py-3 text-xs">
                  <dt className="font-medium text-slate-500">{spec.label}</dt>
                  <dd className="mt-0.5 font-medium text-slate-900">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right: Contiguous Purchase Module */}
          <div className="flex flex-col lg:col-span-7">
            <h2 id="pdp-title" className="font-display text-2xl font-bold text-slate-900">
              {product.name}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{product.description}</p>

            {/* Variant Selector */}
            <div className="mt-6">
              <p className="text-xs font-semibold text-slate-900">Pilih Paket / Varian</p>
              <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {product.variants.map((variant) => {
                  const selected = variant.id === activeVariant.id;
                  const vPrice = variant.promoPrice ?? variant.normalPrice;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`rounded-lg border p-3.5 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
                        selected
                          ? 'border-blue-700 bg-blue-50/40'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-slate-900">{variant.label}</span>
                        <span className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                          {formatIDR(vPrice)}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-500">{variant.capacityNote}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Variant Included Features */}
            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <p className="text-xs font-semibold text-slate-900">Termasuk dalam paket ini:</p>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {activeVariant.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Price & Primary Actions */}
            <div className="mt-6 border-t border-slate-200 pt-5">
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <p className="text-xs text-slate-500">Total Harga Paket</p>
                  <div className="mt-0.5 flex items-baseline gap-2.5">
                    <span className="font-mono text-2xl font-bold text-slate-900 tabular-nums">
                      {formatIDR(effectivePrice)}
                    </span>
                    {hasDiscount && (
                      <span className="font-mono text-sm text-slate-400 line-through tabular-nums">
                        {formatIDR(activeVariant.normalPrice)}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-slate-600">
                  <ShieldCheck className="h-4 w-4 text-blue-700" />
                  <span>Garansi 7 Hari Uang Kembali</span>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(product, activeVariant, false);
                    onClose();
                  }}
                  className="min-h-[44px] flex-1 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 cursor-pointer"
                >
                  Tambah ke Keranjang
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(product, activeVariant, true);
                    onClose();
                  }}
                  className="min-h-[44px] flex-1 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-800 cursor-pointer"
                >
                  Beli Sekarang
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
