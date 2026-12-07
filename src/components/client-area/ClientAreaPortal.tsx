import { useEffect, useState } from 'react';
import { PRODUCTS } from '../../data/catalog';
import {
  DEFAULT_BILLING_DETAILS,
  DEFAULT_CLIENT_API_KEYS,
  DEFAULT_CLIENT_PROFILE,
  DEFAULT_CLIENT_TICKETS,
  DEFAULT_CLIENT_WEBHOOKS,
} from '../../data/clientDefaults';
import type {
  BillingDetails,
  CartItem,
  ClientApiKey,
  ClientLicense,
  ClientProfile,
  ClientTab,
  ClientWebhook,
  OrderReceipt,
  ProductVariant,
  SupportTicket,
  VirtualProduct,
} from '../../types/store';
import { ClientAreaLayout } from './ClientAreaLayout';
import {
  BillingView,
  DeveloperView,
  ProfileSecurityView,
  SupportView,
} from './ClientAccountViews';
import {
  DashboardView,
  DownloadsView,
  LicensesView,
  OrdersView,
  WishlistView,
} from './ClientOverviewViews';
import { OrderTrackingView } from './OrderTrackingView';

const PROFILE_KEY = 'kpt_project_client_profile_v1';
const BILLING_KEY = 'kpt_project_client_billing_v1';
const TICKETS_KEY = 'kpt_project_client_tickets_v1';
const APIKEYS_KEY = 'kpt_project_client_apikeys_v1';
const WEBHOOKS_KEY = 'kpt_project_client_webhooks_v1';

interface ClientAreaPortalProps {
  initialTab?: ClientTab;
  onBackToStorefront: (scrollToId?: string) => void;
  orders: OrderReceipt[];
  licenses: ClientLicense[];
  wishlistIds: string[];
  onToggleWishlist: (product: VirtualProduct) => void;
  onAddToCart: (product: VirtualProduct, variant: ProductVariant, openDrawer?: boolean) => void;
  onUnbindDevice: (licenseId: string, deviceId: string) => void;
  onMarkOrderPaid: (orderNumber: string) => void;
  onVerifyOrder: (orderNumber: string) => void;
  onReorder: (items: CartItem[]) => void;
  onClearHistory: () => void;
}

