import { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { BRAND_NAME, buildWaUrl } from '../data/catalog';

const NAV_LINKS = [
  { href: '#beranda', label: 'Beranda' },
  { href: '#katalog', label: 'Katalog Penginapan' },
  { href: '#paket-wisata', label: 'Paket Wisata & Outbound' },
  { href: '#tata-tertib', label: 'Tata Tertib' },
  { href: '#kontak', label: 'Kontak' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const waHref = buildWaUrl(
    'Halo Admin LOKA Villa & Getaway Ciwidey (mitra resmi CV Villa Ciwidey), saya ingin konsultasi penginapan & paket wisata di Ciwidey.'
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        scrolled || menuOpen
          ? 'bg-cream-50/95 backdrop-blur-md border-b border-cream-300/80'
          : 'bg-forest-950/30 backdrop-blur-xs border-b border-white/10'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#beranda"
          className="flex shrink-0 items-center gap-2.5 focus:outline-none"
        >
          <img
            src="/assets/catalog/logo.png"
            alt="Logo LOKA Villa & Getaway Ciwidey"
            referrerPolicy="no-referrer"
            className="h-9 w-9 shrink-0 rounded-full object-cover ring-1 ring-white/40"
          />
          <span
            className={`font-display whitespace-nowrap text-lg font-semibold tracking-tight transition-colors ${
              scrolled || menuOpen ? 'text-forest-900' : 'text-white'
            }`}
          >
            {BRAND_NAME}
          </span>
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-6 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`whitespace-nowrap text-sm font-medium transition-colors ${
                scrolled
                  ? 'text-ink-700 hover:text-forest-800'
                  : 'text-white/90 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-wa-600 px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-wa-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wa-600"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">Chat WhatsApp</span>
            <span className="sm:hidden">WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={menuOpen}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors lg:hidden ${
              scrolled || menuOpen
                ? 'border-cream-300 text-ink-900 hover:bg-cream-200/60'
                : 'border-white/25 text-white hover:bg-white/10'
            }`}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-cream-300/80 bg-cream-50 px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Navigasi seluler">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink-900 transition-colors hover:bg-forest-50 hover:text-forest-800"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
