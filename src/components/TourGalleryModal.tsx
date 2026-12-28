import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle, X } from 'lucide-react';
import { WHATSAPP_DISPLAY, type TourPackage, buildWaUrl } from '../data/catalog';

interface TourGalleryModalProps {
  tour: TourPackage | null;
  onClose: () => void;
}

export default function TourGalleryModal({
  tour,
  onClose,
}: TourGalleryModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [tour?.id]);

  useEffect(() => {
    if (!tour) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        setActiveIndex((i) => (i + 1) % tour.images.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex(
          (i) => (i - 1 + tour.images.length) % tour.images.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [tour, onClose]);

  if (!tour) return null;

  const activeImage = tour.images[activeIndex] ?? tour.images[0];
  const waHref = buildWaUrl(tour.waMessage);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="tour-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-forest-950/75 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[94svh] w-full max-w-4xl flex-col overflow-hidden rounded-t-2xl bg-cream-50 shadow-2xl sm:max-h-[90svh] sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-cream-300 bg-white px-5 py-4 sm:px-6">
          <div>
            <p className="text-xs font-medium tracking-wider text-wood-600 uppercase">
              {tour.subtitle}
            </p>
            <h3
              id="tour-modal-title"
              className="font-display mt-0.5 text-xl font-semibold text-forest-900 sm:text-2xl"
            >
              {tour.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup galeri paket"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cream-300 text-ink-700 transition-colors hover:bg-cream-200 hover:text-ink-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-forest-950">
            <img
              src={activeImage}
              alt={`${tour.name} foto ${activeIndex + 1}`}
              referrerPolicy="no-referrer"
              className="h-full w-full object-contain"
            />
            <button
              type="button"
              onClick={() =>
                setActiveIndex(
                  (i) => (i - 1 + tour.images.length) % tour.images.length
                )
              }
              aria-label="Foto sebelumnya"
              className="absolute top-1/2 left-3 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-forest-950/75 text-white hover:bg-forest-950"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() =>
                setActiveIndex((i) => (i + 1) % tour.images.length)
              }
              aria-label="Foto berikutnya"
              className="absolute top-1/2 right-3 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-forest-950/75 text-white hover:bg-forest-950"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <span className="absolute right-3 bottom-3 rounded-md bg-forest-950/80 px-2.5 py-1 text-xs font-medium text-white tabular-nums">
              {activeIndex + 1} / {tour.images.length}
            </span>
            <span className="absolute bottom-3 left-3 rounded-md bg-forest-950/80 px-2.5 py-1 text-[11px] font-medium text-cream-100">
              Dokumentasi Asli
            </span>
          </div>

          <div className="mt-4 grid grid-cols-5 gap-2 sm:grid-cols-7">
            {tour.images.map((img, idx) => (
              <button
                key={`${img}-${idx}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Lihat foto ${idx + 1}`}
                className={`relative aspect-square overflow-hidden rounded-lg border-2 bg-cream-200 transition-all ${
                  idx === activeIndex
                    ? 'border-forest-800 opacity-100'
                    : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <img
                  src={img}
                  alt={`Thumbnail ${tour.name} ${idx + 1}`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-cream-300 bg-white px-5 py-3.5 sm:px-6 sm:py-4">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-wa-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-wa-700 sm:text-base"
          >
            <MessageCircle className="h-5 w-5 shrink-0" />
            <span>Pesan Paket via WhatsApp ({WHATSAPP_DISPLAY})</span>
          </a>
        </div>
      </div>
    </div>
  );
}
