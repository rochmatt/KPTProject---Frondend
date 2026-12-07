import type { ProductCategory } from '../types/store';

interface FooterProps {
  onSelectCategoryAndScroll: (category: ProductCategory) => void;
  onOpenCart: () => void;
  onOpenHistory: () => void;
  onOpenClientArea: () => void;
}

export function Footer({
  onSelectCategoryAndScroll,
  onOpenCart,
  onOpenHistory,
  onOpenClientArea,
}: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <a href="#top" className="font-display text-lg font-bold tracking-tight text-slate-900">
              KPT Project
            </a>
            <p className="mt-2.5 max-w-md text-sm leading-relaxed text-slate-600">
              Penyedia perangkat lunak kreator, akun AI privat, dan saldo API developer resmi dengan pengiriman
              otomatis serta pembayaran lokal Indonesia via Duitku.
            </p>
            <p className="mt-4 text-xs text-slate-500">
              Operasional: Kabupaten Pati, Jawa Tengah, Indonesia
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-slate-900">Kategori Produk</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategoryAndScroll('OTP')}
                  className="hover:text-slate-900 transition-colors cursor-pointer"
                >
                  OTP Email &amp; OTP Nomor
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategoryAndScroll('Akun')}
                  className="hover:text-slate-900 transition-colors cursor-pointer"
                >
                  Akun AI, FB &amp; TikTok
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategoryAndScroll('Software')}
                  className="hover:text-slate-900 transition-colors cursor-pointer"
                >
                  Software KPT Uploader
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCart}
                  className="hover:text-slate-900 transition-colors cursor-pointer"
                >
                  Keranjang Belanja
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-slate-900">Kontak &amp; Dukungan</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <a
                  href="mailto:admin@kptproject.com"
                  className="hover:text-slate-900 transition-colors"
                >
                  admin@kptproject.com
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="hover:text-slate-900 transition-colors"
                >
                  Kebijakan Garansi 7 Hari
                </a>
              </li>
              <li>
                <a
                  href="#panduan"
                  className="hover:text-slate-900 transition-colors"
                >
                  Pembayaran QRIS, VA &amp; E-Wallet
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenHistory}
                  className="hover:text-slate-900 transition-colors cursor-pointer"
                >
                  Riwayat Pembelian
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenClientArea}
                  className="hover:text-slate-900 transition-colors cursor-pointer"
                >
                  Client Area
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} KPT Project (kptproject.com). Hak cipta dilindungi.</p>
          <p>Didukung Payment Gateway Duitku · Garansi 7 Hari Uang Kembali</p>
        </div>
      </div>
    </footer>
  );
}
