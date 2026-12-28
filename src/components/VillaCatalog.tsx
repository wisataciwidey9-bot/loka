import { useMemo, useState } from 'react';
import { BedDouble, Images, MapPin, MessageCircle, Users } from 'lucide-react';
import {
  CATEGORY_OPTIONS,
  VILLAS,
  type Villa,
  type VillaCategory,
  buildWaUrl,
} from '../data/catalog';

interface VillaCatalogProps {
  onSelectVilla: (villa: Villa) => void;
}

export default function VillaCatalog({ onSelectVilla }: VillaCatalogProps) {
  const [activeCategory, setActiveCategory] = useState<VillaCategory>('all');

  const counts = useMemo(() => {
    const map: Record<VillaCategory, number> = {
      all: VILLAS.length,
      'private-pool': 0,
      'sharing-pool': 0,
      rombongan: 0,
      'cottage-homestay': 0,
    };
    for (const v of VILLAS) {
      for (const c of v.categories) {
        map[c] += 1;
      }
    }
    return map;
  }, []);

  const filteredVillas = useMemo(() => {
    if (activeCategory === 'all') return VILLAS;
    return VILLAS.filter((v) => v.categories.includes(activeCategory));
  }, [activeCategory]);

  return (
    <section id="katalog" className="bg-cream-100 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-cream-300 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-wood-600 uppercase">
              Katalog Penginapan · 19 Unit Pilihan
            </p>
            <h2 className="font-display mt-2 text-3xl leading-tight font-semibold tracking-tight text-forest-900 sm:text-4xl">
              Temukan Villa, Cabin &amp; Homestay Sesuai Rencana Liburan Anda
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink-500">
            Klik <strong>Lihat Detail</strong> pada setiap unit untuk membuka
            galeri lengkap minimal 10 foto. Tarif sewa menyesuaikan tanggal
            weekday, weekend, atau high season—cek langsung via WhatsApp resmi.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter kategori penginapan"
          className="mt-8 flex flex-wrap gap-2"
        >
          {CATEGORY_OPTIONS.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'border-forest-800 bg-forest-800 text-white'
                    : 'border-cream-300 bg-cream-50 text-ink-700 hover:border-forest-600 hover:text-forest-800'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-xs tabular-nums ${
                    isActive ? 'text-cream-200' : 'text-ink-500'
                  }`}
                >
                  {counts[cat.id]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredVillas.map((villa) => {
            const waUrl = buildWaUrl(
              `Halo Admin LOKA Villa & Getaway Ciwidey (mitra resmi CV Villa Ciwidey), saya ingin cek harga & ketersediaan untuk *${villa.name}*. Terima kasih!`
            );
            return (
              <article
                key={villa.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-cream-300/90 bg-white transition-shadow duration-300 hover:shadow-md"
              >
                <button
                  type="button"
                  onClick={() => onSelectVilla(villa)}
                  className="relative aspect-square w-full cursor-pointer overflow-hidden bg-cream-200 text-left focus:outline-none"
                  aria-label={`Buka detail dan ${villa.images.length} foto ${villa.name}`}
                >
                  <img
                    src={villa.images[0]}
                    alt={`${villa.name} — ${villa.location}`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/65 to-transparent"
                  />
                  <span className="absolute bottom-3 left-3.5 right-20 truncate text-xs font-medium tracking-wide text-white/95">
                    {villa.typeLabel}
                    {villa.unitAvailability
                      ? ` · ${villa.unitAvailability}`
                      : ''}
                  </span>
                  <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-md bg-forest-950/75 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur-xs tabular-nums">
                    <Images className="h-3 w-3" />
                    {villa.images.length} foto
                  </span>
                </button>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-xl leading-snug font-semibold text-forest-900">
                      {villa.name}
                    </h3>
                    <span className="shrink-0 pt-1 text-xs font-medium text-ink-500 tabular-nums">
                      {String(villa.number).padStart(2, '0')}
                    </span>
                  </div>

                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-ink-500">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-wood-600" />
                    <span className="truncate">{villa.location}</span>
                  </p>

                  <div className="mt-3.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-y border-cream-200 py-3 text-xs font-medium text-ink-700">
                    <span className="inline-flex items-center gap-1.5">
                      <BedDouble className="h-3.5 w-3.5 text-forest-700" />
                      {villa.bedrooms}
                    </span>
                    <span aria-hidden="true" className="text-cream-300">
                      ·
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-forest-700" />
                      {villa.capacity}
                    </span>
                  </div>

                  <p className="mt-3.5 text-sm leading-relaxed text-ink-700">
                    {villa.shortDescription}
                  </p>

                  <ul className="mt-3.5 grid grid-cols-1 gap-1.5 text-xs text-ink-700">
                    {villa.highlights.slice(0, 4).map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="h-1 w-1 shrink-0 rounded-full bg-forest-600"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-5">
                    <p className="mb-3 text-xs font-semibold text-wood-700">
                      Cek Harga &amp; Ketersediaan via WhatsApp
                    </p>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => onSelectVilla(villa)}
                        className="inline-flex items-center justify-center rounded-lg border border-forest-800/30 bg-cream-50 px-3 py-2.5 text-xs font-semibold text-forest-900 transition-colors hover:border-forest-800 hover:bg-forest-50 sm:text-sm"
                      >
                        Lihat Detail
                      </button>
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-wa-600 px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-wa-700 sm:text-sm"
                      >
                        <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>Tanya Harga via WA</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
