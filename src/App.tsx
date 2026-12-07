import { useEffect, useMemo, useState } from 'react';
import { CatalogSection, type SortOption } from './components/CatalogSection';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { GuideFaqSection } from './components/GuideFaqSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { NewsletterSection } from './components/NewsletterSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { TestimonialsSection } from './components/TestimonialsSection';
import { UploaderSpotlightSection } from './components/UploaderSpotlightSection';
import { ClientAreaPortal } from './components/client-area/ClientAreaPortal';
import { DEFAULT_CLIENT_LICENSES } from './data/clientDefaults';
import { PRODUCTS } from './data/catalog';
import type {
  AppView,
  CartItem,
  ClientLicense,
  ClientTab,
  OrderReceipt,
  ProductCategory,
  ProductSubCategory,
  ProductVariant,
  VirtualProduct,
} from './types/store';

const STORAGE_KEY = 'kpt_project_cart_v1';
const ORDERS_STORAGE_KEY = 'kpt_project_orders_v1';
const LICENSES_STORAGE_KEY = 'kpt_project_client_licenses_v1';
const WISHLIST_STORAGE_KEY = 'kpt_project_wishlist_v1';

interface ToastState {
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

export default function App() {
  const [appView, setAppView] = useState<AppView>('storefront');
  const [clientTab, setClientTab] = useState<ClientTab>('dashboard');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('Semua');
  const [selectedSubCategory, setSelectedSubCategory] = useState<ProductSubCategory | 'Semua'>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [inspectedProduct, setInspectedProduct] = useState<VirtualProduct | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [orderHistory, setOrderHistory] = useState<OrderReceipt[]>(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as OrderReceipt[]) : [];
    } catch {
      return [];
    }
  });

  const [licenses, setLicenses] = useState<ClientLicense[]>(() => {
    try {
      const saved = localStorage.getItem(LICENSES_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as ClientLicense[]) : DEFAULT_CLIENT_LICENSES;
    } catch {
      return DEFAULT_CLIENT_LICENSES;
    }
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orderHistory));
    } catch {
      // Ignore storage quota errors
    }
  }, [orderHistory]);

  useEffect(() => {
    try {
      localStorage.setItem(LICENSES_STORAGE_KEY, JSON.stringify(licenses));
    } catch {
      // Ignore storage quota errors
    }
  }, [licenses]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const verifyingOrders = orderHistory.filter((o) => o.status === 'payment_verified');
    if (verifyingOrders.length === 0) return;
    const timer = window.setTimeout(() => {
      for (const order of verifyingOrders) {
        handleOrderStatusChange(order.orderNumber, 'paid');
      }
    }, 1800);
    return () => window.clearTimeout(timer);
  }, [orderHistory]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'Semua' || product.category === selectedCategory;
      const matchesSubCategory =
        selectedSubCategory === 'Semua' || product.subCategory === selectedSubCategory;
      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.summary.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.subCategory.toLowerCase().includes(query) ||
        product.platform.toLowerCase().includes(query);
      return matchesCategory && matchesSubCategory && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort(
        (a, b) =>
          (a.variants[0].promoPrice ?? a.variants[0].normalPrice) -
          (b.variants[0].promoPrice ?? b.variants[0].normalPrice)
      );
    }
    if (sortBy === 'price-desc') {
      return [...list].sort(
        (a, b) =>
          (b.variants[0].promoPrice ?? b.variants[0].normalPrice) -
          (a.variants[0].promoPrice ?? a.variants[0].normalPrice)
      );
    }
    return list;
  }, [selectedCategory, selectedSubCategory, searchQuery, sortBy]);

  const handleAddToCart = (
    product: VirtualProduct,
    variant: ProductVariant,
    openDrawer = false
  ) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.variantId === variant.id);
      if (existing) {
        return prev.map((item) =>
          item.variantId === variant.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          variantId: variant.id,
          productName: product.name,
          variantLabel: variant.label,
          category: product.category,
          unitPrice: variant.promoPrice ?? variant.normalPrice,
          normalPrice: variant.normalPrice,
          promoEligible: Boolean(product.promoCodeEligible),
          quantity: 1,
          imageUrl: product.imageUrl,
          visualPreset: product.visualPreset,
        },
      ];
    });

    if (openDrawer) {
      setIsCartOpen(true);
    } else {
      setToast({
        message: `${product.name} (${variant.label}) ditambahkan ke keranjang`,
        actionLabel: 'Lihat Keranjang',
        onAction: () => setIsCartOpen(true),
      });
    }
  };

  const handleToggleWishlist = (product: VirtualProduct) => {
    const exists = wishlistIds.includes(product.id);
    setWishlistIds((prev) =>
      exists ? prev.filter((id) => id !== product.id) : [product.id, ...prev]
    );
    if (exists) {
      setToast({ message: `${product.name} dihapus dari Wishlist` });
    } else {
      setToast({
        message: `${product.name} disimpan ke Wishlist`,
        actionLabel: 'Lihat Wishlist',
        onAction: () => handleOpenClientArea('wishlist'),
      });
    }
  };

  const handleQuickAdd = (product: VirtualProduct) => {
    handleAddToCart(product, product.variants[0], false);
  };

  const handleUpdateQty = (variantId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.variantId === variantId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (variantId: string) => {
    setCartItems((prev) => prev.filter((item) => item.variantId !== variantId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleOrderCreated = (newOrder: OrderReceipt) => {
    setOrderHistory((prev) => [newOrder, ...prev]);
  };

  const handleOrderStatusChange = (
    orderNumber: string,
    status: OrderReceipt['status']
  ) => {
    const targetOrder = orderHistory.find((o) => o.orderNumber === orderNumber);
    setOrderHistory((prev) =>
      prev.map((order) =>
        order.orderNumber === orderNumber ? { ...order, status } : order
      )
    );

    if (status === 'paid' && targetOrder) {
      const newLicenses: ClientLicense[] = [];
      for (const item of targetOrder.items) {
        if (item.productId === 'kpt-uploader') {
          const maxDevices = item.variantId.includes('team')
            ? 5
            : item.variantId.includes('studio')
              ? 3
              : 1;
          const randSeg = () => Math.random().toString(36).substring(2, 6).toUpperCase();
          newLicenses.push({
            id: `lic-${orderNumber}-${item.variantId}`,
            productName: item.productName,
            planName: `${item.variantLabel} · Lifetime`,
            licenseKey: `KPT-UP-${randSeg()}-${randSeg()}-${randSeg()}-${randSeg()}`,
            purchasedAt: new Date().toLocaleDateString('id-ID', {
              day: '2-digit',
              month: 'short',
              year: 'numeric',
            }),
            expiryLabel: 'Seumur Hidup',
            status: 'active',
            maxDevices,
            devices: [],
          });
        }
      }
      if (newLicenses.length > 0) {
        setLicenses((prev) => {
          const existingIds = new Set(prev.map((l) => l.id));
          const unique = newLicenses.filter((l) => !existingIds.has(l.id));
          return unique.length > 0 ? [...unique, ...prev] : prev;
        });
      }
    }
  };

  const handleUnbindDevice = (licenseId: string, deviceId: string) => {
    setLicenses((prev) =>
      prev.map((lic) =>
        lic.id === licenseId
          ? { ...lic, devices: lic.devices.filter((d) => d.id !== deviceId) }
          : lic
      )
    );
  };

  const handleOpenClientArea = (tab: ClientTab = 'dashboard') => {
    setClientTab(tab);
    setAppView('client-area');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToStorefront = (scrollToId?: string) => {
    setAppView('storefront');
    if (scrollToId) {
      window.setTimeout(() => scrollToSection(scrollToId), 50);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleReorder = (itemsToRestore: CartItem[]) => {
    setCartItems((prev) => {
      const next = [...prev];
      for (const incoming of itemsToRestore) {
        const existingIndex = next.findIndex((i) => i.variantId === incoming.variantId);
        if (existingIndex >= 0) {
          next[existingIndex] = {
            ...next[existingIndex],
            quantity: next[existingIndex].quantity + incoming.quantity,
          };
        } else {
          next.push({ ...incoming });
        }
      }
      return next;
    });
    setIsCartOpen(true);
  };

  const handleClearOrderHistory = () => {
    setOrderHistory([]);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectCategory = (
    category: ProductCategory,
    subCategory: ProductSubCategory | 'Semua' = 'Semua'
  ) => {
    setSelectedCategory(category);
    setSelectedSubCategory(subCategory);
  };

  const handleSelectCategoryAndScroll = (
    category: ProductCategory,
    subCategory: ProductSubCategory | 'Semua' = 'Semua'
  ) => {
    handleSelectCategory(category, subCategory);
    scrollToSection('katalog');
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  if (appView === 'client-area') {
    return (
      <>
        <ClientAreaPortal
          initialTab={clientTab}
          onBackToStorefront={handleBackToStorefront}
          orders={orderHistory}
          licenses={licenses}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
          onUnbindDevice={handleUnbindDevice}
          onMarkOrderPaid={(orderNumber) => handleOrderStatusChange(orderNumber, 'paid')}
          onVerifyOrder={(orderNumber) =>
            handleOrderStatusChange(orderNumber, 'payment_verified')
          }
          onReorder={handleReorder}
          onClearHistory={handleClearOrderHistory}
        />
        <CartDrawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          items={cartItems}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
          onOrderCreated={handleOrderCreated}
          onOrderStatusChange={handleOrderStatusChange}
          onOpenHistory={() => {
            setIsCartOpen(false);
            setClientTab('orders');
          }}
          orderHistoryCount={orderHistory.length}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenClientArea={() => handleOpenClientArea('dashboard')}
        onSelectCategoryAndScroll={handleSelectCategoryAndScroll}
      />

      <main>
        <HeroSection
          onBrowseCatalog={() => scrollToSection('katalog')}
          onExploreUploader={() => scrollToSection('uploader')}
          onOpenHistory={() => handleOpenClientArea('orders')}
          orderCount={orderHistory.length}
        />

        <CatalogSection
          products={filteredProducts}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          selectedCategory={selectedCategory}
          onSelectCategory={handleSelectCategory}
          selectedSubCategory={selectedSubCategory}
          onSelectSubCategory={setSelectedSubCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onInspectProduct={setInspectedProduct}
          onQuickAdd={handleQuickAdd}
          onResetFilters={() => {
            setSelectedCategory('Semua');
            setSelectedSubCategory('Semua');
            setSearchQuery('');
            setSortBy('featured');
          }}
        />

        <UploaderSpotlightSection
          onSelectPlan={(product, variant) => handleAddToCart(product, variant, true)}
        />

        <TestimonialsSection
          onInspectProductId={(productId) => {
            const found = PRODUCTS.find((p) => p.id === productId);
            if (found) setInspectedProduct(found);
          }}
        />

        <GuideFaqSection />

        <NewsletterSection />
      </main>

      <Footer
        onSelectCategoryAndScroll={handleSelectCategoryAndScroll}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenHistory={() => handleOpenClientArea('orders')}
        onOpenClientArea={() => handleOpenClientArea('dashboard')}
      />

      <ProductDetailModal
        product={inspectedProduct}
        isWishlisted={Boolean(inspectedProduct && wishlistIds.includes(inspectedProduct.id))}
        onToggleWishlist={handleToggleWishlist}
        onClose={() => setInspectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onOrderCreated={handleOrderCreated}
        onOrderStatusChange={handleOrderStatusChange}
        onOpenHistory={() => handleOpenClientArea('orders')}
        orderHistoryCount={orderHistory.length}
      />

      {/* Subtle Toast Confirmation */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-900 px-4 py-3 text-xs font-medium text-white shadow-lg"
        >
          <span>{toast.message}</span>
          {toast.actionLabel && toast.onAction && (
            <button
              type="button"
              onClick={() => {
                const fn = toast.onAction;
                setToast(null);
                fn?.();
              }}
              className="font-semibold text-blue-300 underline underline-offset-2 hover:text-blue-200 cursor-pointer"
            >
              {toast.actionLabel}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
