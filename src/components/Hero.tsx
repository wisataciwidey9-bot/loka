import { ArrowDown, ArrowRight, ShieldCheck } from 'lucide-react';
import {
  BRAND_TAGLINE,
  HERO_TRUST_BADGE,
  TRUST_BADGE_FULL,
} from '../data/catalog';

export default function Hero() {
  return (
    <section
      id="beranda"
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-forest-950 pt-24 pb-12 sm:items-center sm:pt-28 sm:pb-16"
    >
      <img
        src="/assets/catalog/p401.jpg"
        alt="Hamparan kebun teh Rancabali dan deretan villa pegunungan Ciwidey disinari matahari pagi"
        referrerPolicy="no-referrer"
        className="absolute inset-0 h-full w-full object-cover object-[50%_55%]"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-forest-950/92 via-forest-950/55 to-forest-950/35 sm:bg-gradient-to-r sm:from-forest-950/88 sm:via-forest-950/55 sm:to-forest-950/20"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-medium tracking-[0.14em] text-cream-200 uppercase">
            {BRAND_TAGLINE}
          </p>

          <div className="mb-6 inline-flex max-w-full items-center gap-2 rounded-lg border border-cream-200/30 bg-forest-950/65 px-3.5 py-2 text-xs font-medium text-cream-50 backdrop-blur-sm sm:text-sm">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#86D2A2]" />
            <span>{HERO_TRUST_BADGE}</span>
          </div>

          <h1 className="font-display text-4xl leading-[1.08] font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Liburan Sejuk &amp; Tenang di Pegunungan Ciwidey &amp; Rancabali
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-cream-100/90 sm:text-lg">
            Temukan 19 pilihan villa, cabin kayu, cottage, dan homestay dekat
            Kawah Putih serta kebun teh—lengkap dengan paket wisata alam &amp;
            outbound resmi untuk keluarga maupun rombongan.
          </p>

          <p className="mt-4 text-xs leading-relaxed font-medium text-cream-200/90 sm:text-sm">
            {TRUST_BADGE_FULL}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#katalog"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-forest-900 transition-colors hover:bg-cream-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-base"
            >
              Lihat Katalog Villa
              <ArrowDown className="h-4 w-4" />
            </a>

            <a
              href="#paket-wisata"
              className="inline-flex items-center gap-2 border-b border-cream-200/70 pb-1 text-sm font-medium text-white transition-colors hover:border-white hover:text-cream-100 sm:text-base"
            >
              Paket Wisata &amp; Outbound
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/20 pt-6 text-sm text-cream-100/90 tabular-nums">
            <span>
              <strong className="font-semibold text-white">19</strong> Unit
              Penginapan
            </span>
            <span aria-hidden="true" className="text-white/40">
              ·
            </span>
            <span>
              <strong className="font-semibold text-white">4</strong> Paket
              Wisata Alam
            </span>
            <span aria-hidden="true" className="text-white/40">
              ·
            </span>
            <span>
              Kapasitas <strong className="font-semibold text-white">2–50+</strong>{' '}
              Tamu
            </span>
            <span aria-hidden="true" className="text-white/40">
              ·
            </span>
            <span>
              <strong className="font-semibold text-white">3–30 mnt</strong> ke
              Kawah Putih
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
