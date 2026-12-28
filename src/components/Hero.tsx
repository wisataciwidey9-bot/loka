import { ArrowDown, ArrowRight, ShieldCheck } from 'lucide-react';
import {
  BRAND_TAGLINE,
  HERO_CABINS_IMAGE,
  HERO_MAIN_IMAGE,
  HERO_TRUST_BADGE,
  HERO_WOOD_IMAGE,
  TRUST_BADGE_FULL,
} from '../data/catalog';

export default function Hero() {
  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-forest-950 pt-24 pb-14 text-white sm:pt-28 sm:pb-16 lg:flex lg:min-h-[100svh] lg:items-center lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(46,94,65,0.45),transparent_50%),radial-gradient(circle_at_85%_80%,rgba(107,74,46,0.22),transparent_45%)]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-6">
          <p className="mb-4 text-sm font-medium tracking-[0.16em] text-cream-200 uppercase">
            {BRAND_TAGLINE}
          </p>

          <div className="mb-6 inline-flex max-w-full items-center gap-2 rounded-lg border border-cream-200/25 bg-forest-900/80 px-3.5 py-2 text-xs font-medium text-cream-50 sm:text-sm">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#86D2A2]" />
            <span>{HERO_TRUST_BADGE}</span>
          </div>

          <h1 className="font-display text-4xl leading-[1.08] font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
            Liburan Sejuk &amp; Tenang di Pegunungan Ciwidey &amp; Rancabali
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-cream-100/90 sm:text-lg">
            Foto asli langsung dari unit di lokasi: jelajahi 19 pilihan villa,
            cabin kayu, cottage, dan homestay dekat Kawah Putih serta kebun
            teh—lengkap dengan paket wisata alam &amp; outbound terpercaya.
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

          <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/15 pt-5 text-sm text-cream-100/90 tabular-nums">
            <span>
              <strong className="font-semibold text-white">19</strong> Unit
              Penginapan
            </span>
            <span aria-hidden="true" className="text-white/35">
              ·
            </span>
            <span>
              <strong className="font-semibold text-white">4</strong> Paket
              Wisata Alam
            </span>
            <span aria-hidden="true" className="text-white/35">
              ·
            </span>
            <span>
              Kapasitas{' '}
              <strong className="font-semibold text-white">2–50+</strong> Tamu
            </span>
            <span aria-hidden="true" className="text-white/35">
              ·
            </span>
            <span>
              <strong className="font-semibold text-white">3–30 mnt</strong> ke
              Kawah Putih
            </span>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-3 lg:col-span-6 lg:gap-4">
          <div className="col-span-7 overflow-hidden rounded-2xl border border-white/10 bg-forest-900 shadow-2xl">
            <img
              src={HERO_MAIN_IMAGE}
              alt="Pemandangan asli kebun teh Rancabali dan deretan villa Ciwidey disinari matahari pagi"
              referrerPolicy="no-referrer"
              className="aspect-[3/4] h-full w-full object-cover"
            />
          </div>
          <div className="col-span-5 flex flex-col gap-3 lg:gap-4">
            <div className="flex-1 overflow-hidden rounded-2xl border border-white/10 bg-forest-900 shadow-xl">
              <img
                src={HERO_CABINS_IMAGE}
                alt="Foto asli Cabin Bulat Connecting di atas kolam berlatar pegunungan Ciwidey"
                referrerPolicy="no-referrer"
                className="aspect-[4/5] h-full w-full object-cover"
              />
            </div>
            <div className="flex-1 overflow-hidden rounded-2xl border border-white/10 bg-forest-900 shadow-xl">
              <img
                src={HERO_WOOD_IMAGE}
                alt="Foto asli Rumah Kayu Rancabali dengan sinar matahari pagi menembus pepohonan"
                referrerPolicy="no-referrer"
                className="aspect-[4/5] h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
