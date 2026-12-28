import { MessageCircle } from 'lucide-react';
import { buildWaUrl } from '../data/catalog';

export default function FloatingWhatsApp() {
  const waHref = buildWaUrl(
    'Halo Admin LOKA Villa & Getaway Ciwidey (mitra resmi CV Villa Ciwidey), saya ingin tanya harga & ketersediaan penginapan di Ciwidey.'
  );

  return (
    <a
      href={waHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat WhatsApp LOKA Villa & Getaway Ciwidey"
      className="fixed right-4 bottom-4 z-30 inline-flex items-center gap-2 rounded-full bg-wa-600 px-4 py-3 text-sm font-semibold text-white shadow-lg transition-transform duration-200 hover:scale-[1.03] hover:bg-wa-700 sm:right-6 sm:bottom-6"
    >
      <MessageCircle className="h-5 w-5 shrink-0" />
      <span className="hidden sm:inline">Chat WhatsApp</span>
    </a>
  );
}
