import { useState } from 'react';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import TourGalleryModal from './components/TourGalleryModal';
import TourPackages from './components/TourPackages';
import TrustAndRules from './components/TrustAndRules';
import VillaCatalog from './components/VillaCatalog';
import VillaDetailModal from './components/VillaDetailModal';
import type { TourPackage, Villa } from './data/catalog';

export default function App() {
  const [selectedVilla, setSelectedVilla] = useState<Villa | null>(null);
  const [selectedTour, setSelectedTour] = useState<TourPackage | null>(null);

  return (
    <div className="min-h-screen bg-cream-100 text-ink-900">
      <Navbar />
      <main>
        <Hero />
        <VillaCatalog onSelectVilla={setSelectedVilla} />
        <TourPackages onSelectTour={setSelectedTour} />
        <TrustAndRules />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <VillaDetailModal
        villa={selectedVilla}
        onClose={() => setSelectedVilla(null)}
      />
      <TourGalleryModal
        tour={selectedTour}
        onClose={() => setSelectedTour(null)}
      />
    </div>
  );
}
