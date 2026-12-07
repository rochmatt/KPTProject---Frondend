import { useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Copy,
  Download,
  Heart,
  KeyRound,
  Laptop,
  Plus,
  Receipt,
  RotateCcw,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { CLIENT_DOWNLOADS } from '../../data/clientDefaults';
import { formatIDR } from '../../data/catalog';
import type {
  CartItem,
  ClientLicense,
  ClientProfile,
  ClientTab,
  OrderReceipt,
  ProductVariant,
  VirtualProduct,
} from '../../types/store';
import { ProductVisual } from '../ProductVisual';

interface DashboardViewProps {
  profile: ClientProfile;
  licenses: ClientLicense[];
  orders: OrderReceipt[];
  openTicketCount: number;
  onSelectTab: (tab: ClientTab) => void;
  onAddLicense: () => void;
  onUnbindDevice: (licenseId: string, deviceId: string) => void;
}

export function DashboardView({
  profile,
  licenses,
  orders,
  openTicketCount,
  onSelectTab,
  onAddLicense,
  onUnbindDevice,
}: DashboardViewProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [managingLicenseId, setManagingLicenseId] = useState<string | null>(null);

  const activeLicenses = licenses.filter((l) => l.status === 'active');
  const boundCount = activeLicenses.reduce((sum, l) => sum + l.devices.length, 0);
  const totalCapacity = activeLicenses.reduce((sum, l) => sum + l.maxDevices, 0);
  const firstName = profile.fullName.split(' ')[0] || 'Klien';

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1800);
  };

  const managedLicense = licenses.find((l) => l.id === managingLicenseId) ?? null;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Selamat datang, {firstName}
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Ringkasan lisensi aktif, perangkat terikat, dan status akun KPT Project Anda hari ini.
        </p>
      </div>

      {/* 4-Column KPI Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Lisensi Aktif</p>
          <p className="mt-2 font-display text-2xl font-bold text-slate-900 tabular-nums">
            {activeLicenses.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">Terdaftar pada akun Anda</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Perangkat Terikat</p>
          <p className="mt-2 font-display text-2xl font-bold text-slate-900 tabular-nums">
            {boundCount} / {totalCapacity}
          </p>
          <p className="mt-1 text-xs text-slate-500 tabular-nums">
            {Math.max(0, totalCapacity - boundCount)} slot perangkat tersedia
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Masa Berlaku</p>
          <p className="mt-2 font-display text-2xl font-bold text-slate-900">Seumur Hidup</p>
          <p className="mt-1 text-xs text-slate-500">Tanpa tagihan bulanan</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Tiket Terbuka</p>
          <p className="mt-2 font-display text-2xl font-bold text-slate-900 tabular-nums">
            {openTicketCount}
          </p>
          <p className="mt-1 text-xs text-slate-500">Balasan tim dukungan di sini</p>
        </div>
      </div>

      {/* Your Licenses Card */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-base font-semibold text-slate-900">Lisensi Anda</h2>
            <p className="text-xs text-slate-500">
              Seluruh perangkat lunak yang terhubung dengan akun ini.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectTab('licenses')}
            className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <span>Lihat semua</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {licenses.slice(0, 1).map((lic) => {
            const pct = lic.maxDevices > 0 ? Math.min(100, (lic.devices.length / lic.maxDevices) * 100) : 0;
            return (
              <div key={lic.id} className="rounded-xl border border-slate-200 bg-slate-50/40 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-sm font-semibold text-slate-900">
                      {lic.productName} — {lic.planName}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
                      Dibeli {lic.purchasedAt} · {lic.expiryLabel}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Aktif</span>
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2">
                  <code className="font-mono text-xs text-slate-800 truncate">{lic.licenseKey}</code>
                  <button
                    type="button"
                    onClick={() => handleCopy(lic.id, lic.licenseKey)}
                    aria-label="Salin kunci lisensi"
                    className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 hover:text-blue-800 shrink-0 cursor-pointer"
                  >
                    {copiedId === lic.id ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Salin</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs text-slate-600">
                    <span>Perangkat Terpasang</span>
                    <span className="font-mono tabular-nums">
                      {lic.devices.length} / {lic.maxDevices}
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-blue-700"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setManagingLicenseId(lic.id)}
                    className="min-h-[36px] rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50 cursor-pointer"
                  >
                    Kelola Perangkat
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectTab('downloads')}
                    className="min-h-[36px] rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50 cursor-pointer"
                  >
                    Unduh Installer
                  </button>
                </div>
              </div>
            );
          })}

          <button
            type="button"
            onClick={onAddLicense}
            className="flex min-h-[200px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50/50 p-6 text-center transition-colors hover:border-blue-700 hover:bg-blue-50/30 cursor-pointer"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700">
              <Plus className="h-4 w-4" />
            </span>
            <span className="mt-3 font-display text-sm font-semibold text-slate-900">
              Tambah Lisensi atau Akun Baru
            </span>
            <span className="mt-1 text-xs text-slate-500">
              Lihat paket KPT Uploader, Akun AI, atau OTP di katalog
            </span>
          </button>
        </div>
      </section>

      {/* Recent Purchase History Preview */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-base font-semibold text-slate-900">
              Riwayat Pembelian Terbaru
            </h2>
            <p className="text-xs text-slate-500">
              Transaksi terbaru yang tersimpan pada akun dan perangkat ini.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectTab('orders')}
            className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <span>Lihat semua ({orders.length})</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {orders.length === 0 ? (
          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-6 text-center">
            <p className="text-xs text-slate-600">
              Belum ada riwayat pembelian. Pesanan dari keranjang belanja akan muncul otomatis di sini.
            </p>
          </div>
        ) : (
          <ul className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-200">
            {orders.slice(0, 3).map((order) => {
              const isPaid = order.status === 'paid';
              const summaryTitle = order.items
                .map((i) => `${i.productName} (${i.variantLabel})`)
                .join(', ');
              return (
                <li
                  key={order.orderNumber}
                  className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="font-mono text-xs text-slate-500">
                      #{order.orderNumber} · {order.createdAt}
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-slate-900 truncate">
                      {summaryTitle}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-medium ${
                        isPaid ? 'text-emerald-700' : 'text-amber-700'
                      }`}
                    >
                      {isPaid ? (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      ) : (
                        <Clock className="h-3.5 w-3.5" />
                      )}
                      <span>{isPaid ? 'Lunas' : 'Menunggu'}</span>
                    </span>
                    <span className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                      {formatIDR(order.total)}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* Hardware Device Manager Modal inside Dashboard */}
      {managedLicense && (
        <DeviceManagerModal
          license={managedLicense}
          onClose={() => setManagingLicenseId(null)}
          onUnbind={(deviceId) => onUnbindDevice(managedLicense.id, deviceId)}
        />
      )}
    </div>
  );
}

interface OrdersViewProps {
  orders: OrderReceipt[];
  onMarkAsPaid: (orderNumber: string) => void;
  onReorder: (items: CartItem[]) => void;
  onClearHistory: () => void;
  onTrackOrder: (orderNumber: string) => void;
  onBrowseCatalog: () => void;
}

export function OrdersView({
  orders,
  onMarkAsPaid,
  onReorder,
  onClearHistory,
  onTrackOrder,
  onBrowseCatalog,
}: OrdersViewProps) {
  const [filter, setFilter] = useState<'all' | 'awaiting_payment' | 'paid'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedOrder, setExpandedOrder] = useState<string>(orders[0]?.orderNumber ?? '');
  const [confirmClear, setConfirmClear] = useState(false);

  const statusFiltered =
    filter === 'all' ? orders : orders.filter((o) => o.status === filter);

  const query = searchQuery.trim().toLowerCase();
  const filteredOrders = query
    ? statusFiltered.filter(
        (o) =>
          o.orderNumber.toLowerCase().includes(query) ||
          o.buyerName.toLowerCase().includes(query) ||
          o.paymentMethod.toLowerCase().includes(query) ||
          o.items.some(
            (i) =>
              i.productName.toLowerCase().includes(query) ||
              i.variantLabel.toLowerCase().includes(query) ||
              i.category.toLowerCase().includes(query)
          )
      )
    : statusFiltered;

  const awaitingCount = orders.filter((o) => o.status === 'awaiting_payment').length;
  const paidCount = orders.filter((o) => o.status === 'paid').length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
            Riwayat Pembelian
          </h1>
          <p className="mt-1 text-sm text-slate-600 tabular-nums">
            {orders.length} pesanan tersimpan di perangkat ini · Status pembayaran, invoice, dan akses produk.
          </p>
        </div>

        {orders.length > 0 && (
          <div className="shrink-0">
            {!confirmClear ? (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:border-red-200 hover:bg-red-50 hover:text-red-700 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Hapus Riwayat Lokal</span>
              </button>
            ) : (
              <div className="inline-flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs">
                <span className="font-medium text-red-800">Hapus semua?</span>
                <button
                  type="button"
                  onClick={() => {
                    onClearHistory();
                    setConfirmClear(false);
                  }}
                  className="font-semibold text-red-700 underline underline-offset-2 hover:text-red-900 cursor-pointer"
                >
                  Ya, Hapus
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  Batal
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Filter Tabs + Search Input */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
          {[
            { id: 'all' as const, label: `Semua (${orders.length})` },
            { id: 'awaiting_payment' as const, label: `Belum Dibayar (${awaitingCount})` },
            { id: 'paid' as const, label: `Lunas (${paidCount})` },
          ].map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`min-h-[34px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors tabular-nums cursor-pointer ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="relative sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nomor order atau produk..."
            aria-label="Cari riwayat pesanan"
            className="min-h-[36px] w-full rounded-lg border border-slate-300 bg-white pl-9 pr-8 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Hapus pencarian riwayat"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white px-6 py-12 text-center">
          <Receipt className="mx-auto mb-3 h-8 w-8 text-slate-300" />
          <p className="font-display text-base font-semibold text-slate-900">
            {orders.length === 0 ? 'Belum ada riwayat pembelian' : 'Belum ada pesanan pada status ini'}
          </p>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600">
            Setelah Anda menyelesaikan pesanan di keranjang, rincian invoice dan status aktivasi akan
            otomatis tersimpan di sini agar mudah diakses kembali.
          </p>
          <button
            type="button"
            onClick={onBrowseCatalog}
            className="mt-5 inline-flex min-h-[40px] items-center rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800 cursor-pointer"
          >
            Jelajahi Katalog Produk
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredOrders.map((order) => {
            const isPaid = order.status === 'paid';
            const isVerifying = order.status === 'payment_verified';
            const isExpanded = expandedOrder === order.orderNumber;
            const totalQty = order.items.reduce((sum, item) => sum + item.quantity, 0);
            const summaryTitle = order.items
              .map((i) => `${i.productName} (${i.variantLabel})`)
              .join(', ');

            return (
              <article
                key={order.orderNumber}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white"
              >
                <button
                  type="button"
                  onClick={() => setExpandedOrder(isExpanded ? '' : order.orderNumber)}
                  aria-expanded={isExpanded}
                  className="flex w-full flex-col gap-3 p-5 text-left transition-colors hover:bg-slate-50/70 sm:flex-row sm:items-center sm:justify-between cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-semibold text-slate-900">
                        #{order.orderNumber}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{order.createdAt}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{totalQty} item</span>
                    </div>
                    <p className="mt-1 font-display text-sm font-semibold text-slate-900 truncate">
                      {summaryTitle}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs font-medium">
                      {isPaid ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700 shrink-0" />
                          <span className="text-emerald-800">Lunas · Akses Terkirim</span>
                        </>
                      ) : isVerifying ? (
                        <>
                          <Clock className="h-3.5 w-3.5 text-blue-700 shrink-0" />
                          <span className="text-blue-800">Pembayaran Terverifikasi</span>
                        </>
                      ) : (
                        <>
                          <Clock className="h-3.5 w-3.5 text-amber-700 shrink-0" />
                          <span className="text-amber-800">Menunggu Pembayaran</span>
                        </>
                      )}
                      <span aria-hidden="true" className="text-slate-400">·</span>
                      <span className="text-slate-600">{order.paymentMethod}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-mono text-sm font-bold text-slate-900 tabular-nums">
                      {formatIDR(order.total)}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-slate-400 transition-transform duration-150 ${
                        isExpanded ? 'rotate-180 text-slate-700' : ''
                      }`}
                    />
                  </div>
                </button>

                {isExpanded && (
                  <div className="border-t border-slate-200 bg-slate-50/60 p-5 space-y-4">
                    {/* Buyer & Payment Details */}
                    <div className="grid grid-cols-1 gap-3 rounded-lg border border-slate-200 bg-white p-3.5 text-xs sm:grid-cols-2">
                      <div>
                        <p className="text-slate-500">Penerima Lisensi / Akun</p>
                        <p className="mt-0.5 font-medium text-slate-900">{order.buyerName}</p>
                        <p className="text-slate-600">{order.buyerEmail}</p>
                        <p className="font-mono text-slate-500">{order.buyerWhatsapp}</p>
                      </div>
                      <div>
                        <p className="text-slate-500">Referensi Pembayaran</p>
                        <p className="mt-0.5 font-medium text-slate-900">{order.paymentMethod}</p>
                        <p className="font-mono font-semibold text-slate-800">
                          {order.paymentCode}
                        </p>
                      </div>
                    </div>

                    {/* Itemized Products */}
                    <ul className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
                      {order.items.map((item) => {
                        const effectiveUnit =
                          item.promoEligible && order.discount > 0
                            ? item.unitPrice
                            : item.normalPrice;
                        return (
                          <li
                            key={`${order.orderNumber}-${item.variantId}`}
                            className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs"
                          >
                            <div className="min-w-0">
                              <p className="font-medium text-slate-900 truncate">
                                {item.productName}
                              </p>
                              <p className="text-slate-500">
                                {item.variantLabel} · Qty {item.quantity}
                              </p>
                            </div>
                            <span className="font-mono font-semibold text-slate-900 tabular-nums shrink-0">
                              {formatIDR(effectiveUnit * item.quantity)}
                            </span>
                          </li>
                        );
                      })}
                    </ul>

                    {/* Totals + Actions */}
                    <div className="flex flex-col gap-3 border-t border-slate-200 pt-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="space-y-0.5 text-xs text-slate-600">
                        <p>
                          Subtotal:{' '}
                          <span className="font-mono tabular-nums">{formatIDR(order.subtotal)}</span>
                          {order.discount > 0 && (
                            <>
                              {' '}
                              · Diskon:{' '}
                              <span className="font-mono text-blue-700 tabular-nums">
                                -{formatIDR(order.discount)}
                              </span>
                            </>
                          )}
                        </p>
                        <p className="font-semibold text-slate-900">
                          Total:{' '}
                          <span className="font-mono tabular-nums">{formatIDR(order.total)}</span>
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onTrackOrder(order.orderNumber)}
                          className="inline-flex min-h-[36px] items-center rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Lacak Status
                        </button>
                        {!isPaid && !isVerifying && (
                          <button
                            type="button"
                            onClick={() => onMarkAsPaid(order.orderNumber)}
                            className="inline-flex min-h-[36px] items-center rounded-lg bg-blue-700 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-blue-800 whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            Konfirmasi Lunas
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onReorder(order.items)}
                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          <span>Pesan Ulang</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

interface LicensesViewProps {
  licenses: ClientLicense[];
  onUnbindDevice: (licenseId: string, deviceId: string) => void;
  onGoDownloads: () => void;
}

export function LicensesView({
  licenses,
  onUnbindDevice,
  onGoDownloads,
}: LicensesViewProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [managingId, setManagingId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1800);
  };

  const managedLicense = licenses.find((l) => l.id === managingId) ?? null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
          Lisensi Saya
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Salin kunci aktivasi perangkat lunak dan kelola slot Hardware ID komputer Anda.
        </p>
      </div>

      <div className="space-y-4">
        {licenses.map((lic) => {
          const pct = lic.maxDevices > 0 ? Math.min(100, (lic.devices.length / lic.maxDevices) * 100) : 0;
          return (
            <div key={lic.id} className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-white shrink-0">
                    <KeyRound className="h-4 w-4" />
                  </span>
                  <div>
                    <h2 className="font-display text-base font-semibold text-slate-900">
                      {lic.productName} — {lic.planName}
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
                      Dibeli {lic.purchasedAt} · Masa berlaku: {lic.expiryLabel}
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Lisensi Aktif</span>
                </span>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5">
                <code className="font-mono text-xs font-medium text-slate-900 truncate">
                  {lic.licenseKey}
                </code>
                <button
                  type="button"
                  onClick={() => handleCopy(lic.id, lic.licenseKey)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:text-blue-800 shrink-0 cursor-pointer"
                >
                  {copiedId === lic.id ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Salin Kunci</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex-1 max-w-sm">
                  <div className="flex items-center justify-between text-xs text-slate-600">
                    <span>Perangkat Terikat</span>
                    <span className="font-mono tabular-nums">
                      {lic.devices.length} / {lic.maxDevices} slot
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-blue-700"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setManagingId(lic.id)}
                    className="min-h-[38px] rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50 cursor-pointer"
                  >
                    Kelola / Reset Perangkat
                  </button>
                  <button
                    type="button"
                    onClick={onGoDownloads}
                    className="min-h-[38px] rounded-lg bg-blue-700 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-blue-800 cursor-pointer"
                  >
                    Unduh Installer
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {managedLicense && (
        <DeviceManagerModal
          license={managedLicense}
          onClose={() => setManagingId(null)}
          onUnbind={(deviceId) => onUnbindDevice(managedLicense.id, deviceId)}
        />
      )}
    </div>
  );
}

function DeviceManagerModal({
  license,
  onClose,
  onUnbind,
}: {
  license: ClientLicense;
  onClose: () => void;
  onUnbind: (deviceId: string) => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Kelola Perangkat Terikat"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="font-display text-lg font-bold text-slate-900">
          Perangkat Terikat ({license.devices.length} / {license.maxDevices})
        </h3>
        <p className="mt-1 text-xs text-slate-600">
          Lepaskan ikatan Hardware ID perangkat lama agar Anda dapat mengaktifkan lisensi di PC baru.
        </p>

        {license.devices.length === 0 ? (
          <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-5 text-center text-xs text-slate-600">
            Belum ada perangkat aktif. Buka aplikasi KPT Uploader di PC Anda dan masukkan kunci lisensi.
          </div>
        ) : (
          <ul className="mt-5 divide-y divide-slate-200 rounded-xl border border-slate-200">
            {license.devices.map((dev) => (
              <li key={dev.id} className="flex items-center justify-between gap-3 p-3.5">
                <div className="flex items-center gap-3 min-w-0">
                  <Laptop className="h-4 w-4 text-slate-400 shrink-0" />
                  <div className="min-w-0">
                    <p className="font-mono text-xs font-semibold text-slate-900 truncate">
                      {dev.name}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {dev.os} · Aktif {dev.boundAt}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onUnbind(dev.id)}
                  className="inline-flex min-h-[32px] items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-50 cursor-pointer shrink-0"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Lepas</span>
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[38px] rounded-lg border border-slate-300 bg-white px-4 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50 cursor-pointer"
          >
            Selesai
          </button>
        </div>
      </div>
    </div>
  );
}

export function DownloadsView() {
  const [downloadedId, setDownloadedId] = useState<string | null>(null);
  const [copiedHash, setCopiedHash] = useState<string | null>(null);

  const handleTriggerDownload = (id: string) => {
    setDownloadedId(id);
    window.setTimeout(() => setDownloadedId(null), 2500);
  };

  const handleCopySha = (id: string, sha: string) => {
    navigator.clipboard?.writeText(sha).catch(() => {});
    setCopiedHash(id);
    window.setTimeout(() => setCopiedHash(null), 1800);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
          Unduhan Perangkat Lunak &amp; Panduan
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Installer resmi KPT Uploader dan dokumentasi teknis terbaru yang siap diunduh.
        </p>
      </div>

      <div className="space-y-4">
        {CLIENT_DOWNLOADS.map((item) => (
          <article
            key={item.id}
            className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center"
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-mono font-semibold text-blue-700">{item.version}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{item.size}</span>
                <span aria-hidden="true">·</span>
                <span>Diperbarui {item.updatedAt}</span>
              </div>
              <h2 className="mt-1 font-display text-base font-semibold text-slate-900">
                {item.title}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.notes}</p>
              <div className="mt-2.5 flex items-center gap-2 text-[11px] text-slate-500">
                <span className="font-mono truncate max-w-[240px]">SHA-256: {item.sha256}</span>
                <button
                  type="button"
                  onClick={() => handleCopySha(item.id, item.sha256)}
                  className="font-medium text-blue-700 hover:underline cursor-pointer shrink-0"
                >
                  {copiedHash === item.id ? 'Tersalin' : 'Salin Hash'}
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleTriggerDownload(item.id)}
              className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {downloadedId === item.id ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Memulai Unduhan...</span>
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" />
                  <span>Unduh File</span>
                </>
              )}
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}

interface WishlistViewProps {
  products: VirtualProduct[];
  onRemoveWishlist: (product: VirtualProduct) => void;
  onAddToCart: (product: VirtualProduct, variant: ProductVariant, openDrawer?: boolean) => void;
  onBrowseCatalog: () => void;
}

export function WishlistView({
  products,
  onRemoveWishlist,
  onAddToCart,
  onBrowseCatalog,
}: WishlistViewProps) {
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
          Wishlist
        </h1>
        <p className="mt-1 text-sm text-slate-600 tabular-nums">
          {products.length} produk tersimpan di perangkat ini untuk dibeli kapan saja.
        </p>
      </div>

      {products.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white px-6 py-12 text-center">
          <Heart className="mx-auto mb-3 h-8 w-8 text-slate-300" />
          <p className="font-display text-base font-semibold text-slate-900">
            Wishlist Anda masih kosong
          </p>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600">
            Klik ikon hati pada kartu produk di katalog untuk menyimpan produk virtual favorit Anda di sini.
          </p>
          <button
            type="button"
            onClick={onBrowseCatalog}
            className="mt-5 inline-flex min-h-[40px] items-center rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800 cursor-pointer"
          >
            Jelajahi Katalog Produk
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => {
            const activeVariantId = selectedVariants[product.id] ?? product.variants[0].id;
            const activeVariant =
              product.variants.find((v) => v.id === activeVariantId) ?? product.variants[0];
            const effectivePrice = activeVariant.promoPrice ?? activeVariant.normalPrice;
            const hasDiscount = Boolean(
              activeVariant.promoPrice && activeVariant.promoPrice < activeVariant.normalPrice
            );

            return (
              <article
                key={product.id}
                className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white"
              >
                <ProductVisual
                  name={product.name}
                  imageUrl={product.imageUrl}
                  visualPreset={product.visualPreset}
                  className="aspect-[16/10] w-full border-b border-slate-200"
                />

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs text-slate-500 min-w-0">
                      <span className="font-medium text-slate-700">{product.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{product.subCategory}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemoveWishlist(product)}
                      aria-label={`Hapus ${product.name} dari Wishlist`}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-rose-600 transition-colors hover:bg-rose-50 cursor-pointer"
                    >
                      <Heart className="h-4 w-4 fill-rose-600" />
                    </button>
                  </div>

                  <h2 className="mt-2 font-display text-base font-semibold text-slate-900">
                    {product.name}
                  </h2>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">
                    {product.summary}
                  </p>

                  {product.variants.length > 1 && (
                    <div className="mt-3">
                      <label htmlFor={`wish-var-${product.id}`} className="sr-only">
                        Pilih varian {product.name}
                      </label>
                      <select
                        id={`wish-var-${product.id}`}
                        value={activeVariant.id}
                        onChange={(e) =>
                          setSelectedVariants((prev) => ({
                            ...prev,
                            [product.id]: e.target.value,
                          }))
                        }
                        className="min-h-[34px] w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs text-slate-800 focus:border-blue-700 focus:bg-white focus:outline-none cursor-pointer"
                      >
                        {product.variants.map((variant) => (
                          <option key={variant.id} value={variant.id}>
                            {variant.label} — {formatIDR(variant.promoPrice ?? variant.normalPrice)}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div className="mt-auto pt-4 flex items-end justify-between gap-3 border-t border-slate-100">
                    <div>
                      <p className="text-[11px] text-slate-500 truncate max-w-[140px]">
                        {activeVariant.label}
                      </p>
                      <div className="mt-0.5 flex items-baseline gap-1.5">
                        <span className="font-mono text-sm font-bold text-slate-900 tabular-nums">
                          {formatIDR(effectivePrice)}
                        </span>
                        {hasDiscount && (
                          <span className="font-mono text-[11px] text-slate-400 line-through tabular-nums">
                            {formatIDR(activeVariant.normalPrice)}
                          </span>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onAddToCart(product, activeVariant, true)}
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Beli</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
