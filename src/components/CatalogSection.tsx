import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { ArrowUpRight, Heart, Plus, Search, X } from 'lucide-react';
import { CATEGORY_STRUCTURE, PRODUCTS, formatIDR } from '../data/catalog';
import type { ProductCategory, ProductSubCategory, VirtualProduct } from '../types/store';
import { ProductVisual } from './ProductVisual';

export type SortOption = 'featured' | 'price-asc' | 'price-desc';

interface CatalogSectionProps {
  products: VirtualProduct[];
  wishlistIds: string[];
  onToggleWishlist: (product: VirtualProduct) => void;
  selectedCategory: ProductCategory;
  onSelectCategory: (cat: ProductCategory) => void;
  selectedSubCategory: ProductSubCategory | 'Semua';
  onSelectSubCategory: (sub: ProductSubCategory | 'Semua') => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  onInspectProduct: (product: VirtualProduct) => void;
  onQuickAdd: (product: VirtualProduct) => void;
  onResetFilters: () => void;
}

const CATEGORIES: ProductCategory[] = ['Semua', 'OTP', 'Akun', 'Software'];

export function CatalogSection({
  products,
  wishlistIds,
  onToggleWishlist,
  selectedCategory,
  onSelectCategory,
  selectedSubCategory,
  onSelectSubCategory,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  onInspectProduct,
  onQuickAdd,
  onResetFilters,
}: CatalogSectionProps) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const searchBoxRef = useRef<HTMLDivElement>(null);

  const suggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.subCategory.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [searchQuery]);

  useEffect(() => {
    setHighlightedIndex(-1);
  }, [searchQuery]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleSelectSuggestion = (item: VirtualProduct) => {
    onSelectCategory('Semua');
    onSearchChange(item.name);
    setIsSearchOpen(false);
    setHighlightedIndex(-1);
    onInspectProduct(item);
  };

  const handleSearchKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (!isSearchOpen || suggestions.length === 0) {
      if (e.key === 'Escape') setIsSearchOpen(false);
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev + 1) % suggestions.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev <= 0 ? suggestions.length - 1 : prev - 1));
    } else if (e.key === 'Enter' && highlightedIndex >= 0) {
      e.preventDefault();
      handleSelectSuggestion(suggestions[highlightedIndex]);
    } else if (e.key === 'Escape') {
      setIsSearchOpen(false);
    }
  };

  const availableSubCategories: ProductSubCategory[] =
    selectedCategory === 'Semua'
      ? [
          ...CATEGORY_STRUCTURE.OTP,
          ...CATEGORY_STRUCTURE.Akun,
          ...CATEGORY_STRUCTURE.Software,
        ]
      : CATEGORY_STRUCTURE[selectedCategory];

  const showSuggestions = isSearchOpen && searchQuery.trim().length > 0;

  return (
    <section id="katalog" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
      {/* Section Header */}
      <div className="flex flex-col gap-6 border-b border-slate-200 pb-7 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-medium text-blue-700">Katalog Produk Digital</p>
          <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Kategori OTP, Akun Siap Pakai &amp; Software
          </h2>
        </div>

        {/* Intuitive Live Search + Sort */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div ref={searchBoxRef} className="relative flex-1 sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onFocus={() => setIsSearchOpen(true)}
              onChange={(e) => {
                onSearchChange(e.target.value);
                setIsSearchOpen(true);
              }}
              onKeyDown={handleSearchKeyDown}
              placeholder="Cari OTP, Akun FB, TikTok, AI..."
              aria-label="Cari produk virtual"
              aria-autocomplete="list"
              aria-expanded={showSuggestions}
              aria-controls="catalog-search-suggestions"
              className="min-h-[40px] w-full rounded-lg border border-slate-300 bg-white pl-9 pr-8 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  onSearchChange('');
                  setIsSearchOpen(false);
                }}
                aria-label="Hapus pencarian"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}

            {/* Real-time Live Search Suggestion List */}
            {showSuggestions && (
              <div
                id="catalog-search-suggestions"
                role="listbox"
                aria-label="Saran pencarian produk"
                className="absolute left-0 right-0 top-full z-30 mt-1.5 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg"
              >
                {suggestions.length === 0 ? (
                  <p className="px-3.5 py-3 text-xs text-slate-500">
                    Tidak ada produk yang cocok untuk &ldquo;{searchQuery.trim()}&rdquo;.
                  </p>
                ) : (
                  <ul className="divide-y divide-slate-100">
                    {suggestions.map((item, idx) => {
                      const basePrice = item.variants[0].promoPrice ?? item.variants[0].normalPrice;
                      const isHighlighted = idx === highlightedIndex;
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            role="option"
                            aria-selected={isHighlighted}
                            onClick={() => handleSelectSuggestion(item)}
                            onMouseEnter={() => setHighlightedIndex(idx)}
                            className={`flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                              isHighlighted ? 'bg-slate-50' : 'hover:bg-slate-50'
                            }`}
                          >
                            <div className="min-w-0">
                              <p className="truncate text-sm font-medium text-slate-900">
                                {item.name}
                              </p>
                              <p className="truncate text-[11px] text-slate-500">
                                {item.category} <span aria-hidden="true">·</span> {item.subCategory}
                              </p>
                            </div>
                            <span className="font-mono text-xs font-semibold text-blue-700 tabular-nums shrink-0">
                              {formatIDR(basePrice)}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            )}
          </div>

          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            aria-label="Urutkan produk"
            className="min-h-[40px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20 cursor-pointer"
          >
            <option value="featured">Urutan: Unggulan</option>
            <option value="price-asc">Harga: Terendah</option>
            <option value="price-desc">Harga: Tertinggi</option>
          </select>
        </div>
      </div>

      {/* Category Segmented Controls */}
      <div className="mt-6 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter kategori utama produk"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => onSelectCategory(category)}
                  className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-slate-500 tabular-nums">
            Menampilkan <strong className="font-semibold text-slate-800">{products.length}</strong> produk tersedia
          </p>
        </div>

        {/* Sub-Category Interactive Filter Row */}
        <div
          role="tablist"
          aria-label="Filter sub-produk"
          className="flex flex-wrap items-center gap-1.5 border-b border-slate-100 pb-3"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedSubCategory === 'Semua'}
            onClick={() => onSelectSubCategory('Semua')}
            className={`min-h-[32px] rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedSubCategory === 'Semua'
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            Semua Sub-Produk
          </button>
          {availableSubCategories.map((sub) => {
            const active = selectedSubCategory === sub;
            return (
              <button
                key={sub}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectSubCategory(sub)}
                className={`min-h-[32px] rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-blue-700 text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {sub}
              </button>
            );
          })}
        </div>
      </div>

      {/* Product Grid or Empty State */}
      {products.length === 0 ? (
        <div className="mt-10 rounded-xl border border-slate-200 bg-slate-50 px-6 py-12 text-center">
          <p className="font-display text-base font-semibold text-slate-900">
            Tidak ada produk yang cocok dengan filter Anda
          </p>
          <p className="mt-1.5 text-sm text-slate-600">
            Coba gunakan kata kunci lain atau tampilkan semua kategori produk digital.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-5 inline-flex min-h-[40px] items-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100 cursor-pointer"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => {
            const baseVariant = product.variants[0];
            const effectivePrice = baseVariant.promoPrice ?? baseVariant.normalPrice;
            const hasDiscount = Boolean(baseVariant.promoPrice && baseVariant.promoPrice < baseVariant.normalPrice);

            const isWishlisted = wishlistIds.includes(product.id);

            return (
              <article
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:border-slate-300"
              >
                <button
                  type="button"
                  onClick={() => onInspectProduct(product)}
                  className="block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-700"
                  aria-label={`Lihat detail ${product.name}`}
                >
                  <ProductVisual
                    name={product.name}
                    imageUrl={product.imageUrl}
                    visualPreset={product.visualPreset}
                    className="aspect-[4/3] w-full border-b border-slate-200"
                  />
                </button>

                <div className="flex flex-1 flex-col p-5">
                  {/* Quiet Unboxed Metadata + Wishlist Heart Button */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 min-w-0">
                      <span className="font-medium text-slate-700">{product.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{product.subCategory}</span>
                      {product.highlightNote && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-blue-700 font-medium">{product.highlightNote}</span>
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product)}
                      aria-pressed={isWishlisted}
                      aria-label={
                        isWishlisted
                          ? `Hapus ${product.name} dari Wishlist`
                          : `Simpan ${product.name} ke Wishlist`
                      }
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
                        isWishlisted
                          ? 'border-rose-200 bg-rose-50 text-rose-600'
                          : 'border-slate-200 bg-white text-slate-400 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600'
                      }`}
                    >
                      <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-rose-600' : ''}`} />
                    </button>
                  </div>

                  <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-slate-900">
                    <button
                      type="button"
                      onClick={() => onInspectProduct(product)}
                      className="text-left hover:text-blue-700 transition-colors cursor-pointer"
                    >
                      {product.name}
                    </button>
                  </h3>

                  <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-600">
                    {product.summary}
                  </p>

                  {/* Price & Actions pinned to card bottom */}
                  <div className="mt-auto pt-5 flex items-end justify-between gap-3 border-t border-slate-100">
                    <div>
                      <p className="text-[11px] text-slate-500">
                        {product.variants.length > 1 ? `Mulai dari · ${product.variants.length} paket` : baseVariant.label}
                      </p>
                      <div className="mt-0.5 flex items-baseline gap-2">
                        <span className="font-mono text-base font-semibold text-slate-900 tabular-nums">
                          {formatIDR(effectivePrice)}
                        </span>
                        {hasDiscount && (
                          <span className="font-mono text-xs text-slate-400 line-through tabular-nums">
                            {formatIDR(baseVariant.normalPrice)}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onInspectProduct(product)}
                        className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                      >
                        <span>Detail</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onQuickAdd(product)}
                        className="inline-flex min-h-[38px] items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                        aria-label={`Tambah ${product.name} ke keranjang`}
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Tambah</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