export function ClientAreaPortal({
  initialTab = 'dashboard',
  onBackToStorefront,
  orders,
  licenses,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
  onUnbindDevice,
  onMarkOrderPaid,
  onVerifyOrder,
  onReorder,
  onClearHistory,
}: ClientAreaPortalProps) {
  const [activeTab, setActiveTab] = useState<ClientTab>(initialTab);
  const [trackedOrderNumber, setTrackedOrderNumber] = useState<string>('');

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const [profile, setProfile] = useState<ClientProfile>(() => {
    try {
      const saved = localStorage.getItem(PROFILE_KEY);
      return saved ? (JSON.parse(saved) as ClientProfile) : DEFAULT_CLIENT_PROFILE;
    } catch {
      return DEFAULT_CLIENT_PROFILE;
    }
  });

  const [billing, setBilling] = useState<BillingDetails>(() => {
    try {
      const saved = localStorage.getItem(BILLING_KEY);
      return saved ? (JSON.parse(saved) as BillingDetails) : DEFAULT_BILLING_DETAILS;
    } catch {
      return DEFAULT_BILLING_DETAILS;
    }
  });

  const [tickets, setTickets] = useState<SupportTicket[]>(() => {
    try {
      const saved = localStorage.getItem(TICKETS_KEY);
      return saved ? (JSON.parse(saved) as SupportTicket[]) : DEFAULT_CLIENT_TICKETS;
    } catch {
      return DEFAULT_CLIENT_TICKETS;
    }
  });

  const [apiKeys, setApiKeys] = useState<ClientApiKey[]>(() => {
    try {
      const saved = localStorage.getItem(APIKEYS_KEY);
      return saved ? (JSON.parse(saved) as ClientApiKey[]) : DEFAULT_CLIENT_API_KEYS;
    } catch {
      return DEFAULT_CLIENT_API_KEYS;
    }
  });

  const [webhooks, setWebhooks] = useState<ClientWebhook[]>(() => {
    try {
      const saved = localStorage.getItem(WEBHOOKS_KEY);
      return saved ? (JSON.parse(saved) as ClientWebhook[]) : DEFAULT_CLIENT_WEBHOOKS;
    } catch {
      return DEFAULT_CLIENT_WEBHOOKS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage quota errors
    }
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem(BILLING_KEY, JSON.stringify(billing));
    } catch {
      // Ignore storage quota errors
    }
  }, [billing]);

  useEffect(() => {
    try {
      localStorage.setItem(TICKETS_KEY, JSON.stringify(tickets));
    } catch {
      // Ignore storage quota errors
    }
  }, [tickets]);

  useEffect(() => {
    try {
      localStorage.setItem(APIKEYS_KEY, JSON.stringify(apiKeys));
    } catch {
      // Ignore storage quota errors
    }
  }, [apiKeys]);

  useEffect(() => {
    try {
      localStorage.setItem(WEBHOOKS_KEY, JSON.stringify(webhooks));
    } catch {
      // Ignore storage quota errors
    }
  }, [webhooks]);

  const openTicketCount = tickets.filter((t) => t.status === 'open').length;

  const handleCreateApiKey = (label: string) => {
    const rand = Math.random().toString(16).slice(2, 6);
    const tail = Math.random().toString(16).slice(2, 6);
    setApiKeys((prev) => [
      {
        id: `key-${Date.now()}`,
        label,
        prefix: `kpt_live_${rand}••••••••${tail}`,
        createdAt: new Date().toLocaleDateString('id-ID'),
        lastUsed: 'Baru dibuat',
        status: 'active',
      },
      ...prev,
    ]);
  };

  const handleRevokeApiKey = (id: string) => {
    setApiKeys((prev) =>
      prev.map((k) => (k.id === id ? { ...k, status: 'revoked' } : k))
    );
  };

  const handleAddWebhook = (url: string, events: string) => {
    setWebhooks((prev) => [
      {
        id: `wh-${Date.now()}`,
        url,
        events,
        status: 'active',
        lastStatus: 'Siap menerima event',
      },
      ...prev,
    ]);
  };

  const handleToggleWebhook = (id: string) => {
    setWebhooks((prev) =>
      prev.map((w) =>
        w.id === id ? { ...w, status: w.status === 'active' ? 'paused' : 'active' } : w
      )
    );
  };

  const wishlistProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <ClientAreaLayout
      activeTab={activeTab}
      onSelectTab={setActiveTab}
      onBackToStorefront={onBackToStorefront}
      profile={profile}
      orders={orders}
      licenseCount={licenses.filter((l) => l.status === 'active').length}
      orderCount={orders.length}
      wishlistCount={wishlistProducts.length}
      openTicketCount={openTicketCount}
      onTrackOrder={(orderNumber) => {
        setTrackedOrderNumber(orderNumber);
        setActiveTab('tracking');
      }}
    >
      {activeTab === 'dashboard' && (
        <DashboardView
          profile={profile}
          licenses={licenses}
          orders={orders}
          openTicketCount={openTicketCount}
          onSelectTab={setActiveTab}
          onAddLicense={() => onBackToStorefront('uploader')}
          onUnbindDevice={onUnbindDevice}
        />
      )}

      {activeTab === 'orders' && (
        <OrdersView
          orders={orders}
          onMarkAsPaid={onMarkOrderPaid}
          onReorder={onReorder}
          onClearHistory={onClearHistory}
          onTrackOrder={(orderNumber) => {
            setTrackedOrderNumber(orderNumber);
            setActiveTab('tracking');
          }}
          onBrowseCatalog={() => onBackToStorefront('katalog')}
        />
      )}

      {activeTab === 'tracking' && (
        <OrderTrackingView
          orders={orders}
          initialOrderNumber={trackedOrderNumber}
          onVerifyPayment={onVerifyOrder}
          onSelectTab={setActiveTab}
          onBrowseCatalog={() => onBackToStorefront('katalog')}
        />
      )}

      {activeTab === 'wishlist' && (
        <WishlistView
          products={wishlistProducts}
          onRemoveWishlist={onToggleWishlist}
          onAddToCart={onAddToCart}
          onBrowseCatalog={() => onBackToStorefront('katalog')}
        />
      )}

      {activeTab === 'licenses' && (
        <LicensesView
          licenses={licenses}
          onUnbindDevice={onUnbindDevice}
          onGoDownloads={() => setActiveTab('downloads')}
        />
      )}

      {activeTab === 'downloads' && <DownloadsView />}

      {activeTab === 'billing' && (
        <BillingView orders={orders} billing={billing} onSaveBilling={setBilling} />
      )}

      {activeTab === 'support' && (
        <SupportView
          tickets={tickets}
          onCreateTicket={(ticket) => setTickets((prev) => [ticket, ...prev])}
          onCloseTicket={(id) =>
            setTickets((prev) =>
              prev.map((t) => (t.id === id ? { ...t, status: 'closed' } : t))
            )
          }
          onGoGuide={() => onBackToStorefront('panduan')}
        />
      )}

      {(activeTab === 'api-keys' || activeTab === 'webhooks') && (
        <DeveloperView
          mode={activeTab}
          apiKeys={apiKeys}
          webhooks={webhooks}
          onCreateApiKey={handleCreateApiKey}
          onRevokeApiKey={handleRevokeApiKey}
          onAddWebhook={handleAddWebhook}
          onToggleWebhook={handleToggleWebhook}
        />
      )}

      {activeTab === 'profile' && (
        <ProfileSecurityView profile={profile} onUpdateProfile={setProfile} />
      )}
    </ClientAreaLayout>
  );
}
