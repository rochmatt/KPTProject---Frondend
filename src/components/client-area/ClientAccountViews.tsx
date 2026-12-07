import { useState, type FormEvent } from 'react';
import { CheckCircle2, Copy, KeyRound, Plus, Trash2, Webhook, X } from 'lucide-react';
import { ACTIVE_SESSIONS } from '../../data/clientDefaults';
import { formatIDR } from '../../data/catalog';
import type {
  BillingDetails,
  ClientApiKey,
  ClientProfile,
  ClientWebhook,
  OrderReceipt,
  SupportTicket,
} from '../../types/store';

interface BillingViewProps {
  orders: OrderReceipt[];
  billing: BillingDetails;
  onSaveBilling: (next: BillingDetails) => void;
}

export function BillingView({ orders, billing, onSaveBilling }: BillingViewProps) {
  const [company, setCompany] = useState(billing.company);
  const [npwp, setNpwp] = useState(billing.npwp);
  const [address, setAddress] = useState(billing.address);
  const [savedNotice, setSavedNotice] = useState(false);

  const paidOrders = orders.filter((o) => o.status === 'paid');
  const totalSpent = paidOrders.reduce((sum, o) => sum + o.total, 0);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSaveBilling({
      company: company.trim(),
      npwp: npwp.trim(),
      address: address.trim(),
    });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
          Billing &amp; Faktur Pajak
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Ringkasan pengeluaran, detail pajak NPWP, dan kwitansi pembayaran Anda.
        </p>
      </div>

      {/* 3-Column Summary Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Total Belanja Lunas</p>
          <p className="mt-2 font-display text-2xl font-bold text-slate-900 tabular-nums">
            {formatIDR(totalSpent)}
          </p>
          <p className="mt-1 text-xs text-slate-500 tabular-nums">
            Dari {paidOrders.length} invoice lunas
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Tagihan Berikutnya</p>
          <p className="mt-2 font-display text-2xl font-bold text-slate-900">—</p>
          <p className="mt-1 text-xs text-slate-500">Semua lisensi berlaku seumur hidup</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Metode Pembayaran</p>
          <p className="mt-2 font-display text-lg font-bold text-slate-900">
            QRIS · GoPay · VA
          </p>
          <p className="mt-1 text-xs text-slate-500">Dipilih per transaksi di checkout</p>
        </div>
      </div>

      {/* Billing Details Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-xl border border-slate-200 bg-white p-6 space-y-5"
      >
        <div>
          <h2 className="font-display text-base font-semibold text-slate-900">
            Detail Penagihan Perusahaan / Faktur
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Digunakan untuk dokumen invoice resmi atau faktur pajak (PPN 11%).
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="bill-company" className="block text-xs font-medium text-slate-700">
              Nama Perusahaan (opsional)
            </label>
            <input
              id="bill-company"
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="bill-npwp" className="block text-xs font-medium text-slate-700">
              NPWP (opsional)
            </label>
            <input
              id="bill-npwp"
              type="text"
              value={npwp}
              onChange={(e) => setNpwp(e.target.value)}
              className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 font-mono text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label htmlFor="bill-address" className="block text-xs font-medium text-slate-700">
            Alamat Penagihan (opsional)
          </label>
          <textarea
            id="bill-address"
            rows={3}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 p-3 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="min-h-[40px] rounded-lg bg-blue-700 px-4 py-2 text-xs font-medium text-white hover:bg-blue-800 cursor-pointer"
          >
            Simpan Detail Penagihan
          </button>
          {savedNotice && (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
              <CheckCircle2 className="h-4 w-4" />
              <span>Detail penagihan tersimpan.</span>
            </span>
          )}
        </div>
      </form>
    </div>
  );
}

interface SupportViewProps {
  tickets: SupportTicket[];
  onCreateTicket: (ticket: SupportTicket) => void;
  onCloseTicket: (id: string) => void;
  onGoGuide: () => void;
}

export function SupportView({
  tickets,
  onCreateTicket,
  onCloseTicket,
  onGoGuide,
}: SupportViewProps) {
  const [filter, setFilter] = useState<'open' | 'waiting' | 'closed'>('open');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState('Lisensi KPT Uploader');
  const [message, setMessage] = useState('');

  const counts = {
    open: tickets.filter((t) => t.status === 'open').length,
    waiting: tickets.filter((t) => t.status === 'waiting').length,
    closed: tickets.filter((t) => t.status === 'closed').length,
  };

  const visibleTickets = tickets.filter((t) => t.status === filter);

  const handleSubmitTicket = (e: FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) return;

    onCreateTicket({
      id: `TKT-${Math.floor(1000 + Math.random() * 9000)}`,
      subject: subject.trim(),
      category,
      status: 'open',
      createdAt: new Date().toLocaleDateString('id-ID'),
      lastReply: 'Menunggu balasan tim KPT Project',
      message: message.trim(),
    });
    setSubject('');
    setMessage('');
    setIsModalOpen(false);
    setFilter('open');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
            Dukungan Pelanggan
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Bantuan teknis langsung dari tim KPT Project. Rata-rata respon pertama: 2 jam.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onGoGuide}
            className="min-h-[38px] rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50 cursor-pointer"
          >
            Baca Panduan
          </button>
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-blue-700 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-blue-800 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Tiket Baru</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1">
        {[
          { id: 'open' as const, label: 'Terbuka', count: counts.open },
          { id: 'waiting' as const, label: 'Menunggu Anda', count: counts.waiting },
          { id: 'closed' as const, label: 'Selesai', count: counts.closed },
        ].map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`min-h-[34px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer tabular-nums ${
                active ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          );
        })}
      </div>

      {visibleTickets.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white px-6 py-10 text-sm text-slate-600">
          Belum ada tiket pada kategori ini. Klik <strong className="text-slate-900">+ Tiket Baru</strong> bila
          Anda membutuhkan bantuan terkait lisensi, OTP, atau akun.
        </div>
      ) : (
        <div className="space-y-3">
          {visibleTickets.map((ticket) => (
            <article
              key={ticket.id}
              className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center"
            >
              <div className="min-w-0">
                <p className="font-mono text-xs text-slate-500">
                  #{ticket.id} · {ticket.category} · {ticket.createdAt}
                </p>
                <h2 className="mt-1 font-display text-sm font-semibold text-slate-900">
                  {ticket.subject}
                </h2>
                <p className="mt-1 text-xs text-slate-600 line-clamp-2">{ticket.message}</p>
                <p className="mt-2 text-[11px] text-slate-500">{ticket.lastReply}</p>
              </div>

              {ticket.status !== 'closed' && (
                <button
                  type="button"
                  onClick={() => onCloseTicket(ticket.id)}
                  className="min-h-[36px] rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 shrink-0 cursor-pointer"
                >
                  Tandai Selesai
                </button>
              )}
            </article>
          ))}
        </div>
      )}

      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h2 className="font-display text-lg font-bold text-slate-900">Buat Tiket Bantuan</h2>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitTicket} className="mt-4 space-y-4">
              <div>
                <label htmlFor="tkt-cat" className="block text-xs font-medium text-slate-700">
                  Topik Bantuan
                </label>
                <select
                  id="tkt-cat"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 text-sm text-slate-900"
                >
                  <option>Lisensi KPT Uploader</option>
                  <option>Layanan OTP Email &amp; Nomor</option>
                  <option>Akun AI / FB / TikTok</option>
                  <option>Pembayaran &amp; Faktur</option>
                </select>
              </div>
              <div>
                <label htmlFor="tkt-subj" className="block text-xs font-medium text-slate-700">
                  Subjek
                </label>
                <input
                  id="tkt-subj"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Ringkasan kendala Anda..."
                  className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 text-sm text-slate-900"
                />
              </div>
              <div>
                <label htmlFor="tkt-msg" className="block text-xs font-medium text-slate-700">
                  Detail Pesan
                </label>
                <textarea
                  id="tkt-msg"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Sertakan nomor pesanan (#KPT-...) bila ada."
                  className="mt-1 w-full rounded-lg border border-slate-300 p-3 text-sm text-slate-900"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="min-h-[38px] rounded-lg border border-slate-300 px-4 py-1.5 text-xs font-medium text-slate-700 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="min-h-[38px] rounded-lg bg-blue-700 px-4 py-1.5 text-xs font-medium text-white hover:bg-blue-800 cursor-pointer"
                >
                  Kirim Tiket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

interface DeveloperViewProps {
  mode: 'api-keys' | 'webhooks';
  apiKeys: ClientApiKey[];
  webhooks: ClientWebhook[];
  onCreateApiKey: (label: string) => void;
  onRevokeApiKey: (id: string) => void;
  onAddWebhook: (url: string, events: string) => void;
  onToggleWebhook: (id: string) => void;
}

export function DeveloperView({
  mode,
  apiKeys,
  webhooks,
  onCreateApiKey,
  onRevokeApiKey,
  onAddWebhook,
  onToggleWebhook,
}: DeveloperViewProps) {
  const [newKeyLabel, setNewKeyLabel] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [webhookUrl, setWebhookUrl] = useState('');

  if (mode === 'api-keys') {
    const handleAddKey = (e: FormEvent) => {
      e.preventDefault();
      if (!newKeyLabel.trim()) return;
      onCreateApiKey(newKeyLabel.trim());
      setNewKeyLabel('');
    };

    return (
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
            Developer API Keys
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Kelola kunci autentikasi untuk otomasi OTP maupun pemanggilan endpoint saldo API.
          </p>
        </div>

        <form
          onSubmit={handleAddKey}
          className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row"
        >
          <input
            type="text"
            value={newKeyLabel}
            onChange={(e) => setNewKeyLabel(e.target.value)}
            placeholder="Nama API key (contoh: Script Otomasi TikTok)"
            className="min-h-[40px] flex-1 rounded-lg border border-slate-300 px-3 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-xs font-medium text-white hover:bg-blue-800 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <KeyRound className="h-3.5 w-3.5" />
            <span>Buat API Key</span>
          </button>
        </form>

        <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
          {apiKeys.map((key) => (
            <div
              key={key.id}
              className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center"
            >
              <div>
                <p className="font-display text-sm font-semibold text-slate-900">{key.label}</p>
                <p className="mt-0.5 font-mono text-xs text-slate-600">{key.prefix}</p>
                <p className="mt-1 text-[11px] text-slate-500">
                  Dibuat {key.createdAt} · Terakhir dipakai: {key.lastUsed} · Status:{' '}
                  <span className={key.status === 'active' ? 'text-emerald-700' : 'text-red-700'}>
                    {key.status === 'active' ? 'Aktif' : 'Dicabut'}
                  </span>
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(key.prefix).catch(() => {});
                    setCopiedId(key.id);
                    window.setTimeout(() => setCopiedId(null), 1500);
                  }}
                  className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-slate-200 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  <Copy className="h-3.5 w-3.5" />
                  <span>{copiedId === key.id ? 'Tersalin' : 'Salin'}</span>
                </button>
                {key.status === 'active' && (
                  <button
                    type="button"
                    onClick={() => onRevokeApiKey(key.id)}
                    className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-slate-200 px-3 py-1 text-xs font-medium text-red-700 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Cabut</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const handleAddWh = (e: FormEvent) => {
    e.preventDefault();
    if (!webhookUrl.trim()) return;
    onAddWebhook(webhookUrl.trim(), 'order.paid, otp.received');
    setWebhookUrl('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
          Webhooks
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Terima pemberitahuan HTTP POST otomatis saat pesanan lunas atau OTP diterima.
        </p>
      </div>

      <form
        onSubmit={handleAddWh}
        className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row"
      >
        <input
          type="url"
          value={webhookUrl}
          onChange={(e) => setWebhookUrl(e.target.value)}
          placeholder="https://server-anda.com/webhook/kpt"
          className="min-h-[40px] flex-1 rounded-lg border border-slate-300 px-3 font-mono text-xs text-slate-900 focus:border-blue-700 focus:outline-none"
        />
        <button
          type="submit"
          className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-xs font-medium text-white hover:bg-blue-800 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Webhook className="h-3.5 w-3.5" />
          <span>Tambah Endpoint</span>
        </button>
      </form>

      <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
        {webhooks.map((wh) => (
          <div
            key={wh.id}
            className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center"
          >
            <div className="min-w-0">
              <p className="font-mono text-xs font-semibold text-slate-900 truncate">{wh.url}</p>
              <p className="mt-1 text-xs text-slate-500">
                Event: {wh.events} · Respon terakhir:{' '}
                <span className="font-mono text-slate-700">{wh.lastStatus}</span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => onToggleWebhook(wh.id)}
              className="min-h-[34px] rounded-lg border border-slate-200 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 shrink-0 cursor-pointer"
            >
              {wh.status === 'active' ? 'Aktif (Jeda)' : 'Dijeda (Aktifkan)'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

interface ProfileSecurityViewProps {
  profile: ClientProfile;
  onUpdateProfile: (next: ClientProfile) => void;
}

export function ProfileSecurityView({ profile, onUpdateProfile }: ProfileSecurityViewProps) {
  const [fullName, setFullName] = useState(profile.fullName);
  const [email, setEmail] = useState(profile.email);
  const [company, setCompany] = useState(profile.company);
  const [saved, setSaved] = useState(false);
  const [showSessions, setShowSessions] = useState(false);
  const [passwordSaved, setPasswordSaved] = useState(false);
  const [editingPassword, setEditingPassword] = useState(false);

  const initials =
    fullName
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((s) => s[0]?.toUpperCase())
      .join('') || 'KP';

  const handleSaveProfile = (e: FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      ...profile,
      fullName: fullName.trim() || profile.fullName,
      email: email.trim() || profile.email,
      company: company.trim(),
    });
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2200);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
          Profil &amp; Keamanan
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Kelola identitas akun dan pengaturan keamanan autentikasi Anda.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Left: Profile Form */}
        <form
          onSubmit={handleSaveProfile}
          className="rounded-xl border border-slate-200 bg-white p-6 space-y-4"
        >
          <h2 className="font-display text-base font-semibold text-slate-900">Profil</h2>

          <div className="flex items-center gap-3.5 pt-1">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 font-display text-sm font-bold text-white">
              {initials}
            </span>
            <div>
              <p className="text-xs font-medium text-slate-900">{fullName}</p>
              <p className="text-[11px] text-slate-500">Akun Client KPT Project</p>
            </div>
          </div>

          <div>
            <label htmlFor="prof-name" className="block text-xs font-medium text-slate-700">
              Nama Lengkap
            </label>
            <input
              id="prof-name"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="prof-email" className="block text-xs font-medium text-slate-700">
              Email
            </label>
            <input
              id="prof-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="prof-company" className="block text-xs font-medium text-slate-700">
              Perusahaan (opsional)
            </label>
            <input
              id="prof-company"
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-3 pt-1">
            <button
              type="submit"
              className="min-h-[40px] rounded-lg bg-blue-700 px-4 py-2 text-xs font-medium text-white hover:bg-blue-800 cursor-pointer"
            >
              Simpan Perubahan
            </button>
            {saved && (
              <span className="text-xs font-medium text-emerald-700">Perubahan tersimpan.</span>
            )}
          </div>
        </form>

        {/* Right: Security Settings */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
          <h2 className="font-display text-base font-semibold text-slate-900">Keamanan</h2>

          <div className="divide-y divide-slate-100">
            <div className="flex items-center justify-between gap-4 pb-4">
              <div>
                <p className="text-sm font-medium text-slate-900">Kata Sandi</p>
                <p className="text-xs text-slate-500">
                  {passwordSaved ? 'Kata sandi baru berhasil diperbarui.' : 'Terakhir diubah 3 bulan lalu'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingPassword((p) => !p)}
                className="min-h-[34px] rounded-lg border border-slate-200 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                {editingPassword ? 'Batal' : 'Ubah'}
              </button>
            </div>

            {editingPassword && (
              <div className="py-4 space-y-2.5">
                <input
                  type="password"
                  placeholder="Kata sandi baru (min. 8 karakter)"
                  className="min-h-[38px] w-full rounded-lg border border-slate-300 px-3 text-xs"
                />
                <button
                  type="button"
                  onClick={() => {
                    setEditingPassword(false);
                    setPasswordSaved(true);
                  }}
                  className="min-h-[34px] rounded-lg bg-slate-900 px-3.5 py-1 text-xs font-medium text-white cursor-pointer"
                >
                  Perbarui Sandi
                </button>
              </div>
            )}

            <div className="flex items-center justify-between gap-4 py-4">
              <div>
                <p className="text-sm font-medium text-slate-900">Autentikasi Dua Faktor (2FA)</p>
                <p className="text-xs text-slate-500">
                  Tambahkan kode aplikasi autentikator saat masuk.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={profile.twoFactorEnabled}
                onClick={() =>
                  onUpdateProfile({
                    ...profile,
                    twoFactorEnabled: !profile.twoFactorEnabled,
                  })
                }
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                  profile.twoFactorEnabled ? 'bg-blue-700' : 'bg-slate-200'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-xs transition-transform ${
                    profile.twoFactorEnabled ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between gap-4 py-4">
              <div>
                <p className="text-sm font-medium text-slate-900">Notifikasi Login</p>
                <p className="text-xs text-slate-500">
                  Kirim pemberitahuan email setiap ada perangkat baru masuk.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={profile.loginNotifications}
                onClick={() =>
                  onUpdateProfile({
                    ...profile,
                    loginNotifications: !profile.loginNotifications,
                  })
                }
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                  profile.loginNotifications ? 'bg-blue-700' : 'bg-slate-200'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-xs transition-transform ${
                    profile.loginNotifications ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            <div className="pt-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-slate-900">Sesi Aktif</p>
                  <p className="text-xs text-slate-500 tabular-nums">
                    {ACTIVE_SESSIONS.length} perangkat sedang masuk
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowSessions((s) => !s)}
                  className="min-h-[34px] rounded-lg border border-slate-200 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  {showSessions ? 'Tutup' : 'Kelola'}
                </button>
              </div>

              {showSessions && (
                <ul className="mt-3 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-slate-50">
                  {ACTIVE_SESSIONS.map((sess) => (
                    <li key={sess.id} className="px-3 py-2.5 text-xs">
                      <p className="font-medium text-slate-900">{sess.device}</p>
                      <p className="text-slate-500">
                        {sess.location} · {sess.lastActive}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
