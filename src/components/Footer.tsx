import { Clock, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import {
  BRAND_FULL_NAME,
  BRAND_TAGLINE,
  PARTNER_LEGAL_NAME,
  TRUST_BADGE_FULL,
  WHATSAPP_DISPLAY,
  buildWaUrl,
} from '../data/catalog';

export default function Footer() {
  const waHref = buildWaUrl(
    'Halo Admin LOKA Villa & Getaway Ciwidey (mitra resmi CV Villa Ciwidey), saya ingin menanyakan ketersediaan penginapan atau paket wisata.'
  );

  return (
    <footer
      id="kontak"
      className="border-t border-forest-800 bg-forest-950 text-cream-100"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <img
                src="/assets/catalog/logo.png"
                alt={`Logo ${BRAND_FULL_NAME}`}
                referrerPolicy="no-referrer"
                className="h-11 w-11 rounded-full object-cover ring-1 ring-white/25"
              />
              <div>
                <p className="font-display text-xl font-semibold text-white">
                  {BRAND_FULL_NAME}
                </p>
                <p className="text-xs tracking-[0.1em] text-cream-200/80 uppercase">
                  {BRAND_TAGLINE}
                </p>
              </div>
            </div>

            <div className="mt-5 inline-flex items-start gap-2.5 rounded-lg border border-white/15 bg-forest-900/70 px-3.5 py-2.5">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#86D2A2]" />
              <p className="text-xs leading-relaxed font-semibold text-white">
                {TRUST_BADGE_FULL}
              </p>
            </div>

            <p className="mt-4 max-w-sm text-xs leading-relaxed text-cream-200/75">
              Syarat &amp; Ketentuan Umum: Wajib KTP asli saat check-in, khusus
              keluarga/pasangan sah, larangan alkohol &amp; narkoba, serta batas
              jam tenang/karaoke pukul 22.00 WIB.
            </p>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-cream-200 uppercase">
              Navigasi
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cream-100/85">
              <li>
                <a href="#beranda" className="transition-colors hover:text-white">
                  Beranda
                </a>
              </li>
              <li>
                <a href="#katalog" className="transition-colors hover:text-white">
                  Katalog Penginapan (19 Unit)
                </a>
              </li>
              <li>
                <a
                  href="#paket-wisata"
                  className="transition-colors hover:text-white"
                >
                  Paket Wisata &amp; Outbound
                </a>
              </li>
              <li>
                <a
                  href="#tata-tertib"
                  className="transition-colors hover:text-white"
                >
                  Tata Tertib &amp; Ketentuan
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-cream-200 uppercase">
              Kontak Resmi &amp; Reservasi
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-cream-100/85">
              <li className="flex items-start gap-2.5">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#86D2A2]" />
                <div>
                  <p className="text-xs text-cream-200/70">WhatsApp Resmi</p>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-white tabular-nums hover:underline"
                  >
                    {WHATSAPP_DISPLAY}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#86D2A2]" />
                <span>
                  Kawasan Wisata Ciwidey &amp; Rancabali, Kabupaten Bandung,
                  Jawa Barat
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#86D2A2]" />
                <span className="tabular-nums">
                  Check-in 14.00 WIB · Check-out 12.00 WIB
                </span>
              </li>
            </ul>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-wa-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-wa-700 sm:w-auto"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              <span>Hubungi Admin ({WHATSAPP_DISPLAY})</span>
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-cream-200/65 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {BRAND_FULL_NAME} · Bekerjasama resmi
            dengan {PARTNER_LEGAL_NAME}.
          </p>
          <p>
            Hanya lakukan transaksi melalui admin resmi {WHATSAPP_DISPLAY}.
          </p>
        </div>
      </div>
    </footer>
  );
}
