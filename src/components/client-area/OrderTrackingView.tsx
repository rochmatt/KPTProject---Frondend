import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  PackageCheck,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { formatIDR } from '../../data/catalog';
import type { ClientTab, OrderReceipt } from '../../types/store';

interface OrderTrackingViewProps {
  orders: OrderReceipt[];
  initialOrderNumber?: string;
  onVerifyPayment: (orderNumber: string) => void;
  onSelectTab: (tab: ClientTab) => void;
  onBrowseCatalog: () => void;
}

const TRACKING_STEPS = [
  {
    key: 'pending',
    title: 'Pending',
    subtitle: 'Menunggu pembayaran',
    description: 'Invoice telah diterbitkan via Duitku dan menunggu konfirmasi transfer.',
    icon: Clock,
  },
  {
    key: 'verified',
    title: 'Payment Verified',
    subtitle: 'Pembayaran terverifikasi',
    description: 'Dana diterima. Sistem sedang menyiapkan lisensi atau kredensial digital.',
    icon: ShieldCheck,
  },
  {
    key: 'delivered',
    title: 'Active / Delivered',
    subtitle: 'Aktif & terkirim',
    description: 'Produk virtual telah aktif dan dikirim ke email penerima serta Client Area.',
    icon: CheckCircle2,
  },
] as const;

