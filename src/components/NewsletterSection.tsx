import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Mail } from 'lucide-react';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const normalized = email.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) {
      setError('Mohon masukkan alamat email yang valid (contoh: nama@domain.com).');
      return;
    }

    setError('');
    setSubscribedEmail(normalized);
    setEmail('');
  };

  return (
    <section
      id="newsletter"
      aria-labelledby="newsletter-heading"
      className="border-t border-slate-200 bg-white"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-8 rounded-xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium text-blue-700">
              Newsletter <span aria-hidden="true">·</span> Pembaruan Produk &amp; Promo
            </p>
            <h2
              id="newsletter-heading"
              className="mt-1.5 font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl"
            >
              Dapatkan Info Rilis KPT Project &amp; Stok Terbaru
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Kami mengirimkan ringkasan pembaruan KPT Uploader, ketersediaan stok Akun AI maupun OTP, dan kode
              promo aktif langsung ke email Anda tanpa spam.
            </p>
          </div>

          <div className="lg:col-span-6">
            {subscribedEmail ? (
              <div
                role="status"
                aria-live="polite"
                className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                  <div>
                    <p className="font-display text-sm font-semibold text-slate-900">
                      Berhasil berlangganan pembaruan KPT Project
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600">
                      Notifikasi rilis dan promo akan dikirim ke{' '}
                      <strong className="font-medium text-slate-900">{subscribedEmail}</strong>.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSubscribedEmail(null)}
                  className="text-xs font-medium text-blue-700 underline underline-offset-2 hover:text-blue-800 whitespace-nowrap shrink-0 self-start sm:self-center cursor-pointer"
                >
                  Ubah Email
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-2.5">
                <label htmlFor="newsletter-email" className="sr-only">
                  Alamat email Anda
                </label>
                <div className="flex flex-col gap-2.5 sm:flex-row sm:items-stretch">
                  <div className="relative flex-1">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      id="newsletter-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="Masukkan alamat email Anda..."
                      aria-invalid={Boolean(error)}
                      className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
                  >
                    <span>Berlangganan</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
                {error ? (
                  <p role="alert" className="text-xs text-red-700">
                    {error}
                  </p>
                ) : (
                  <p className="text-xs text-slate-500">
                    Maksimal 2 email per bulan · Dapat berhenti berlangganan kapan saja.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
