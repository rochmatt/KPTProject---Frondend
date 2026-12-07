import { useState } from 'react';
import { Code2, Layers, Mail, Phone, Share2, SlidersHorizontal, Video } from 'lucide-react';
import type { VisualPresetType } from '../types/store';

interface ProductVisualProps {
  name: string;
  imageUrl?: string;
  visualPreset?: VisualPresetType;
  className?: string;
}

export function ProductVisual({ name, imageUrl, visualPreset, className = '' }: ProductVisualProps) {
  const [imageError, setImageError] = useState(false);

  if (imageUrl && !imageError) {
    return (
      <div className={`relative overflow-hidden bg-slate-100 ${className}`}>
        <img
          src={imageUrl}
          alt={name}
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  if (visualPreset === 'otp-email') {
    return (
      <div
        className={`relative flex flex-col justify-between overflow-hidden bg-slate-50 p-5 text-slate-900 ${className}`}
        aria-label={name}
      >
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
            <Mail className="h-3.5 w-3.5 text-blue-700" />
            <span>Inbox Verifikasi OTP</span>
          </div>
          <span className="font-mono text-[11px] text-slate-500 tabular-nums">5–20 detik</span>
        </div>

        <div className="my-auto space-y-2 py-3">
          <div className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5">
            <div className="flex items-center justify-between text-[11px] text-slate-500">
              <span>verify@service-auth.io</span>
              <span className="font-mono">Baru saja</span>
            </div>
            <div className="mt-1 flex items-center justify-between">
              <span className="text-xs font-medium text-slate-800">Kode Verifikasi Email</span>
              <span className="font-mono text-sm font-bold tracking-wider text-blue-700 tabular-nums">
                482 910
              </span>
            </div>
          </div>
          <div className="flex items-center justify-between px-1 text-[11px] text-slate-500">
            <span>Paket 1x · 10x · 50x</span>
            <span>Garansi Ganti Baru</span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 pt-2.5 text-[11px] text-slate-500">
          <span>Kategori: OTP</span>
          <span>Otomatis &amp; Privat</span>
        </div>
      </div>
    );
  }

  if (visualPreset === 'otp-nomor') {
    return (
      <div
        className={`relative flex flex-col justify-between overflow-hidden bg-slate-900 p-5 text-slate-100 ${className}`}
        aria-label={name}
      >
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-200">
            <Phone className="h-3.5 w-3.5 text-blue-400" />
            <span>Gateway SMS Virtual</span>
          </div>
          <span className="font-mono text-[11px] text-slate-400 tabular-nums">+62 &amp; Global</span>
        </div>

        <div className="my-auto space-y-2.5 py-3 font-mono text-xs">
          <div className="flex items-center justify-between rounded-lg border border-slate-700/70 bg-slate-800/80 px-3 py-2.5">
            <span className="text-slate-300">+62 813-xxxx-4821</span>
            <span className="text-blue-400">Aktif</span>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-slate-700/70 bg-slate-800/80 px-3 py-2.5">
            <span className="text-slate-300">Kode OTP SMS</span>
            <span className="font-bold tracking-wider text-white tabular-nums">739-104</span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-slate-800 pt-2.5 text-[11px] text-slate-400">
          <span>Kategori: OTP</span>
          <span>1x OTP &amp; Sewa 30 Hari</span>
        </div>
      </div>
    );
  }

  if (visualPreset === 'akun-fb') {
    return (
      <div
        className={`relative flex flex-col justify-between overflow-hidden bg-slate-50 p-5 text-slate-900 ${className}`}
        aria-label={name}
      >
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
            <Share2 className="h-3.5 w-3.5 text-blue-700" />
            <span>Profil Facebook Privat</span>
          </div>
          <span className="font-mono text-[11px] text-slate-500">2FA Aktif</span>
        </div>

        <div className="my-auto grid grid-cols-2 gap-2.5 py-3">
          <div className="rounded-lg border border-slate-200 bg-white px-3 py-2.5">
            <div className="text-[11px] text-slate-500">Format Login</div>
            <div className="mt-0.5 text-xs font-semibold text-slate-900">UID + Password</div>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white px-3 py-2.5">
            <div className="text-[11px] text-slate-500">Keamanan</div>
            <div className="mt-0.5 font-mono text-xs font-semibold text-blue-700">Secret 2FA</div>
          </div>
          <div className="col-span-2 rounded-lg border border-slate-200 bg-white px-3 py-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-600">Pilihan Varian</span>
              <span className="font-medium text-slate-900">Fresh · Aged Matang</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 pt-2.5 text-[11px] text-slate-500">
          <span>Kategori: Akun</span>
          <span>Termasuk Akses Email</span>
        </div>
      </div>
    );
  }

  if (visualPreset === 'akun-tiktok') {
    return (
      <div
        className={`relative flex flex-col justify-between overflow-hidden bg-slate-900 p-5 text-slate-100 ${className}`}
        aria-label={name}
      >
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-200">
            <Video className="h-3.5 w-3.5 text-blue-400" />
            <span>Akun TikTok Kreator</span>
          </div>
          <span className="font-mono text-[11px] text-slate-400">Terverifikasi</span>
        </div>

        <div className="my-auto space-y-2.5 py-3">
          <div className="flex items-center justify-between rounded-lg border border-slate-700/70 bg-slate-800/80 px-3 py-2 text-xs">
            <span className="text-slate-300">Status Kanal</span>
            <span className="font-medium text-blue-400">Siap Unggah &amp; Affiliate</span>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-slate-700/70 bg-slate-800/80 px-3 py-2 text-xs">
            <span className="text-slate-300">Pasangan Terbaik</span>
            <span className="font-mono text-slate-200">KPT Uploader</span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-slate-800 pt-2.5 text-[11px] text-slate-400">
          <span>Kategori: Akun</span>
          <span>Fresh &amp; Siap Live</span>
        </div>
      </div>
    );
  }

  if (visualPreset === 'api-console') {
    return (
      <div
        className={`relative flex flex-col justify-between overflow-hidden bg-slate-900 p-5 text-slate-100 ${className}`}
        aria-label={name}
      >
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
            <Code2 className="h-3.5 w-3.5 text-blue-400" />
            <span>api.kptproject.com/v1</span>
          </div>
          <span className="text-[11px] font-mono text-slate-400 tabular-nums">HTTPS 200</span>
        </div>

        <div className="my-auto space-y-2.5 py-3 font-mono text-xs">
          <div className="flex items-center justify-between rounded-md bg-slate-800/80 px-3 py-2 border border-slate-700/60">
            <span className="text-slate-300">model-routing</span>
            <span className="text-blue-400">aktif · multi-tier</span>
          </div>
          <div className="flex items-center justify-between rounded-md bg-slate-800/80 px-3 py-2 border border-slate-700/60">
            <span className="text-slate-300">spend-guard</span>
            <span className="text-slate-200 tabular-nums">$10.00 / $30.00</span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-slate-800 pt-2.5 text-[11px] font-mono text-slate-400">
          <span>SDK: TypeScript · Python</span>
          <span>SSE Stream</span>
        </div>
      </div>
    );
  }

  if (visualPreset === 'workflow-pack') {
    return (
      <div
        className={`relative flex flex-col justify-between overflow-hidden bg-slate-100 p-5 text-slate-900 ${className}`}
        aria-label={name}
      >
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
            <SlidersHorizontal className="h-3.5 w-3.5 text-blue-700" />
            <span>Encoding Profile Suite</span>
          </div>
          <span className="text-[11px] font-mono text-slate-500 tabular-nums">24 PRESET</span>
        </div>

        <div className="my-auto grid grid-cols-2 gap-2.5 py-3">
          {[
            { label: 'TikTok 1080p60', rate: '18 Mbps' },
            { label: 'Reels 4K30', rate: '28 Mbps' },
            { label: 'Low-Light Fix', rate: '10-bit' },
            { label: 'Sharp Photo', rate: 'sRGB' },
          ].map((preset) => (
            <div
              key={preset.label}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2"
            >
              <div className="text-xs font-medium text-slate-900 truncate">{preset.label}</div>
              <div className="text-[11px] font-mono text-slate-500 tabular-nums mt-0.5">{preset.rate}</div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 pt-2.5 text-[11px] text-slate-500">
          <span>.kptpreset · .json</span>
          <span>Update Berkala</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden bg-slate-100 p-6 text-center ${className}`}
      aria-label={name}
    >
      <Layers className="mb-2 h-6 w-6 text-blue-700" />
      <p className="font-display text-sm font-semibold text-slate-900">{name}</p>
      <p className="mt-1 text-xs text-slate-500">Produk Digital Resmi KPT Project</p>
    </div>
  );
}
