import { useState, type FormEvent } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { PAYMENT_CHANNELS, PROMO_CODES, formatIDR } from '../data/catalog';
import type { CartItem, OrderReceipt, PaymentChannelId } from '../types/store';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (variantId: string, delta: number) => void;
  onRemoveItem: (variantId: string) => void;
  onClearCart: () => void;
  onOrderCreated: (receipt: OrderReceipt) => void;
  onOrderStatusChange: (orderNumber: string, status: OrderReceipt['status']) => void;
  onOpenHistory: () => void;
  orderHistoryCount: number;
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onOrderCreated,
  onOrderStatusChange,
  onOpenHistory,
  orderHistoryCount,
}: CartDrawerProps) {
  const [promoInput, setPromoInput] = useState('LAUNCH50');
  const [appliedPromo, setAppliedPromo] = useState<string>('LAUNCH50');
  const [promoMessage, setPromoMessage] = useState<string>('');

  const [buyerName, setBuyerName] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [buyerWhatsapp, setBuyerWhatsapp] = useState('');
  const [paymentChannel, setPaymentChannel] = useState<PaymentChannelId>('qris');
  const [formError, setFormError] = useState('');
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.normalPrice * item.quantity, 0);
  const promoRule = appliedPromo ? PROMO_CODES[appliedPromo] : undefined;

  const discount = items.reduce((sum, item) => {
    if (promoRule && item.promoEligible) {
      return sum + (item.normalPrice - item.unitPrice) * item.quantity;
    }
    return sum;
  }, 0);

  const total = Math.max(0, subtotal - discount);

  const handleApplyPromo = () => {
    const normalized = promoInput.trim().toUpperCase();
    if (!normalized) {
      setAppliedPromo('');
      setPromoMessage('Kode promo dihapus.');
      return;
    }
    if (PROMO_CODES[normalized]) {
      setAppliedPromo(normalized);
      setPromoMessage(`Kode ${normalized} aktif untuk item yang memenuhi syarat.`);
    } else {
      setPromoMessage('Kode promo tidak ditemukan. Coba gunakan LAUNCH50.');
    }
  };

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!buyerName.trim() || buyerName.trim().length < 2) {
      setFormError('Mohon masukkan nama lengkap penerima lisensi.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(buyerEmail.trim())) {
      setFormError('Mohon masukkan alamat email yang valid untuk pengiriman produk digital.');
      return;
    }
    if (buyerWhatsapp.trim().replace(/\D/g, '').length < 9) {
      setFormError('Mohon masukkan nomor WhatsApp aktif (minimal 9 digit).');
      return;
    }

    const channel = PAYMENT_CHANNELS.find((c) => c.id === paymentChannel)!;
    const orderNum = `KPT-${Math.floor(100000 + Math.random() * 900000)}`;
    const paymentCode =
      paymentChannel === 'va_bca'
        ? '8800 9421 0048 1192'
        : paymentChannel === 'ewallet'
          ? 'DUITKU-EW-992104'
          : 'QRIS-DUITKU-KPT-2026';

    const newReceipt: OrderReceipt = {
      orderNumber: orderNum,
      buyerName: buyerName.trim(),
      buyerEmail: buyerEmail.trim(),
      buyerWhatsapp: buyerWhatsapp.trim(),
      paymentMethod: channel.name,
      paymentCode,
      items: [...items],
      subtotal,
      discount,
      total,
      createdAt: new Date().toLocaleString('id-ID'),
      status: 'awaiting_payment',
    };

    setReceipt(newReceipt);
    onOrderCreated(newReceipt);
    onClearCart();
  };

  const handleResetReceipt = () => {
    setReceipt(null);
    setFormError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Keranjang Belanja dan Checkout"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-lg flex-col border-l border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-blue-700" />
            <h2 className="font-display text-lg font-bold text-slate-900">
              {receipt ? `Invoice #${receipt.orderNumber}` : 'Keranjang & Checkout'}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenHistory();
              }}
              className="min-h-[34px] rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Riwayat ({orderHistoryCount})
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup keranjang"
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {receipt ? (
            <div className="space-y-6">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className={`mt-0.5 h-5 w-5 shrink-0 ${
                      receipt.status === 'paid' ? 'text-emerald-700' : 'text-blue-700'
                    }`}
                  />
                  <div>
                    <p className="font-display text-base font-semibold text-slate-900">
                      {receipt.status === 'paid'
                        ? `Pesanan #${receipt.orderNumber} Lunas — Akses Terkirim`
                        : `Pesanan #${receipt.orderNumber} Menunggu Pembayaran`}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      {receipt.status === 'paid'
                        ? `Lisensi dan kredensial telah dikirim ke ${receipt.buyerEmail}.`
                        : `Selesaikan pembayaran melalui ${receipt.paymentMethod} (Duitku) untuk aktivasi otomatis.`}
                    </p>
                  </div>
                </div>

                <div className="mt-4 rounded-lg border border-slate-200 bg-white p-3.5 text-xs">
                  <div className="flex justify-between py-1">
                    <span className="text-slate-500">Metode Pembayaran</span>
                    <span className="font-medium text-slate-900">{receipt.paymentMethod}</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-slate-500">Kode / Referensi Bayar</span>
                    <span className="font-mono font-semibold text-slate-900">{receipt.paymentCode}</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-slate-500">Email Pengiriman</span>
                    <span className="font-medium text-slate-900">{receipt.buyerEmail}</span>
                  </div>
                  <div className="mt-2 flex justify-between border-t border-slate-100 pt-2 text-sm font-semibold text-slate-900">
                    <span>Total Dibayar</span>
                    <span className="font-mono tabular-nums">{formatIDR(receipt.total)}</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-slate-900">Rincian Produk</h3>
                <ul className="mt-2.5 divide-y divide-slate-200 rounded-xl border border-slate-200">
                  {receipt.items.map((item) => (
                    <li key={item.variantId} className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
                      <div>
                        <p className="font-medium text-slate-900">{item.productName}</p>
                        <p className="text-xs text-slate-500">
                          {item.variantLabel} · Qty {item.quantity}
                        </p>
                      </div>
                      <span className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                        {formatIDR(
                          (item.promoEligible && receipt.discount > 0 ? item.unitPrice : item.normalPrice) *
                            item.quantity
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-2.5">
                {receipt.status === 'awaiting_payment' && (
                  <button
                    type="button"
                    onClick={() => {
                      setReceipt({ ...receipt, status: 'paid' });
                      onOrderStatusChange(receipt.orderNumber, 'paid');
                    }}
                    className="min-h-[44px] w-full rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-800 cursor-pointer"
                  >
                    Simulasi Konfirmasi Pembayaran Lunas
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleResetReceipt}
                  className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50 cursor-pointer"
                >
                  Kembali ke Toko
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <ShoppingBag className="mb-3 h-8 w-8 text-slate-300" />
              <p className="font-display text-base font-semibold text-slate-900">
                Keranjang Anda masih kosong
              </p>
              <p className="mt-1.5 max-w-xs text-sm text-slate-500">
                Pilih layanan OTP, akun siap pakai, atau perangkat lunak KPT Uploader dari katalog.
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[40px] rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800 cursor-pointer"
                >
                  Lihat Katalog Produk
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenHistory();
                  }}
                  className="min-h-[40px] rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 cursor-pointer"
                >
                  Riwayat Pembelian ({orderHistoryCount})
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Cart Items */}
              <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200">
                {items.map((item) => {
                  const activeUnit =
                    promoRule && item.promoEligible ? item.unitPrice : item.normalPrice;
                  return (
                    <li key={item.variantId} className="p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-xs text-slate-500">{item.category}</p>
                          <p className="font-display text-sm font-semibold text-slate-900 truncate">
                            {item.productName}
                          </p>
                          <p className="text-xs text-slate-600">{item.variantLabel}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.variantId)}
                          aria-label={`Hapus ${item.productName}`}
                          className="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-red-600 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-lg border border-slate-200">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.variantId, -1)}
                            aria-label="Kurangi jumlah"
                            className="inline-flex h-8 w-8 items-center justify-center text-slate-600 hover:bg-slate-50 cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-8 text-center font-mono text-xs font-medium text-slate-900 tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.variantId, 1)}
                            aria-label="Tambah jumlah"
                            className="inline-flex h-8 w-8 items-center justify-center text-slate-600 hover:bg-slate-50 cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="text-right">
                          <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                            {formatIDR(activeUnit * item.quantity)}
                          </span>
                          {activeUnit < item.normalPrice && (
                            <p className="font-mono text-[11px] text-slate-400 line-through tabular-nums">
                              {formatIDR(item.normalPrice * item.quantity)}
                            </p>
                          )}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* Promo Code Box */}
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <label htmlFor="promo-code" className="block text-xs font-semibold text-slate-900">
                  Kode Promo
                </label>
                <div className="mt-2 flex gap-2">
                  <input
                    id="promo-code"
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Contoh: LAUNCH50"
                    className="min-h-[38px] flex-1 rounded-lg border border-slate-300 bg-white px-3 font-mono text-xs uppercase text-slate-900 focus:border-blue-700 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="min-h-[38px] rounded-lg border border-slate-300 bg-white px-3.5 text-xs font-medium text-slate-800 hover:bg-slate-100 cursor-pointer"
                  >
                    Terapkan
                  </button>
                </div>
                {promoMessage && <p className="mt-1.5 text-xs text-slate-600">{promoMessage}</p>}
              </div>

              {/* Price Summary */}
              <div className="space-y-2 border-y border-slate-200 py-4 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span className="font-mono tabular-nums">{formatIDR(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-blue-700">
                    <span>Diskon ({appliedPromo})</span>
                    <span className="font-mono tabular-nums">-{formatIDR(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between pt-1 font-display text-base font-bold text-slate-900">
                  <span>Total Pembayaran</span>
                  <span className="font-mono tabular-nums">{formatIDR(total)}</span>
                </div>
              </div>

              {/* Buyer Verification & Payment Method Form */}
              <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4">
                <h3 className="font-display text-sm font-semibold text-slate-900">
                  Data Pengiriman Lisensi &amp; Pembayaran
                </h3>

                <div>
                  <label htmlFor="buyer-name" className="block text-xs font-medium text-slate-700">
                    Nama Lengkap
                  </label>
                  <input
                    id="buyer-name"
                    type="text"
                    required
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    placeholder="Nama untuk sertifikat lisensi"
                    className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="buyer-email" className="block text-xs font-medium text-slate-700">
                      Email Pengiriman
                    </label>
                    <input
                      id="buyer-email"
                      type="email"
                      required
                      value={buyerEmail}
                      onChange={(e) => setBuyerEmail(e.target.value)}
                      placeholder="nama@domain.com"
                      className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="buyer-wa" className="block text-xs font-medium text-slate-700">
                      Nomor WhatsApp
                    </label>
                    <input
                      id="buyer-wa"
                      type="tel"
                      required
                      value={buyerWhatsapp}
                      onChange={(e) => setBuyerWhatsapp(e.target.value)}
                      placeholder="0812xxxxxxxx"
                      className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-medium text-slate-700">
                    Metode Pembayaran (via Duitku)
                  </span>
                  <div className="mt-2 space-y-2">
                    {PAYMENT_CHANNELS.map((channel) => {
                      const active = paymentChannel === channel.id;
                      return (
                        <label
                          key={channel.id}
                          className={`flex cursor-pointer items-center justify-between rounded-lg border p-3 transition-colors ${
                            active
                              ? 'border-blue-700 bg-blue-50/40'
                              : 'border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <input
                              type="radio"
                              name="paymentChannel"
                              value={channel.id}
                              checked={active}
                              onChange={() => setPaymentChannel(channel.id)}
                              className="h-4 w-4 accent-blue-700"
                            />
                            <div>
                              <p className="text-xs font-semibold text-slate-900">{channel.name}</p>
                              <p className="text-[11px] text-slate-500">{channel.subtitle}</p>
                            </div>
                          </div>
                          <span className="text-[11px] font-medium text-slate-600">
                            {channel.feeNote}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {formError && (
                  <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="min-h-[44px] w-full rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-800 cursor-pointer"
                >
                  Buat Pesanan Sekarang · {formatIDR(total)}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