function normalizeOrderNumber(value: string): string {
  return value.trim().replace(/^#/, '').toUpperCase();
}

function getStageIndex(status: OrderReceipt['status']): number {
  if (status === 'paid') return 2;
  if (status === 'payment_verified') return 1;
  return 0;
}

export function OrderTrackingView({
  orders,
  initialOrderNumber = '',
  onVerifyPayment,
  onSelectTab,
  onBrowseCatalog,
}: OrderTrackingViewProps) {
  const [inputNumber, setInputNumber] = useState<string>(
    () => initialOrderNumber || orders[0]?.orderNumber || ''
  );
  const [trackedQuery, setTrackedQuery] = useState<string>(
    () => initialOrderNumber || orders[0]?.orderNumber || ''
  );

  useEffect(() => {
    if (initialOrderNumber) {
      setInputNumber(initialOrderNumber);
      setTrackedQuery(initialOrderNumber);
    } else if (!trackedQuery && orders.length > 0) {
      setInputNumber(orders[0].orderNumber);
      setTrackedQuery(orders[0].orderNumber);
    }
  }, [initialOrderNumber, orders, trackedQuery]);

  const normalizedQuery = normalizeOrderNumber(trackedQuery);
  const matchedOrder = normalizedQuery
    ? orders.find((o) => normalizeOrderNumber(o.orderNumber) === normalizedQuery) ?? null
    : null;

  const handleTrackSubmit = (e: FormEvent) => {
    e.preventDefault();
    setTrackedQuery(inputNumber);
  };

  const handleSelectQuickOrder = (orderNumber: string) => {
    setInputNumber(orderNumber);
    setTrackedQuery(orderNumber);
  };

  const activeStageIndex = matchedOrder ? getStageIndex(matchedOrder.status) : 0;
  const progressPercent = activeStageIndex === 2 ? 100 : activeStageIndex === 1 ? 50 : 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
          Real-time Order Tracking
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Masukkan nomor pesanan Anda untuk memantau status pembayaran hingga pengiriman produk digital secara langsung.
        </p>
      </div>

      {/* Lookup Form */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <form onSubmit={handleTrackSubmit} className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <label htmlFor="order-tracking-input" className="sr-only">
              Nomor Pesanan
            </label>
            <input
              id="order-tracking-input"
              type="text"
              value={inputNumber}
              onChange={(e) => setInputNumber(e.target.value)}
              placeholder="Masukkan Nomor Order (contoh: KPT-482910)"
              className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white pl-10 pr-4 font-mono text-sm uppercase text-slate-900 placeholder:normal-case placeholder:font-sans placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
            />
          </div>

          <button
            type="submit"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <PackageCheck className="h-4 w-4" />
            <span>Lacak Pesanan</span>
          </button>
        </form>

        {/* Quick Order Selectors from Saved Orders */}
        {orders.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4 text-xs">
            <span className="text-slate-500">Pesanan tersimpan:</span>
            {orders.slice(0, 5).map((order) => {
              const isSelected =
                normalizeOrderNumber(order.orderNumber) === normalizedQuery;
              return (
                <button
                  key={order.orderNumber}
                  type="button"
                  onClick={() => handleSelectQuickOrder(order.orderNumber)}
                  className={`min-h-[30px] rounded-md border px-2.5 py-1 font-mono text-xs transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-blue-700 bg-blue-50 font-semibold text-blue-800'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-white'
                  }`}
                >
                  #{order.orderNumber}
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Tracking Result */}
      {orders.length === 0 && !normalizedQuery ? (
        <div className="rounded-xl border border-slate-200 bg-white px-6 py-12 text-center">
          <PackageCheck className="mx-auto mb-3 h-8 w-8 text-slate-300" />
          <p className="font-display text-base font-semibold text-slate-900">
            Belum ada pesanan untuk dilacak
          </p>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600">
            Setelah melakukan pemesanan dari keranjang belanja, Anda dapat memasukkan nomor order di sini untuk melihat progres status secara real-time.
          </p>
          <button
            type="button"
            onClick={onBrowseCatalog}
            className="mt-5 inline-flex min-h-[40px] items-center rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800 cursor-pointer"
          >
            Jelajahi Katalog Produk
          </button>
        </div>
      ) : !matchedOrder ? (
        <div className="rounded-xl border border-slate-200 bg-white px-6 py-10 text-center">
          <p className="font-display text-base font-semibold text-slate-900">
            Nomor order &ldquo;{trackedQuery.trim()}&rdquo; tidak ditemukan
          </p>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600">
            Periksa kembali kode order pada invoice Anda (format KPT-XXXXXX) atau pilih salah satu pesanan yang tersimpan di atas.
          </p>
        </div>
      ) : (
        <section className="space-y-6 rounded-xl border border-slate-200 bg-white p-6">
          {/* Header Row */}
          <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-mono font-semibold text-slate-900">
                  #{matchedOrder.orderNumber}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{matchedOrder.createdAt}</span>
                <span aria-hidden="true">·</span>
                <span>{matchedOrder.paymentMethod}</span>
              </div>
              <h2 className="mt-1 font-display text-lg font-bold text-slate-900">
                {matchedOrder.items.map((i) => `${i.productName} (${i.variantLabel})`).join(', ')}
              </h2>
            </div>

            <div className="text-left sm:text-right shrink-0">
              <p className="text-xs text-slate-500">Status Saat Ini</p>
              <p
                className={`mt-0.5 font-display text-sm font-semibold ${
                  activeStageIndex === 2
                    ? 'text-emerald-700'
                    : activeStageIndex === 1
                      ? 'text-blue-700'
                      : 'text-amber-700'
                }`}
              >
                {TRACKING_STEPS[activeStageIndex].title}
              </p>
            </div>
          </div>

          {/* Visual Status Progress Bar */}
          <div aria-label="Progres status pesanan" className="py-2">
            <div className="relative mx-auto max-w-3xl">
              {/* Connecting Track */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute left-10 right-10 top-5 h-1.5 rounded-full bg-slate-200"
              >
                <div
                  className={`h-full rounded-full transition-all duration-500 ease-out ${
                    activeStageIndex === 2 ? 'bg-emerald-600' : 'bg-blue-700'
                  }`}
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              {/* 3-Step Milestones */}
              <ol className="relative grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-4">
                {TRACKING_STEPS.map((step, index) => {
                  const Icon = step.icon;
                  const isCompleted = index < activeStageIndex || (index === 2 && activeStageIndex === 2);
                  const isCurrent = index === activeStageIndex && activeStageIndex < 2;

                  return (
                    <li key={step.key} className="flex items-start gap-3.5 sm:flex-col sm:items-center sm:text-center">
                      <div
                        className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-300 ${
                          isCompleted
                            ? 'border-emerald-600 bg-emerald-600 text-white'
                            : isCurrent
                              ? 'border-blue-700 bg-white text-blue-700 shadow-xs'
                              : 'border-slate-200 bg-white text-slate-400'
                        }`}
                      >
                        {isCompleted ? <Check className="h-5 w-5" /> : <Icon className="h-4 w-4" />}
                      </div>

                      <div className="min-w-0 sm:mt-1">
                        <p
                          className={`font-display text-sm font-semibold ${
                            isCompleted || isCurrent ? 'text-slate-900' : 'text-slate-500'
                          }`}
                        >
                          {step.title}
                        </p>
                        <p className="text-xs font-medium text-slate-500">{step.subtitle}</p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">
                          {step.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          {/* Real-time Action Banner based on current stage */}
          <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center">
            {activeStageIndex === 0 ? (
              <>
                <div className="text-xs text-slate-700">
                  <p className="font-semibold text-slate-900">
                    Menunggu Pembayaran via {matchedOrder.paymentMethod}
                  </p>
                  <p className="mt-0.5 text-slate-600">
                    Kode referensi: <span className="font-mono font-semibold text-slate-900">{matchedOrder.paymentCode}</span>. Setelah dibayar, status akan terverifikasi secara otomatis.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onVerifyPayment(matchedOrder.orderNumber)}
                  className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-xs font-medium text-white hover:bg-blue-800 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Verifikasi Pembayaran</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </>
            ) : activeStageIndex === 1 ? (
              <>
                <div className="text-xs text-slate-700">
                  <p className="font-semibold text-blue-800">
                    Pembayaran Terverifikasi · Menyiapkan Pengiriman
                  </p>
                  <p className="mt-0.5 text-slate-600">
                    Sistem sedang mengaktifkan lisensi dan mengirimkan detail akses ke {matchedOrder.buyerEmail}...
                  </p>
                </div>
                <span className="font-mono text-xs font-semibold text-blue-700 whitespace-nowrap shrink-0">
                  Memproses otomatis...
                </span>
              </>
            ) : (
              <>
                <div className="text-xs text-slate-700">
                  <p className="font-semibold text-emerald-800">
                    Pesanan Aktif &amp; Sudah Terkirim
                  </p>
                  <p className="mt-0.5 text-slate-600">
                    Akses produk digital telah dikirimkan ke <span className="font-medium text-slate-900">{matchedOrder.buyerEmail}</span>.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onSelectTab('licenses')}
                    className="inline-flex min-h-[36px] items-center rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-blue-700 cursor-pointer"
                  >
                    Lihat Lisensi
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectTab('orders')}
                    className="inline-flex min-h-[36px] items-center rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-100 cursor-pointer"
                  >
                    Detail Invoice
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Order Itemized Breakdown */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="rounded-xl border border-slate-200 p-4 text-xs lg:col-span-5">
              <h3 className="font-display text-sm font-semibold text-slate-900">
                Informasi Pengiriman
              </h3>
              <dl className="mt-3 space-y-2">
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-500">Penerima</dt>
                  <dd className="font-medium text-slate-900 text-right">{matchedOrder.buyerName}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-500">Email</dt>
                  <dd className="font-medium text-slate-900 text-right truncate">{matchedOrder.buyerEmail}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-500">WhatsApp</dt>
                  <dd className="font-mono text-slate-800 text-right">{matchedOrder.buyerWhatsapp}</dd>
                </div>
                <div className="flex justify-between gap-2 border-t border-slate-100 pt-2">
                  <dt className="font-semibold text-slate-900">Total Pembayaran</dt>
                  <dd className="font-mono font-bold text-slate-900 tabular-nums">
                    {formatIDR(matchedOrder.total)}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-xl border border-slate-200 p-4 lg:col-span-7">
              <h3 className="font-display text-sm font-semibold text-slate-900">
                Item dalam Pesanan
              </h3>
              <ul className="mt-3 divide-y divide-slate-100 text-xs">
                {matchedOrder.items.map((item) => {
                  const effectiveUnit =
                    item.promoEligible && matchedOrder.discount > 0
                      ? item.unitPrice
                      : item.normalPrice;
                  return (
                    <li
                      key={`${matchedOrder.orderNumber}-${item.variantId}`}
                      className="flex items-center justify-between gap-3 py-2"
                    >
                      <div className="min-w-0">
                        <p className="font-medium text-slate-900 truncate">{item.productName}</p>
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
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
