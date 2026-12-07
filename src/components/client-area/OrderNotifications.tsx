import { useEffect, useState } from 'react';
import { Bell, CheckCircle2, Clock, ShieldCheck, X } from 'lucide-react';
import { formatIDR } from '../../data/catalog';
import type { ClientTab, OrderReceipt } from '../../types/store';

interface OrderNotificationsProps {
  orders: OrderReceipt[];
  onSelectTab: (tab: ClientTab) => void;
  onTrackOrder: (orderNumber: string) => void;
}

const NOTIFIED_ORDERS_KEY = 'kpt_project_notified_orders_v1';

export function OrderNotifications({ orders, onSelectTab, onTrackOrder }: OrderNotificationsProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [dismissedIds, setDismissedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(NOTIFIED_ORDERS_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(NOTIFIED_ORDERS_KEY, JSON.stringify(dismissedIds));
    } catch {
      // Ignore
    }
  }, [dismissedIds]);

  const activeNotifications = orders.filter(
    (o) => (o.status === 'payment_verified' || o.status === 'paid') && !dismissedIds.includes(o.orderNumber)
  );

  const count = activeNotifications.length;

  const handleDismiss = (orderNumber: string) => {
    setDismissedIds((prev) => [...prev, orderNumber]);
  };

  const handleClearAll = () => {
    setDismissedIds((prev) => Array.from(new Set([...prev, ...orders.map((o) => o.orderNumber)])));
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={`Notifikasi status pesanan, ${count} belum dibaca`}
        aria-expanded={isOpen}
        className="relative inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 cursor-pointer"
      >
        <Bell className="h-4 w-4" />
        {count > 0 && (
          <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-blue-700 font-mono text-[10px] font-bold text-white tabular-nums ring-2 ring-white">
            {count}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full z-50 mt-2 w-80 sm:w-96 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 bg-slate-50">
            <div className="flex items-center gap-2">
              <Bell className="h-4 w-4 text-blue-700" />
              <h3 className="font-display text-sm font-semibold text-slate-900">
                Notifikasi Pesanan
              </h3>
              {count > 0 && (
                <span className="rounded-full bg-blue-100 px-2 py-0.5 font-mono text-[10px] font-bold text-blue-800 tabular-nums">
                  {count} baru
                </span>
              )}
            </div>

            {count > 0 && (
              <button
                type="button"
                onClick={handleClearAll}
                className="text-xs font-medium text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                Tandai Dibaca
              </button>
            )}
          </div>

          <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
            {activeNotifications.length === 0 ? (
              <div className="px-4 py-8 text-center text-xs text-slate-500">
                Belum ada notifikasi status pesanan baru.
              </div>
            ) : (
              activeNotifications.map((order) => {
                const isPaid = order.status === 'paid';
                const summaryTitle = order.items
                  .map((i) => `${i.productName} (${i.variantLabel})`)
                  .join(', ');

                return (
                  <div key={order.orderNumber} className="flex gap-3 p-4 transition-colors hover:bg-slate-50">
                    <span
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                        isPaid ? 'bg-emerald-50 text-emerald-700' : 'bg-blue-50 text-blue-700'
                      }`}
                    >
                      {isPaid ? <CheckCircle2 className="h-4 w-4" /> : <ShieldCheck className="h-4 w-4" />}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-mono text-[11px] text-slate-500">#{order.orderNumber}</p>
                        <button
                          type="button"
                          onClick={() => handleDismiss(order.orderNumber)}
                          aria-label="Tutup notifikasi ini"
                          className="text-slate-400 hover:text-slate-700 cursor-pointer"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <p className="mt-0.5 text-xs font-semibold text-slate-900 truncate">
                        {isPaid ? 'Pembayaran Lunas & Lisensi Aktif' : 'Pembayaran Terverifikasi'}
                      </p>
                      <p className="mt-0.5 line-clamp-1 text-[11px] text-slate-600">
                        {summaryTitle} · <strong className="font-mono">{formatIDR(order.total)}</strong>
                      </p>

                      <div className="mt-2.5 flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            setIsOpen(false);
                            onTrackOrder(order.orderNumber);
                          }}
                          className="font-medium text-xs text-blue-700 hover:underline cursor-pointer"
                        >
                          Lacak Status →
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setIsOpen(false);
                            onSelectTab('orders');
                          }}
                          className="font-medium text-xs text-slate-600 hover:text-slate-900 cursor-pointer"
                        >
                          Lihat Invoice
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
