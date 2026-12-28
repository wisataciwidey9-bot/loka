import { useEffect, useState } from 'react';
import {
  Bath,
  BedDouble,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Info,
  MapPin,
  MessageCircle,
  Navigation,
  ShieldCheck,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import {
  GENERAL_RULES,
  WHATSAPP_DISPLAY,
  type Villa,
  buildWaUrl,
} from '../data/catalog';

interface VillaDetailModalProps {
  villa: Villa | null;
  onClose: () => void;
}

export default function VillaDetailModal({
  villa,
  onClose,
}: VillaDetailModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [villa?.id]);

  useEffect(() => {
    if (!villa) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        setActiveIndex((i) => (i + 1) % villa.images.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex(
          (i) => (i - 1 + villa.images.length) % villa.images.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [villa, onClose]);

  if (!villa) return null;

  const waHref = buildWaUrl(
    `Halo Admin LOKA Villa & Getaway Ciwidey (mitra resmi CV Villa Ciwidey), saya ingin cek ketersediaan & harga untuk *${villa.name}* (${villa.location}). Mohon info lebih lanjut, terima kasih!`
  );

  const hasMultiple = villa.images.length > 1;
  const activeImage = villa.images[activeIndex] ?? villa.images[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="villa-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-forest-950/75 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[94svh] w-full max-w-5xl flex-col overflow-hidden rounded-t-2xl bg-cream-50 shadow-2xl sm:max-h-[92svh] sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-cream-300 bg-white px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <p className="text-xs font-medium tracking-wider text-wood-600 uppercase">
              {villa.typeLabel}
              {villa.unitAvailability ? ` · ${villa.unitAvailability}` : ''}
            </p>
            <h3
              id="villa-modal-title"
              className="font-display mt-0.5 truncate text-xl font-semibold text-forest-900 sm:text-2xl"
            >
              {villa.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail penginapan"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cream-300 text-ink-700 transition-colors hover:bg-cream-200 hover:text-ink-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-forest-950">
                <img
                  src={activeImage}
                  alt={`${villa.name} foto ${activeIndex + 1}`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain transition-all duration-300"
                />
                {hasMultiple && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex(
                          (i) =>
                            (i - 1 + villa.images.length) % villa.images.length
                        )
                      }
                      aria-label="Foto sebelumnya"
                      className="absolute top-1/2 left-3 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-forest-950/75 text-white transition-colors hover:bg-forest-950"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((i) => (i + 1) % villa.images.length)
                      }
                      aria-label="Foto berikutnya"
                      className="absolute top-1/2 right-3 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-forest-950/75 text-white transition-colors hover:bg-forest-950"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                    <span className="absolute right-3 bottom-3 rounded-md bg-forest-950/80 px-2.5 py-1 text-xs font-medium text-white tabular-nums">
                      {activeIndex + 1} / {villa.images.length}
                    </span>
                    <span className="absolute bottom-3 left-3 rounded-md bg-forest-950/80 px-2.5 py-1 text-[11px] font-medium text-cream-100">
                      Foto Asli Katalog
                    </span>
                  </>
                )}
              </div>

              {hasMultiple && (
                <div className="mt-3">
                  <div className="mb-2 flex items-center justify-between text-xs text-ink-500">
                    <span className="font-medium text-forest-900">
                      Galeri Lengkap ({villa.images.length} Foto)
                    </span>
                    <span>Klik foto untuk memperbesar</span>
                  </div>
                  <div className="grid grid-cols-5 gap-2 sm:grid-cols-6">
                    {villa.images.map((img, idx) => (
                      <button
                        key={`${img}-${idx}`}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`Lihat foto ${idx + 1}`}
                        className={`relative aspect-square overflow-hidden rounded-lg border-2 bg-cream-200 transition-all ${
                          idx === activeIndex
                            ? 'border-forest-800 opacity-100 ring-1 ring-forest-800/30'
                            : 'border-transparent opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={img}
                          alt={`Thumbnail ${villa.name} ${idx + 1}`}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-5 lg:col-span-6">
              <div>
                <p className="flex items-center gap-1.5 text-sm font-medium text-ink-700">
                  <MapPin className="h-4 w-4 shrink-0 text-wood-600" />
                  <span>{villa.location}</span>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-700">
                  {villa.fullDescription}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 rounded-xl border border-cream-300 bg-white p-4 text-xs sm:text-sm">
                <div className="flex items-start gap-2">
                  <BedDouble className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" />
                  <div>
                    <p className="text-[11px] text-ink-500">Kamar Tidur</p>
                    <p className="font-semibold text-ink-900">
                      {villa.bedrooms}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Bath className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" />
                  <div>
                    <p className="text-[11px] text-ink-500">Kamar Mandi</p>
                    <p className="font-semibold text-ink-900">
                      {villa.bathrooms}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Users className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" />
                  <div>
                    <p className="text-[11px] text-ink-500">Kapasitas</p>
                    <p className="font-semibold text-ink-900">
                      {villa.capacity}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" />
                  <div>
                    <p className="text-[11px] text-ink-500">
                      Check-in / Check-out
                    </p>
                    <p className="font-semibold text-ink-900 tabular-nums">
                      {villa.checkIn} / {villa.checkOut}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-wood-200 bg-cream-100 px-4 py-3">
                <p className="text-xs font-semibold text-wood-700 sm:text-sm">
                  Cek Harga &amp; Ketersediaan via WhatsApp
                </p>
                <p className="mt-0.5 text-xs text-ink-500">
                  Tarif menyesuaikan tanggal weekday, weekend, atau libur
                  panjang.
                </p>
                {villa.extrabedNote && (
                  <p className="mt-2 border-t border-wood-200 pt-2 text-xs font-medium text-ink-700">
                    <strong>Info Extrabed:</strong> {villa.extrabedNote}
                  </p>
                )}
              </div>

              <div>
                <h4 className="text-xs font-semibold tracking-wider text-forest-800 uppercase">
                  Jarak ke Destinasi Wisata
                </h4>
                <div className="mt-2.5 grid grid-cols-1 gap-x-4 gap-y-1.5 sm:grid-cols-2">
                  {villa.distances.map((d) => (
                    <div
                      key={d.name}
                      className="flex items-center justify-between border-b border-cream-200 py-1.5 text-xs"
                    >
                      <span className="flex items-center gap-1.5 text-ink-700">
                        <Navigation className="h-3 w-3 shrink-0 text-forest-600" />
                        {d.name}
                      </span>
                      <span className="shrink-0 font-semibold text-forest-900 tabular-nums">
                        {d.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 border-t border-cream-300 pt-6 md:grid-cols-2">
            <div className="rounded-xl border border-forest-100 bg-forest-50/70 p-4">
              <h4 className="flex items-center gap-2 text-sm font-semibold text-forest-900">
                <CheckCircle2 className="h-4 w-4 text-forest-700" />
                Fasilitas Termasuk
              </h4>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-ink-700 sm:text-sm">
                {villa.included.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-0.5 text-forest-700" aria-hidden="true">
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-cream-300 bg-white p-4">
              <h4 className="flex items-center gap-2 text-sm font-semibold text-wood-700">
                <XCircle className="h-4 w-4 text-wood-600" />
                Belum Termasuk / Catatan
              </h4>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-ink-700 sm:text-sm">
                {villa.excluded.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-0.5 text-wood-600" aria-hidden="true">
                      ✕
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="rounded-xl border border-cream-300 bg-white p-4">
              <h4 className="flex items-center gap-2 text-sm font-semibold text-forest-900">
                <Info className="h-4 w-4 text-wood-600" />
                Akses Jalan &amp; Parkir
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-ink-700 sm:text-sm">
                {villa.accessNote}
              </p>
            </div>

            <div className="rounded-xl border border-cream-300 bg-white p-4">
              <h4 className="flex items-center gap-2 text-sm font-semibold text-forest-900">
                <ShieldCheck className="h-4 w-4 text-forest-700" />
                Tata Tertib Menginap
              </h4>
              <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-ink-700">
                {villa.specialRules?.map((rule) => (
                  <li key={rule} className="font-medium text-wood-700">
                    • {rule}
                  </li>
                ))}
                {GENERAL_RULES.slice(0, 4).map((rule) => (
                  <li key={rule.title}>
                    • <strong>{rule.title}:</strong> {rule.detail}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-cream-300 bg-white px-5 py-3.5 sm:px-6 sm:py-4">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-wa-600 px-5 py-3.5 text-center text-sm font-semibold text-white transition-colors hover:bg-wa-700 sm:text-base"
          >
            <MessageCircle className="h-5 w-5 shrink-0" />
            <span>
              Cek Ketersediaan &amp; Harga via WhatsApp ({WHATSAPP_DISPLAY})
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
