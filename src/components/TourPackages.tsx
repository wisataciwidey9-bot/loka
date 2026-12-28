import { Images, MessageCircle } from 'lucide-react';
import { TOUR_PACKAGES, type TourPackage, buildWaUrl } from '../data/catalog';

interface TourPackagesProps {
  onSelectTour: (tour: TourPackage) => void;
}

export default function TourPackages({ onSelectTour }: TourPackagesProps) {
  return (
    <section
      id="paket-wisata"
      className="border-t border-cream-300 bg-cream-50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-cream-300 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-wood-600 uppercase">
              Aktivitas &amp; Petualangan Alam
            </p>
            <h2 className="font-display mt-2 text-3xl leading-tight font-semibold tracking-tight text-forest-900 sm:text-4xl">
              Paket Wisata &amp; Outbound Ciwidey
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink-500">
            Lengkapi momen menginap Anda bersama keluarga, komunitas, atau
            perusahaan dengan pilihan aktivitas outdoor resmi di jalur kebun teh
            dan sungai alami Ciwidey. Klik foto untuk melihat galeri lengkap.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {TOUR_PACKAGES.map((pkg) => {
            const waHref = buildWaUrl(pkg.waMessage);
            return (
              <article
                key={pkg.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-cream-300 bg-white transition-shadow duration-300 hover:shadow-md"
              >
                <button
                  type="button"
                  onClick={() => onSelectTour(pkg)}
                  aria-label={`Lihat galeri ${pkg.images.length} foto ${pkg.name}`}
                  className="relative aspect-square w-full cursor-pointer overflow-hidden bg-cream-200 text-left focus:outline-none"
                >
                  <img
                    src={pkg.images[0]}
                    alt={`${pkg.name} di Ciwidey`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/60 to-transparent"
                  />
                  <span className="absolute right-3.5 bottom-3 inline-flex items-center gap-1.5 rounded-md bg-forest-950/75 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-xs tabular-nums">
                    <Images className="h-3.5 w-3.5" />
                    {pkg.images.length} foto
                  </span>
                </button>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold tracking-wider text-wood-600 uppercase">
                    {pkg.subtitle}
                  </p>
                  <h3 className="font-display mt-1 text-2xl font-semibold text-forest-900">
                    {pkg.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-700">
                    {pkg.description}
                  </p>

                  <div className="mt-5 space-y-2.5 border-y border-cream-200 py-4">
                    {pkg.pricingOptions.map((opt) => (
                      <div
                        key={opt.label}
                        className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5"
                      >
                        <div>
                          <p className="text-sm font-medium text-ink-900">
                            {opt.label}
                          </p>
                          {opt.detail && (
                            <p className="text-xs text-ink-500">{opt.detail}</p>
                          )}
                        </div>
                        <span className="text-sm font-bold text-forest-800 tabular-nums sm:text-base">
                          {opt.price}
                        </span>
                      </div>
                    ))}
                  </div>

                  <ul className="mt-4 space-y-1.5 text-xs leading-relaxed text-ink-700 sm:text-sm">
                    {pkg.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-0.5 font-semibold text-forest-700"
                        >
                          ✓
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {pkg.note && (
                    <p className="mt-3 text-xs leading-relaxed text-wood-700">
                      {pkg.note}
                    </p>
                  )}

                  <div className="mt-auto grid grid-cols-1 gap-2.5 pt-6 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => onSelectTour(pkg)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-forest-800/30 bg-cream-50 px-4 py-3 text-sm font-semibold text-forest-900 transition-colors hover:border-forest-800 hover:bg-forest-50"
                    >
                      <Images className="h-4 w-4 shrink-0" />
                      <span>Lihat Galeri</span>
                    </button>
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-wa-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-wa-700"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" />
                      <span>Pesan via WA</span>
                    </a>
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
