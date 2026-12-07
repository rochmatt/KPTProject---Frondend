import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/catalog';

const PURCHASE_STEPS = [
  {
    number: '01.',
    title: 'Pilih Produk & Paket',
    detail:
      'Tentukan perangkat lunak, akun AI privat, atau nominal saldo API yang sesuai kebutuhan Anda, lalu tambahkan ke keranjang.',
  },
  {
    number: '02.',
    title: 'Bayar via Duitku',
    detail:
      'Selesaikan pembayaran secara aman menggunakan QRIS, GoPay, OVO, DANA, atau Virtual Account bank besar Indonesia.',
  },
  {
    number: '03.',
    title: 'Terima Lisensi & Akses Instan',
    detail:
      'Kunci lisensi, link unduhan installer Windows, atau kredensial akun dikirim otomatis ke email dan halaman pesanan Anda.',
  },
];

export function GuideFaqSection() {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left: 3-Step Buying Process */}
        <div id="panduan" className="lg:col-span-5">
          <p className="text-xs font-medium text-blue-700">Alur Pembelian</p>
          <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-900">
            Dari Checkout ke Aktivasi dalam Hitungan Menit
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
            Seluruh transaksi produk virtual diproses otomatis tanpa menunggu konfirmasi manual yang lama, dilindungi
            garansi 7 hari uang kembali.
          </p>

          <ol className="mt-8 space-y-6 border-t border-slate-200 pt-6">
            {PURCHASE_STEPS.map((step) => (
              <li key={step.number} className="flex gap-3.5">
                <span className="font-mono text-sm font-semibold text-blue-700 shrink-0 pt-0.5">
                  {step.number}
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-slate-900">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Right: Interactive FAQ Accordion */}
        <div id="faq" className="lg:col-span-7">
          <p className="text-xs font-medium text-blue-700">Pertanyaan Umum</p>
          <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-900">
            Informasi Lisensi, Keamanan &amp; Garansi
          </h2>

          <div className="mt-7 divide-y divide-slate-200 border-y border-slate-200">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                    aria-expanded={isOpen}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                  >
                    <span className="font-display text-sm font-semibold text-slate-900 sm:text-base">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-blue-700' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-6 text-sm leading-relaxed text-slate-600">{item.answer}</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
