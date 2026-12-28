export type VillaCategory =
  | 'all'
  | 'private-pool'
  | 'sharing-pool'
  | 'rombongan'
  | 'cottage-homestay';

export interface CategoryOption {
  id: VillaCategory;
  label: string;
}

export interface AttractionDistance {
  name: string;
  time: string;
}

export interface Villa {
  id: string;
  number: number;
  name: string;
  location: string;
  unitAvailability?: string;
  categories: Exclude<VillaCategory, 'all'>[];
  typeLabel: string;
  bedrooms: string;
  bathrooms: string;
  capacity: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  included: string[];
  excluded: string[];
  images: string[];
  checkIn: string;
  checkOut: string;
  distances: AttractionDistance[];
  accessNote: string;
  extrabedNote?: string;
  specialRules?: string[];
}

export interface TourPackage {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  pricingOptions: { label: string; price: string; detail?: string }[];
  highlights: string[];
  note?: string;
  images: string[];
  waMessage: string;
}

export const WHATSAPP_NUMBER = '6282295056408';
export const WHATSAPP_DISPLAY = '0822-9505-6408';
export const BRAND_NAME = 'LOKA Villa & Getaway';
export const BRAND_FULL_NAME = 'LOKA Villa & Getaway Ciwidey';
export const BRAND_TAGLINE = 'Stay • Relax • Explore';
export const PARTNER_LEGAL_NAME = 'CV Villa Ciwidey';
export const HERO_MAIN_IMAGE = '/assets/covers-real/hero_main.jpg';
export const HERO_CABINS_IMAGE = '/assets/covers-real/hero_cabins.jpg';
export const HERO_WOOD_IMAGE = '/assets/covers-real/hero_wood.jpg';
export const TRUST_BADGE_FULL =
  '100% Amanah • No Tipu-Tipu • LOKA Villa & Getaway Ciwidey bekerjasama resmi dengan Badan Hukum Legal CV (CV Villa Ciwidey)';
export const HERO_TRUST_BADGE =
  'Bekerjasama Resmi CV Villa Ciwidey • 100% Amanah & Anti Penipuan';

export function buildWaUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

const pdfImgs = (pages: number[]) =>
  pages.map((p) => `/assets/catalog/p${p}.jpg`);

export const CATEGORY_OPTIONS: CategoryOption[] = [
  { id: 'all', label: 'Semua' },
  { id: 'private-pool', label: 'Private Pool' },
  { id: 'sharing-pool', label: 'Sharing Pool' },
  { id: 'rombongan', label: 'Kapasitas Besar / Rombongan' },
  { id: 'cottage-homestay', label: 'Cottage / Cabin / Homestay' },
];

export const GENERAL_RULES: { title: string; detail: string }[] = [
  {
    title: 'Identitas Resmi & Status Tamu',
    detail:
      'Wajib menunjukkan KTP asli saat check-in. Khusus rombongan keluarga, instansi, atau pasangan sah (suami-istri).',
  },
  {
    title: 'Jam Check-In & Check-Out',
    detail:
      'Check-in mulai pukul 14.00 WIB dan check-out paling lambat pukul 12.00 WIB. Penitipan barang dapat dikonfirmasi terlebih dahulu.',
  },
  {
    title: 'Larangan Alkohol & Narkoba',
    detail:
      'Dilarang keras membawa atau mengonsumsi minuman keras, obat-obatan terlarang, serta aktivitas yang melanggar norma & hukum.',
  },
  {
    title: 'Jam Tenang & Karaoke',
    detail:
      'Penggunaan karaoke dan pengeras suara dibatasi hingga pukul 22.00 WIB demi kenyamanan bersama lingkungan sekitar.',
  },
  {
    title: 'Menjaga Kebersihan & Fasilitas',
    detail:
      'Tamu wajib menjaga keutuhan fasilitas vila. Kerusakan akibat kelalaian atau pelanggaran aturan merokok di dalam ruangan akan dikenakan biaya penggantian.',
  },
  {
    title: 'Konfirmasi Pemesanan Resmi',
    detail:
      'Seluruh cek harga, ketersediaan tanggal, dan pembayaran resmi hanya dilakukan melalui admin WhatsApp LOKA Villa & Getaway Ciwidey (mitra resmi CV Villa Ciwidey) di 0822-9505-6408.',
  },
];

export const TRUST_PILLARS = [
  {
    number: '01',
    title: 'Bekerjasama Resmi dengan Badan Hukum CV',
    description:
      'LOKA Villa & Getaway Ciwidey beroperasi bekerjasama resmi dengan CV Villa Ciwidey dengan kontak admin terverifikasi—amanah dan bebas risiko penipuan.',
  },
  {
    number: '02',
    title: 'Lokasi Strategis Dekat Wisata Ciwidey',
    description:
      'Mayoritas unit berada hanya 3–30 menit dari Kawah Putih, Ranca Upas, Situ Patenggang, Pemandian Air Panas Walini, dan Jembatan Rengganis.',
  },
  {
    number: '03',
    title: 'Pilihan Lengkap 2 hingga 50+ Orang',
    description:
      'Tersedia 19 pilihan unit mulai dari cabin romantis berdua, vila keluarga dengan private pool & jacuzzi, hingga barak dan kompleks rombongan besar.',
  },
  {
    number: '04',
    title: 'Layanan Responsif via WhatsApp',
    description:
      'Konsultasikan kebutuhan tanggal, jumlah tamu, dan paket aktivitas secara langsung. Admin ramah siap membantu mencarikan unit paling sesuai.',
  },
];

export const VILLAS: Villa[] = [
  {
    id: 'villa-modern-private-pool-jacuzzi',
    number: 1,
    name: 'Villa Modern Private Pool & Jacuzzi',
    location: 'Ciwidey, Bandung Selatan',
    categories: ['private-pool'],
    typeLabel: 'Private Pool & Jacuzzi',
    bedrooms: '3 Kamar Tidur',
    bathrooms: '3 Kamar Mandi + Bathtub',
    capacity: 'Keluarga / Grup',
    shortDescription:
      'Vila berarsitektur modern dengan kolam renang pribadi, jacuzzi air hangat, dan ruang keluarga luas berlangit-langit tinggi.',
    fullDescription:
      'Dirancang untuk liburan privat yang hangat dan berkesan di sejuknya udara Ciwidey. Dilengkapi kolam renang pribadi, jacuzzi air hangat untuk relaksasi, karaoke keluarga, serta dapur siap pakai. Cocok bagi keluarga yang mengutamakan kenyamanan dan privasi penuh.',
    highlights: [
      'Private Pool (06.00–21.00)',
      'Jacuzzi Air Hangat',
      'Bathtub & WiFi',
      'Karaoke s.d. 22.00',
    ],
    included: [
      '3 Kamar Tidur nyaman',
      '3 Kamar Mandi dengan bathtub & air hangat',
      'Private Pool pribadi (operasional 06.00–21.00 WIB)',
      'Jacuzzi air hangat privat',
      'Fasilitas karaoke (s.d. 22.00 WIB)',
      'Koneksi WiFi & ruang keluarga luas',
      'Dapur lengkap, kulkas, dispenser & galon',
    ],
    excluded: [
      'Sarapan pagi (Non-Breakfast)',
      'Perlengkapan mandi pribadi (toiletries & handuk)',
    ],
    images: [
      '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.13.29_1ed33a78.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.13.30_9346ed5d.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.13.34__2__c488eedd.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.13.34_55ff28ed.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.13.34__3__731dab26.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.13.35_0c8dc30b.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.13.34__1__f01bee50.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.13.35__1__dabf247a.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.13.35__2__1a153ee0.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.13.33__2__91a77f4e.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.13.33_4ee243a4.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.13.33__1__432ebac4.jpeg',
    ],
    checkIn: '14.00 WIB',
    checkOut: '12.00 WIB',
    distances: [
      { name: 'Kawah Putih', time: '30 menit' },
      { name: 'Ranca Upas', time: '30 menit' },
      { name: 'Kebun Teh Rancabali', time: '35 menit' },
      { name: 'Situ Patenggang', time: '40 menit' },
      { name: 'Jembatan Rengganis', time: '45 menit' },
    ],
    accessNote:
      'Akses kendaraan pribadi nyaman. Pengecekan kebersihan kolam dilakukan pukul 08.00–11.00 & 15.00–20.00 WIB.',
    specialRules: [
      'Jam operasional kolam renang pribadi pukul 06.00–21.00 WIB.',
      'Karaoke maksimal hingga pukul 22.00 WIB.',
    ],
  },
  {
    id: 'villa-putih-mountains',
    number: 2,
    name: 'Villa Putih Mountains',
    location: 'Kawasan Rancabali, Ciwidey',
    categories: ['sharing-pool'],
    typeLabel: 'Sharing Pool',
    bedrooms: '2 Kamar Tidur',
    bathrooms: '2 Kamar Mandi Waterheater',
    capacity: 'Keluarga (incl. Breakfast 4 porsi)',
    shortDescription:
      'Vila bernuansa putih bersih dengan panorama pegunungan terbuka, meja billiard, sharing pool, dan sarapan 4 porsi.',
    fullDescription:
      'Pilihan favorit untuk liburan keluarga kecil di dekat Kawah Putih. Menghadirkan suasana cerah berlatar pegunungan hijau, dilengkapi meja billiard, karaoke portable, kolam renang sharing, dan sarapan hangat untuk 4 orang. Karena peminat tinggi, disarankan reservasi lebih awal.',
    highlights: [
      'View Pegunungan',
      'Sharing Pool & Billiard',
      'Breakfast 4 Porsi',
      '15 mnt ke Kawah Putih',
    ],
    included: [
      '2 Kamar Tidur nyaman',
      '2 Kamar Mandi dengan waterheater',
      'Akses kolam renang sharing',
      'Meja billiard & karaoke portable (s.d. 22.00 WIB)',
      'Sarapan pagi (breakfast) untuk 4 porsi',
      'Dapur & dispenser air minum',
    ],
    excluded: [
      'Extrabed (tersedia berbayar sesuai kebutuhan)',
      'Perlengkapan mandi pribadi',
    ],
    images: [
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_07.56.34_94e171f7.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_07.57.34_440d845d.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_07.56.30_66ab464d.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_07.56.34__1__65cd9d7e.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_07.57.29_30086502.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_07.56.34__2__1447ed39.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_07.57.38__1__d46466d5.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_07.56.31__1__95ea3951.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_07.56.31_d832917c.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_07.57.38_90894acb.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_07.56.33__1__b364964c.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_07.57.39_625bc2fa.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_07.56.31__2__8d4e33f4.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_07.56.32_8d85bdd8.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_07.56.33_4b0e8f8a.jpeg',
    ],
    checkIn: '14.00 WIB',
    checkOut: '12.00 WIB',
    distances: [
      { name: 'Kawah Putih', time: '15 menit' },
      { name: 'Ranca Upas', time: '15 menit' },
      { name: 'Situ Patenggang', time: '20 menit' },
      { name: 'Jembatan Rengganis', time: '30 menit' },
    ],
    accessNote:
      'Lokasi dekat jalur wisata utama Rancabali. Disarankan melakukan pemesanan sekitar 3 minggu sebelum tanggal menginap.',
    extrabedNote:
      'Extrabed Rp 150.000/set (kapasitas 2–3 orang) · Rp 100.000/set (kapasitas 1–2 orang).',
    specialRules: ['Karaoke portable dibatasi hingga pukul 22.00 WIB.'],
  },
  {
    id: 'villa-arjuna-no-3',
    number: 3,
    name: 'Villa Arjuna No. 3',
    location: 'Jl. Legok Kondang, Warung Palu, Ciwidey',
    unitAvailability: 'Tersedia 3 unit (s.d. 50 org)',
    categories: ['rombongan'],
    typeLabel: 'Villa Keluarga / Rombongan',
    bedrooms: '2 Kamar Tidur',
    bathrooms: '2 Kamar Mandi Waterheater',
    capacity: '8–15 Orang (3 unit s.d. 50 org)',
    shortDescription:
      'Vila bata hangat dengan halaman rumput luas, dua ruang keluarga, gazebo kayu, dan pengawalan akses jalan desa 500m.',
    fullDescription:
      'Berada di lingkungan sejuk Jl. Legok Kondang Ciwidey dengan latar pepohonan pinus dan halaman rumput yang lega untuk bermain anak atau acara kebersamaan. Tersedia 2 ruang keluarga, karaoke, dan dapur lengkap. Untuk rombongan besar dapat digabung dengan 2 unit sebelahnya hingga 50 orang.',
    highlights: [
      '2 R. Keluarga & Halaman Rumput',
      'Karaoke & Dapur Lengkap',
      'Pengawalan Akses 500m',
      'Gabung 3 Unit s.d. 50 Org',
    ],
    included: [
      '2 Kamar Tidur lega',
      '2 Kamar Mandi dengan waterheater',
      '2 Ruang Keluarga luas & karaoke',
      'Halaman rumput terbuka & gazebo',
      'Dapur lengkap untuk memasak bersama',
      'Pengawalan 2 orang di jalur akses masuk 500m',
      'Nyaman 8–15 orang tanpa biaya tambahan',
    ],
    excluded: [
      'Kolam renang (Tanpa Kolam)',
      'Sarapan pagi (Non-Breakfast)',
    ],
    images: [
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.31.22_77a35ed6.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.31.35__3__71f28e11.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.31.40__1__1e595f24.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.31.40_a816259a.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.31.36_af66d818.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.31.36__1__790d4a52.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.31.36__2__45efbb4d.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.31.22__1__6ce193f6.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.31.22__2__1fd045ab.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.31.22__3__7a6702e5.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.31.35_dabe1305.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.31.35__1__5955525c.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.31.34_df537401.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.31.35__2__771e43d8.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.31.37_10fe71c9.jpeg',
    ],
    checkIn: '14.00 WIB',
    checkOut: '12.00 WIB',
    distances: [
      { name: 'Kawah Putih', time: '15 menit' },
      { name: 'Ranca Upas', time: '15 menit' },
      { name: 'Pemandian Air Panas', time: '15 menit' },
      { name: 'Situ Patenggang / Pinisi', time: '20 menit' },
      { name: 'Ecopark Ciwidey', time: '25 menit' },
      { name: 'Jembatan Rengganis', time: '30 menit' },
    ],
    accessNote:
      'Masuk jalan desa ±1 km. Terdapat 500m jalan kecil menanjak/tikungan tajam yang tidak bisa berpapasan—tersedia 2 pengawal resmi. Aman untuk Hiace & Elf short 15 seat; Elf long 20 seat membutuhkan pengemudi berpengalaman.',
  },
  {
    id: 'villa-kolam-private-dtn',
    number: 4,
    name: 'Villa Kolam Private DTN',
    location: 'Jl. Panundaan–Margamulya, Ciwidey',
    categories: ['private-pool', 'rombongan'],
    typeLabel: 'Private Pool & Rombongan',
    bedrooms: '5 Kamar Tidur',
    bathrooms: '3 Kamar Mandi',
    capacity: '10–30 Orang',
    shortDescription:
      'Vila berkapasitas besar untuk rombongan hingga 30 orang dengan private pool, lapangan basket, tenis meja, dan karaoke.',
    fullDescription:
      'Solusi ideal bagi acara kumpul keluarga besar, reuni, atau gathering kantor di kawasan Panundaan–Margamulya. Dengan 5 kamar tidur, kolam renang pribadi, area olahraga (tenis meja dan ring basket), serta ruang berkumpul yang lapang, semua peserta bisa beraktivitas dengan bebas dan nyaman.',
    highlights: [
      'Private Pool',
      'Tenis Meja & Lapang Basket',
      'Karaoke s.d. 22.00 & WiFi',
      'Kapasitas 10–30 Orang',
    ],
    included: [
      '5 Kamar Tidur luas',
      '3 Kamar Mandi bersih',
      'Private Pool khusus rombongan Anda',
      'Fasilitas tenis meja & lapangan basket',
      'Karaoke (s.d. 22.00 WIB) & WiFi',
      'Dapur siap pakai & kulkas',
    ],
    excluded: [
      'Sarapan pagi (konfirmasi kebutuhan katering via WA)',
      'Extrabed (tersedia berbayar)',
    ],
    images: [
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.26.05_47fcd84f.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.26.05__1__123d1970.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.26.06_1ae8cde6.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.26.21__1__9d7dde25.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.26.07_0e76fa84.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.26.05__2__ab4c376a.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.26.06__2__d29c6e56.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.26.20__2__3a6172e7.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.26.22_49e1d44c.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.26.07__3__9af6ceec.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.25.37_ae64845f.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.26.07__1__ba2e3daa.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.26.19_ea07b954.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.26.04__1__67fe4381.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.26.07__2__d8adfb1f.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.26.23_bdaf1c20.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.26.06__1__a8450e72.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.26.20__1__804497c8.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.25.37__1__772cb9c3.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.26.20_f987a70b.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.26.22__1__84889eea.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.26.22__2__aa99c6ca.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.26.21__2__35c14ee2.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.26.04_05ed925f.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.26.21_5d336723.jpeg',
    ],
    checkIn: '14.00 WIB',
    checkOut: '12.00 WIB',
    distances: [
      { name: 'Kawah Putih', time: '20 menit' },
      { name: 'Ranca Upas', time: '20 menit' },
      { name: 'Pemandian Air Panas Walini', time: '25 menit' },
      { name: 'Ecopark Ciwidey', time: '30 menit' },
      { name: 'Situ Patenggang / Pinisi', time: '35 menit' },
      { name: 'Jembatan Rengganis', time: '40 menit' },
    ],
    accessNote: 'Berjarak ±1 km dari jalan utama Jl. Panundaan–Margamulya.',
    extrabedNote: 'Extrabed tersedia Rp 100.000/set (ukuran single 100×200 cm).',
    specialRules: [
      'Dilarang tidur di sofa ruang keluarga.',
      'Dilarang merokok di dalam ruangan, di atas sofa, atau di atas kasur (denda 50% harga sewa).',
      'Karaoke maksimal pukul 22.00 WIB.',
    ],
  },
  {
    id: 'guest-house-ghania',
    number: 5,
    name: 'Guest House Ghania',
    location: 'Jl. Alam Endah, Rancabali',
    categories: ['cottage-homestay'],
    typeLabel: 'Guest House / Homestay',
    bedrooms: '4 Kamar Tidur',
    bathrooms: '2 Kamar Mandi Waterheater',
    capacity: '10–15 Orang',
    shortDescription:
      'Hunian tenang berlatar perbukitan hijau Alam Endah dengan TV Android besar, konsol PS4, WiFi, serta bonus beras 5kg & logistik dapur.',
    fullDescription:
      'Sangat pas untuk keluarga yang mendambakan istirahat tenang tanpa kebisingan karaoke. Terletak di area asri Alam Endah yang berjarak ±15 menit ke Kawah Putih, Guest House Ghania sudah menyediakan hiburan keluarga TV Android layar besar, PS4, serta paket penyambutan gratis berupa beras 5kg, mie, kopi, dan teh.',
    highlights: [
      'Gratis Beras 5kg & Mie/Kopi/Teh',
      'TV Android Besar & PS4',
      'Suasana Tenang (Tanpa Karaoke)',
      '15 mnt ke Kawah Putih',
    ],
    included: [
      '4 Kamar Tidur nyaman',
      '2 Kamar Mandi dengan waterheater',
      'TV Android layar besar, konsol PS4 & WiFi',
      'Dapur, kulkas, dispenser & galon',
      'Gratis beras 5 kg, mie instan, kopi & teh',
    ],
    excluded: [
      'Kolam renang (Tanpa Kolam)',
      'Karaoke (Tanpa Karaoke — suasana tenang)',
      'Sarapan pagi siap saji (Non-Breakfast)',
    ],
    images: [
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.29.05__1__53c756c7.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.29.42__3__54fe9dd6.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.29.39_492627e4.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.29.42__2__e50396b3.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.29.39__1__24a9b292.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.29.39__2__1892de5a.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.29.40_68d12ffe.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.29.41_6e4ed840.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.29.40__1__0ee96158.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.29.42__1__2f7092e1.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.29.41__2__7f1024db.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.29.42_304016c4.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.29.40__2__2789d03f.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.29.41__1__b843e948.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.29.40__3__61f1dad1.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.29.04_4e3a00d1.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.29.04__1__49e40330.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.29.05_5bb707b2.jpeg',
    ],
    checkIn: '14.00 WIB',
    checkOut: '12.00 WIB',
    distances: [
      { name: 'Kawah Putih', time: '15 menit' },
      { name: 'Ranca Upas', time: '15 menit' },
      { name: 'Pemandian Air Panas Walini', time: '17 menit' },
      { name: 'Situ Patenggang / Pinisi', time: '25 menit' },
      { name: 'Ecopark Ciwidey', time: '30 menit' },
      { name: 'Jembatan Rengganis', time: '35 menit' },
    ],
    accessNote:
      'Terletak di kawasan Alam Endah, ±1 km dari jalan utama. Lingkungan ramah keluarga dan tenang.',
  },
  {
    id: 'mountains-new',
    number: 6,
    name: 'Mountains New',
    location: 'Rancabali, Ciwidey',
    categories: ['sharing-pool', 'rombongan'],
    typeLabel: 'Sharing Pool & Barak',
    bedrooms: '2 KT + Barak Lantai Atas',
    bathrooms: '4 Kamar Mandi',
    capacity: 'Keluarga Besar / Grup',
    shortDescription:
      'Vila dua lantai dengan konsep kamar tidur bawah dan ruang barak atas, 4 kamar mandi, Smart TV, serta sharing pool dekat Kawah Putih.',
    fullDescription:
      'Hanya 12 menit dari gerbang Kawah Putih dan Ranca Upas, Mountains New menggabungkan privasi 2 kamar tidur di lantai bawah dengan kebersamaan ruang barak berisikan 2 kasur besar di lantai atas. Dilengkapi 4 kamar mandi agar rombongan tidak perlu mengantre, plus akses sharing pool dengan panorama pegunungan.',
    highlights: [
      '2 KT + Barak Lantai Atas',
      '4 Kamar Mandi',
      'Sharing Pool View Gunung',
      '12 mnt ke Kawah Putih',
    ],
    included: [
      '2 Kamar Tidur di lantai bawah',
      'Ruang barak lantai atas (2 kasur)',
      '4 Kamar Mandi',
      'Akses kolam renang sharing',
      'Smart TV & karaoke (s.d. 22.00 WIB)',
      'Dapur siap pakai',
    ],
    excluded: ['Sarapan pagi (Non-Breakfast)'],
    images: [
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.31.31_b0dbc82d.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.31.29_a3fedf9a.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.31.33__2__2e55f840.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.31.33__1__e96eb4b2.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.31.34_bcac4d14.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.31.32_f2e802af.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.31.32__1__a54e4e3b.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.31.34__3__fffdec05.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.31.35__1__db4e0ca2.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.31.34__1__90894acb.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.31.32__3__7e5cc5c7.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.31.32__2__60a6ec43.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.31.34__2__1fcfe1b4.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.31.33_d92baef9.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.31.35_090ce6a1.jpeg',
    ],
    checkIn: '14.00 WIB',
    checkOut: '12.00 WIB',
    distances: [
      { name: 'Kawah Putih', time: '12 menit' },
      { name: 'Ranca Upas', time: '12 menit' },
      { name: 'Kebun Teh Rancabali', time: '15 menit' },
      { name: 'Situ Patenggang', time: '20 menit' },
      { name: 'Jembatan Rengganis', time: '25 menit' },
    ],
    accessNote:
      'Akses strategis di dekat jalur wisata Kawah Putih & Ranca Upas.',
    specialRules: ['Karaoke dibatasi maksimal hingga pukul 22.00 WIB.'],
  },
  {
    id: 'cottage-edelweis-6kt',
    number: 7,
    name: 'Cottage Edelweis 6KT',
    location: 'Jl. Panundaan–Margamulya, Ciwidey',
    unitAvailability: 'Kompleks 17 unit cottage',
    categories: ['sharing-pool', 'rombongan', 'cottage-homestay'],
    typeLabel: 'Cottage & Rombongan',
    bedrooms: '6 Kamar Tidur',
    bathrooms: '2 Kamar Mandi',
    capacity: 'Rombongan (incl. Breakfast 10 porsi)',
    shortDescription:
      'Cottage luas 6 kamar tidur di dalam kompleks resort asri dengan pemandangan pegunungan, kolam renang sharing, dan kolam pancing.',
    fullDescription:
      'Pilihan menarik bagi rombongan yang menginginkan suasana resort pegunungan. Berada di kompleks 17 unit cottage tepi air di Jl. Panundaan–Margamulya, unit 6 kamar ini sudah dilengkapi sarapan untuk 10 porsi, WiFi, dapur, akses sharing pool, serta kolam pancing berbayar untuk aktivitas santai.',
    highlights: [
      '6 Kamar Tidur',
      'Breakfast 10 Porsi',
      'Sharing Pool & Kolam Pancing',
      'View Pegunungan',
    ],
    included: [
      '6 Kamar Tidur di area resort',
      '2 Kamar Mandi',
      'Akses kolam renang sharing',
      'Sarapan pagi (breakfast) untuk 10 porsi',
      'TV, WiFi & dapur',
      'Pemandangan perbukitan & danau kompleks',
    ],
    excluded: ['Kolam pancing (fasilitas berbayar di lokasi)'],
    images: [
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.34.48_11f1882a.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.34.50__2__e6e3f65a.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.34.49_ad5af4e9.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.34.43_288095ed.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.34.44_089a8460.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.34.50__3__c1883a86.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.34.49__1__19d0bea0.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.34.49__2__9dbe220c.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.35.06_f8fc56e6.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.35.05_d38e032e.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.35.06__1__9a460472.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.35.06__2__bc00882f.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.34.50_8d74842e.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.34.50__1__ed98f78c.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.35.05__1__fa1884f1.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.35.07_060242d9.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.35.06__3__828f9a4b.jpeg',
    ],
    checkIn: '14.00 WIB',
    checkOut: '12.00 WIB',
    distances: [
      { name: 'Kawah Putih', time: '20 menit' },
      { name: 'Ranca Upas', time: '20 menit' },
      { name: 'Pemandian Air Panas Walini', time: '25 menit' },
      { name: 'Ecopark Ciwidey', time: '30 menit' },
      { name: 'Situ Patenggang / Pinisi', time: '35 menit' },
      { name: 'Jembatan Rengganis', time: '40 menit' },
    ],
    accessNote:
      'Terletak di kompleks 17 unit cottage Jl. Panundaan–Margamulya; cocok pula untuk acara rombongan multi-unit.',
  },
  {
    id: 'cottage-pandan-bali-4kt',
    number: 8,
    name: 'Cottage Pandan Bali 4KT',
    location: 'Jl. Panundaan–Margamulya, Ciwidey',
    categories: ['sharing-pool', 'cottage-homestay'],
    typeLabel: 'Cottage Bernuansa Tropis',
    bedrooms: '4 Kamar Tidur',
    bathrooms: '1 Kamar Mandi',
    capacity: '8–15 Orang (incl. Breakfast 7 porsi)',
    shortDescription:
      'Cottage beratap limas A-frame bergaya resort Bali di sejuknya Ciwidey dengan sharing pool dan sarapan 7 porsi.',
    fullDescription:
      'Menghadirkan pengalaman menginap bergaya tropis di tengah udara sejuk pegunungan Ciwidey. Cottage Pandan Bali memiliki 4 kamar tidur yang nyaman menampung 8 hingga maksimal 15 orang tanpa biaya tambahan, lengkap dengan akses kolam renang sharing, WiFi, dispenser galon, dan sarapan pagi 7 porsi.',
    highlights: [
      '4 Kamar Tidur (8–15 Org)',
      'Breakfast 7 Porsi',
      'Sharing Pool Resort',
      'WiFi, Dapur & Galon',
    ],
    included: [
      '4 Kamar Tidur desain A-frame',
      '1 Kamar Mandi',
      'Akses kolam renang sharing',
      'Sarapan pagi (breakfast) untuk 7 porsi',
      'TV, WiFi, dapur, dispenser & galon',
      'Kapasitas nyaman 8 maks. 15 orang (tanpa charge)',
    ],
    excluded: ['Kebutuhan makan siang/malam & perlengkapan pribadi'],
    images: [
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.37.51__1__27a699c3.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.37.51_e4e9af2e.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.37.52__1__ea17d8b2.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.38.13_d3192893.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.37.50_288095ed.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.37.52_089a8460.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.37.54_f3104529.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.38.02_6a9a3462.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.38.03_ac0b0c00.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.38.03__1__4be19767.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.38.03__2__4e6c0454.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.38.10_913cc9bc.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.38.12_c1883a86.jpeg',
    ],
    checkIn: '14.00 WIB',
    checkOut: '12.00 WIB',
    distances: [
      { name: 'Kawah Putih', time: '20 menit' },
      { name: 'Ranca Upas', time: '20 menit' },
      { name: 'Pemandian Air Panas Walini', time: '25 menit' },
      { name: 'Ecopark Ciwidey', time: '30 menit' },
      { name: 'Situ Patenggang / Pinisi', time: '35 menit' },
      { name: 'Jembatan Rengganis', time: '40 menit' },
    ],
    accessNote:
      'Berada satu kawasan resort di Jl. Panundaan–Margamulya dengan akses jalan memadai untuk rombongan keluarga.',
  },
  {
    id: 'villa-sakinah-2',
    number: 9,
    name: 'Villa Sakinah 2',
    location: 'Ciwidey, Bandung Selatan',
    categories: ['cottage-homestay'],
    typeLabel: 'Villa Keluarga',
    bedrooms: '3 Kamar Tidur',
    bathrooms: '3 Kamar Mandi',
    capacity: 'Keluarga',
    shortDescription:
      'Vila 2 lantai bersih bergaya minimalis monokrom dengan 3 kamar tidur, 3 kamar mandi, ruang keluarga lapang, dan dapur lengkap.',
    fullDescription:
      'Pilihan tepat dan bersahabat bagi keluarga yang mencari penginapan rapi, fungsional, dan dekat dengan destinasi wisata Ciwidey. Dengan rasio 3 kamar tidur dan 3 kamar mandi, setiap anggota keluarga dapat beristirahat dengan nyaman tanpa antre di pagi hari.',
    highlights: [
      '3 KT & 3 Kamar Mandi',
      'Ruang Keluarga Nyaman',
      'Dapur & Kulkas',
      '20 mnt ke Kawah Putih',
    ],
    included: [
      '3 Kamar Tidur bersih dan tertata',
      '3 Kamar Mandi',
      'Ruang keluarga dilengkapi TV',
      'Dapur siap pakai & kulkas',
    ],
    excluded: ['Kolam renang', 'Sarapan pagi (Non-Breakfast)'],
    images: [
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.40.22__2__dd408e02.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.40.22__1__f3006282.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.40.19_9d1dcfe8.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.40.22__3__63a3a7b9.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.40.21__1__279949e0.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.40.22_55e65dcf.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.40.17__1__b1ab27c4.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.40.19__1__abafaac1.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.40.20_7b258639.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.40.17_feb5cf5e.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.40.21_17cf754c.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.40.16__1__536436f6.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_20.40.16_1f1aa337.jpeg',
    ],
    checkIn: '14.00 WIB',
    checkOut: '12.00 WIB',
    distances: [
      { name: 'Kawah Putih', time: '20 menit' },
      { name: 'Ranca Upas', time: '20 menit' },
      { name: 'Pemandian Air Panas Walini', time: '25 menit' },
      { name: 'Ecopark Ciwidey', time: '30 menit' },
      { name: 'Situ Patenggang / Pinisi', time: '35 menit' },
      { name: 'Jembatan Rengganis', time: '40 menit' },
    ],
    accessNote:
      'Akses kendaraan keluarga mudah dijangkau dari koridor utama wisata Ciwidey.',
  },
  {
    id: 'san-villas-hpo',
    number: 10,
    name: "San Villa's (HPO)",
    location: 'Rancabali, Ciwidey',
    categories: ['private-pool', 'rombongan'],
    typeLabel: 'Private Pool Modern',
    bedrooms: '4 Kamar Tidur',
    bathrooms: '6 Kamar Mandi',
    capacity: 'Keluarga Besar (Parkir 5 mobil)',
    shortDescription:
      'Vila modern kontemporer dengan private pool, 6 kamar mandi, area karaoke, peralatan BBQ, dan halaman parkir hingga 5 mobil.',
    fullDescription:
      'San Villa’s (HPO) tampil modern dengan interior lega dan fasilitas hiburan lengkap bagi keluarga besar. Memiliki 4 kamar tidur, 6 kamar mandi yang sangat memadai untuk rombongan, kolam renang pribadi, ruang karaoke, WiFi, serta perlengkapan BBQ untuk malam hangat di udara Ciwidey.',
    highlights: [
      'Private Pool',
      '4 KT & 6 Kamar Mandi',
      'Karaoke & Peralatan BBQ',
      'Parkir Maks. 5 Mobil',
    ],
    included: [
      '4 Kamar Tidur modern',
      '6 Kamar Mandi',
      'Private Pool pribadi',
      'Ruang keluarga luas, TV & WiFi',
      'Karaoke keluarga',
      'Dapur & peralatan BBQ',
      'Area parkir memadai hingga 5 mobil',
    ],
    excluded: [
      'Sarapan pagi (Non-Breakfast)',
      'Extrabed (tersedia berdasarkan permintaan)',
    ],
    images: [
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.18.40__1__7f990c10.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.18.39__1__47679581.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.18.39_8284e9d3.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.18.38_f55fd0d3.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.18.40_7f8914bd.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.18.44__1__bee513ad.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.18.40__2__83cf5c43.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.18.44__2__44b39add.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.18.42__1__bd5e7225.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.18.42_520cd54e.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.18.43_005da5eb.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.18.42__2__041de7ca.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.18.44_c0279967.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.18.43__1__422a6044.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.18.41__1__1d6abb18.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.18.41__2__21a91aa8.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.18.41_75668be3.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.18.45_95ef55ae.jpeg',
    ],
    checkIn: '14.00 WIB',
    checkOut: '12.00 WIB',
    distances: [
      { name: 'Kawah Putih', time: '15 menit' },
      { name: 'Ranca Upas', time: '15 menit' },
      { name: 'Jiwanta', time: '15 menit' },
      { name: 'Pemandian Air Panas Walini', time: '17 menit' },
      { name: 'Situ Patenggang', time: '25 menit' },
      { name: 'Jembatan Rengganis', time: '35 menit' },
    ],
    accessNote:
      'Area parkir pribadi menampung hingga 5 mobil dengan akses jalan yang nyaman.',
    extrabedNote:
      'Tersedia layanan tambahan extrabed; silakan konfirmasi jumlah & biaya via WhatsApp.',
  },
  {
    id: 'cabin-bulat-connecting',
    number: 11,
    name: 'Cabin Bulat Connecting',
    location: 'Jl. Panundaan–Margamulya, Ciwidey',
    categories: ['sharing-pool', 'rombongan', 'cottage-homestay'],
    typeLabel: 'Cabin Unik Connecting',
    bedrooms: '3 KT + Barak 3 Bed',
    bathrooms: '2 Kamar Mandi Waterheater',
    capacity: 'Rombongan (incl. Breakfast 14 porsi)',
    shortDescription:
      'Dua unit cabin berbentuk silinder unik yang saling terhubung di tepi kolam, lengkap dengan 2 dapur, 2 Smart TV, dan sarapan 14 porsi.',
    fullDescription:
      'Ikon penginapan paling fotogenik di Ciwidey! Menggabungkan dua unit cabin bulat berarsitektur unik yang saling menyatu (connecting) dengan pantulan pemandangan pegunungan. Dilengkapi 3 kamar tidur plus ruang barak 3 kasur, 2 ruang keluarga, 2 dapur, akses sharing pool, dan sarapan pagi untuk 14 porsi.',
    highlights: [
      '2 Cabin Connecting Unik',
      'Breakfast 14 Porsi',
      'Sharing Pool & WiFi',
      '2 Smart TV & 2 Dapur',
    ],
    included: [
      '2 villa cabin bulat saling connecting',
      '3 Kamar Tidur + Ruang Barak (3 bed)',
      '2 Ruang Keluarga & 2 Smart TV',
      '2 Kamar Mandi dengan waterheater',
      '2 Dapur & koneksi WiFi',
      'Akses kolam renang sharing',
      'Sarapan pagi (breakfast) untuk 14 porsi',
    ],
    excluded: ['Kebutuhan makan di luar sarapan yang tertera'],
    images: [
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.25.20_059b6240.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.25.24_cb4da7d5.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.25.15_3d442541.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.25.18_80ce9efc.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.25.21_019cbaef.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.25.25_310bb5ae.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.25.16_288095ed.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.25.16__1__089a8460.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.25.23__1__09d93b94.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.25.19__1__3c4306ed.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.25.22_0b07c4c0.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.25.19_8d74842e.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.25.24__1__52cc1b9a.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.25.23_3bd30223.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.25.19__2__5e9679ea.jpeg',
    ],
    checkIn: '14.00 WIB',
    checkOut: '12.00 WIB',
    distances: [
      { name: 'Kawah Putih', time: '20 menit' },
      { name: 'Ranca Upas', time: '20 menit' },
      { name: 'Situ Patenggang', time: '25 menit' },
      { name: 'Jembatan Rengganis', time: '30 menit' },
    ],
    accessNote:
      'Terletak di kawasan wisata Jl. Panundaan–Margamulya dengan suasana tepi air dan latar perbukitan.',
  },
  {
    id: 'villa-kidang',
    number: 12,
    name: 'Villa Kidang',
    location: 'Kawasan Kebun Teh Rancabali',
    categories: ['sharing-pool', 'rombongan', 'cottage-homestay'],
    typeLabel: 'Barak Rombongan & Kebun Teh',
    bedrooms: 'Kamar Barak 16 Bed',
    bathrooms: '4 Kamar Mandi',
    capacity: '16–25 Orang (incl. Breakfast 16 porsi)',
    shortDescription:
      'Cabin A-frame kayu bergaya barak 16 tempat tidur di tepi kebun teh Rancabali dengan kolam air hangat alami & jarak 5 menit ke Kawah Putih.',
    fullDescription:
      'Pilihan unggulan untuk outing kantor, reuni komunitas, atau liburan keluarga besar yang ingin merasakan hawa dingin kebun teh Rancabali secara langsung. Villa Kidang memiliki kamar barak berisikan 16 tempat tidur, ruang kumpul kayu yang hangat, akses kolam sharing air hangat alami, dan sarapan pagi 16 porsi.',
    highlights: [
      'Barak 16 Bed & 4 KM',
      'Kolam Air Hangat Alami',
      'Breakfast 16 Porsi',
      '5 mnt ke Kawah Putih',
    ],
    included: [
      'Kamar barak lengkap dengan 16 bed',
      '4 Kamar Mandi bersih',
      'Ruang keluarga kayu yang luas',
      'Smart TV, WiFi, dapur & dispenser',
      'Akses kolam sharing air hangat alami',
      'Sarapan pagi (breakfast) untuk 16 porsi',
    ],
    excluded: ['Perlengkapan pribadi & kebutuhan makan siang/malam'],
    images: [
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.28.15_35bfe742.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.28.11_8c1e8f97.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.28.12_5c0f20c7.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.28.20__2__2e73c016.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.28.10_a5ffb63f.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.28.16_f886791b.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.28.15__1__e5f3668d.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.28.20_931d0ced.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.28.20__1__c608a11b.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.28.11__1__30c44cee.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_08.28.19_5c6b892a.jpeg',
    ],
    checkIn: '14.00 WIB',
    checkOut: '12.00 WIB',
    distances: [
      { name: 'Kawah Putih', time: '5 menit' },
      { name: 'Ranca Upas', time: '5 menit' },
      { name: 'Situ Patenggang', time: '10 menit' },
      { name: 'Jembatan Rengganis', time: '15 menit' },
    ],
    accessNote:
      'Lokasi super strategis tepat di area kebun teh Rancabali, hanya 5 menit dari pintu masuk Kawah Putih.',
  },
  {
    id: 'cabin-layung',
    number: 13,
    name: 'Cabin Layung',
    location: 'Tengah Kebun Teh Rancabali',
    unitAvailability: 'Tersedia 8 unit',
    categories: ['private-pool', 'sharing-pool', 'cottage-homestay'],
    typeLabel: 'Cabin Jacuzzi Kebun Teh',
    bedrooms: '1 King Bed (Kapasitas 4 Org)',
    bathrooms: 'KM Air Hangat + Amenities',
    capacity: '4 Orang / unit (8 unit tersedia)',
    shortDescription:
      'Cabin kayu lengkung estetik di tengah hamparan kebun teh dengan jacuzzi air hangat alami pribadi dan sarapan 4 porsi.',
    fullDescription:
      'Nikmati kabut pagi langsung di hamparan kebun teh Rancabali dari teras kayu Cabin Layung. Dirancang hangat dengan sentuhan rotan dan kayu alami, setiap unit dilengkapi 1 king bed untuk maksimal 4 orang, jacuzzi outdoor air hangat alami, akses kolam sharing air hangat, WiFi, amenities, serta sarapan 4 pax.',
    highlights: [
      'Jacuzzi Air Hangat Alami',
      'Tengah Kebun Teh Rancabali',
      'Breakfast 4 Pax & Amenities',
      '5 mnt ke Kawah Putih',
    ],
    included: [
      'Unit cabin kayu lengkung (tersedia 8 unit)',
      '1 King Bed (kapasitas hingga 4 orang)',
      'Jacuzzi air hangat alami pribadi',
      'Akses kolam sharing air hangat alami',
      'Smart TV, WiFi & perlengkapan amenities',
      'Sarapan pagi (breakfast) untuk 4 pax',
    ],
    excluded: ['Tambahan orang di luar kapasitas unit (konfirmasi WA)'],
    images: [
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.18.06_d6bacd69.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.18.05__1__4320da42.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.18.05__2__8a84e297.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.18.05_8850dde2.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.18.04__1__6a9522eb.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.18.04__2__d840244f.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.17.59_3dc87801.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.18.04_59b44eea.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.18.03_3abfaf3c.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.18.03__1__478a895c.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.17.59__1__4ad951ac.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.18.03__2__f7562914.jpeg',
    ],
    checkIn: '14.00 WIB',
    checkOut: '12.00 WIB',
    distances: [
      { name: 'Kawah Putih', time: '5 menit' },
      { name: 'Ranca Upas', time: '5 menit' },
      { name: 'Situ Patenggang', time: '10 menit' },
      { name: 'Jembatan Rengganis', time: '15 menit' },
    ],
    accessNote:
      'Terletak di jantung kawasan wisata kebun teh Rancabali; dapat dipesan hingga 8 unit berdekatan untuk rombongan.',
  },
  {
    id: 'rumah-kayu-rancabali',
    number: 14,
    name: 'Rumah Kayu Rancabali',
    location: 'Hutan & Kebun Teh Rancabali',
    unitAvailability: 'Tersedia 5 unit',
    categories: ['cottage-homestay'],
    typeLabel: 'Rumah Kayu Alam',
    bedrooms: '2 Kamar Tidur',
    bathrooms: '1 Kamar Mandi Air Hangat',
    capacity: 'Keluarga (incl. Breakfast 4 porsi)',
    shortDescription:
      'Penginapan kabin kayu autentik di bawah teduhnya pepohonan Rancabali dengan sarapan 4 porsi, hanya 5 menit ke Kawah Putih.',
    fullDescription:
      'Rasakan suasana kabin kayu tradisional yang hangat di tengah kabut pagi dan sinar matahari menembus pepohonan hutan Rancabali. Tersedia 5 unit berdekatan dengan 2 kamar tidur, ruang keluarga bernuansa kayu, kamar mandi air hangat, TV, dan sarapan pagi untuk 4 porsi.',
    highlights: [
      'Tersedia 5 Unit Berdekatan',
      '2 KT & KM Air Hangat',
      'Breakfast 4 Porsi',
      '5 mnt ke Kawah Putih',
    ],
    included: [
      '2 Kamar Tidur bernuansa kayu hangat',
      '1 Kamar Mandi dengan air hangat',
      'Ruang keluarga & TV',
      'Sarapan pagi (breakfast) untuk 4 porsi',
    ],
    excluded: ['Kolam renang & fasilitas karaoke'],
    images: [
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.19.44_ed9ea834.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.19.50_79b0d6c3.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.19.44__1__99792fb6.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.19.46_5169edb9.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.19.49_427b9dfc.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.19.45_8ce3469c.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.19.46__1__f26796a4.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.19.45__1__608f4927.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.19.44__2__505971a6.jpeg',
    ],
    checkIn: '14.00 WIB',
    checkOut: '12.00 WIB',
    distances: [
      { name: 'Kawah Putih', time: '5 menit' },
      { name: 'Ranca Upas', time: '5 menit' },
      { name: 'Situ Patenggang', time: '10 menit' },
      { name: 'Jembatan Rengganis', time: '15 menit' },
    ],
    accessNote:
      'Sangat dekat dengan jalur wisata Kawah Putih & Ranca Upas; cocok untuk keluarga maupun grup kecil hingga 5 unit.',
  },
  {
    id: 'room-patuha',
    number: 15,
    name: 'Room Patuha',
    location: 'Kawasan Rancabali, Ciwidey',
    unitAvailability: 'Tersedia 38 room',
    categories: ['sharing-pool', 'cottage-homestay'],
    typeLabel: 'Kamar Lodge / Resort',
    bedrooms: '1 Queen Bed',
    bathrooms: '1 Kamar Mandi Air Hangat',
    capacity: '2–6 Orang (38 room tersedia)',
    shortDescription:
      'Kamar lodge kayu hangat dengan akses kolam sharing air hangat alami, sarapan 2 porsi, dan kapasitas fleksibel 38 kamar untuk rombongan.',
    fullDescription:
      'Ideal bagi pasangan, keluarga kecil, maupun panitia acara perusahaan yang membutuhkan banyak kamar sekaligus. Room Patuha menyediakan 38 kamar kayu dengan 1 queen bed, kamar mandi air hangat, teko pemanas, 2 air mineral, sarapan 2 porsi, dan akses berendam di kolam sharing air hangat alami.',
    highlights: [
      'Tersedia 38 Room',
      'Kolam Air Hangat Alami',
      'Breakfast 2 Porsi',
      '10 mnt ke Kawah Putih',
    ],
    included: [
      '1 Queen Bed (nyaman 2 maks. 6 orang)',
      '1 Kamar Mandi air hangat',
      'TV, teko pemanas & 2 botol air mineral',
      'Akses kolam sharing air hangat alami',
      'Sarapan pagi (breakfast) untuk 2 porsi',
    ],
    excluded: ['Dapur pribadi di dalam kamar'],
    images: [
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.23.04__2__fdd184b0.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.23.05_8d82f66b.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.23.06__1__23b91f50.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.23.05__2__9e9d152e.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.23.06__2__7d82e53c.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.23.04_db7fd2eb.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.23.05__1__86e81719.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.23.03_13cbc43e.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.22.59_1a095d8c.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.23.04__1__c1c76259.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.23.06_ccf1e9f5.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.22.59__1__96617887.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.23.01_72684e6b.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.23.03__1__d8fe9c2f.jpeg',
    ],
    checkIn: '14.00 WIB',
    checkOut: '12.00 WIB',
    distances: [
      { name: 'Kawah Putih', time: '10 menit' },
      { name: 'Ranca Upas', time: '10 menit' },
      { name: 'Situ Patenggang', time: '15 menit' },
      { name: 'Jembatan Rengganis', time: '20 menit' },
    ],
    accessNote:
      'Tersedia 38 unit kamar sehingga sangat fleksibel untuk gathering kantor, studi banding, maupun rombongan bus.',
  },
  {
    id: 'homestay-pondok-merry',
    number: 16,
    name: 'Homestay Pondok Merry',
    location: 'Jl. Rancabali–Patengan (3 mnt dr Kawah Putih)',
    categories: ['cottage-homestay'],
    typeLabel: 'Homestay Keluarga',
    bedrooms: '2 Kamar Tidur',
    bathrooms: '1 Kamar Mandi Air Hangat',
    capacity: '5–7 Orang',
    shortDescription:
      'Homestay praktis dan hemat hanya 3 menit setelah gerbang Kawah Putih dengan WiFi, dapur, air hangat, dan carport pribadi.',
    fullDescription:
      'Solusi menginap praktis dan ekonomis bagi keluarga kecil yang ingin berada sedekat mungkin dengan Kawah Putih dan kawasan wisata Rancabali. Dilengkapi 2 kamar tidur, kamar mandi air hangat, TV, WiFi, dapur, dispenser, serta parkir untuk 1 mobil pribadi.',
    highlights: [
      '3 mnt setelah Kawah Putih',
      '2 KT & KM Air Hangat',
      'WiFi, Dapur & Dispenser',
      'Nyaman 5–7 Orang',
    ],
    included: [
      '2 Kamar Tidur nyaman',
      '1 Kamar Mandi dengan air hangat',
      'TV & koneksi WiFi',
      'Dapur & dispenser air minum',
      'Parkir carport untuk 1 mobil',
    ],
    excluded: [
      'Kolam renang & sarapan pagi',
      'Extrabed (tersedia berbayar)',
    ],
    images: [
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.24.50__2__c5b41fc8.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.24.49_0fc1f1f3.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.24.49__1__b94c2349.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.24.48_f653550f.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.24.49__2__e16fc9c2.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.24.50_1b944bf6.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.24.50__1__e38632d8.jpeg',
    ],
    checkIn: '14.00 WIB',
    checkOut: '12.00 WIB',
    distances: [
      { name: 'Kawah Putih', time: '3 menit' },
      { name: 'Ranca Upas & Wisata Sekitar', time: '3–10 menit' },
      { name: 'Situ Patenggang', time: '10 menit' },
    ],
    accessNote:
      'Tepat di koridor Jl. Rancabali–Patengan, 3 menit setelah Kawah Putih. Parkir tersedia untuk 1 mobil.',
    extrabedNote: 'Extrabed tersedia Rp 100.000/set.',
  },
  {
    id: 'shabie-3k',
    number: 17,
    name: 'Shabie 3K',
    location: 'Jl. Panundaan–Margamulya, Ciwidey',
    categories: ['sharing-pool', 'cottage-homestay'],
    typeLabel: 'Cottage A-Frame Air Hangat',
    bedrooms: '3 Kamar Tidur',
    bathrooms: '1 Kamar Mandi Waterheater',
    capacity: '6–10 Orang (incl. Breakfast 6 porsi)',
    shortDescription:
      'Cottage A-frame estetik tepi danau buatan di Panundaan dengan kolam sharing air hangat alami dan sarapan 6 porsi.',
    fullDescription:
      'Hadir dengan desain segitiga A-frame kekinian yang hangat dan lapang. Shabie 3K menyediakan 3 kamar tidur yang nyaman untuk 6 hingga maksimal 10 orang tanpa tambahan biaya, lengkap dengan WiFi, dapur, dispenser, kolam sharing air hangat alami, dan sarapan pagi untuk 6 porsi.',
    highlights: [
      'Desain A-Frame Estetik',
      'Kolam Air Hangat Alami',
      'Breakfast 6 Porsi',
      'Nyaman 6–10 Org (Tanpa Charge)',
    ],
    included: [
      '3 Kamar Tidur hangat',
      '1 Kamar Mandi dengan waterheater',
      'TV, WiFi, dapur & dispenser',
      'Akses kolam sharing air hangat alami',
      'Sarapan pagi (breakfast) untuk 6 porsi',
      'Kapasitas nyaman 6 maks. 10 orang (tanpa charge)',
    ],
    excluded: ['Extrabed (tersedia berbayar sesuai permintaan)'],
    images: [
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.27.19_24f2873c.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.27.15_49e35e3b.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.27.18__1__5d5db7fa.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.27.19__1__ad5af4e9.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.27.13_11f1882a.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.27.16_f1db9c41.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.27.16__1__1d5aa833.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.27.16__2__bc3c36f7.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.27.18_7f07775c.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.27.17__1__061ede1e.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.27.17_d7286b9b.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.27.18__2__c20f60e6.jpeg',
    ],
    checkIn: '14.00 WIB',
    checkOut: '12.00 WIB',
    distances: [
      { name: 'Kawah Putih', time: '20 menit' },
      { name: 'Ranca Upas', time: '20 menit' },
      { name: 'Situ Patenggang', time: '25 menit' },
      { name: 'Jembatan Rengganis', time: '35 menit' },
    ],
    accessNote:
      'Berada di kompleks cottage tepi air Jl. Panundaan–Margamulya dengan suasana tenang dan fotogenik.',
    extrabedNote: 'Extrabed tersedia Rp 150.000/set.',
  },
  {
    id: 'arjuna-no-2',
    number: 18,
    name: 'Arjuna No. 2',
    location: 'Jl. Legok Kondang, Warung Palu, Ciwidey',
    unitAvailability: 'Tersedia 3 unit (s.d. 50 org)',
    categories: ['rombongan'],
    typeLabel: 'Villa Keluarga / Rombongan',
    bedrooms: '2 Kamar Tidur',
    bathrooms: '2 Kamar Mandi Waterheater',
    capacity: '8–15 Orang (3 unit s.d. 50 org)',
    shortDescription:
      'Vila bata dua lantai menghadap pegunungan hijau dengan 2 ruang keluarga, gazebo santai, halaman rumput, dan karaoke portable.',
    fullDescription:
      'Bersebelahan dengan Arjuna No. 3 di kawasan asri Warung Palu, Arjuna No. 2 menawarkan suasana desa yang segar dengan latar pegunungan dari ruang tamu dan gazebo. Cocok untuk keluarga berjumlah 8–15 orang, atau dapat disewa bersamaan menjadi 3 unit untuk rombongan hingga 50 orang.',
    highlights: [
      'View Pegunungan & Gazebo',
      '2 R. Keluarga & Karaoke',
      'Halaman Rumput Luas',
      'Pengawalan Akses 500m',
    ],
    included: [
      '2 Kamar Tidur bernuansa kayu',
      '2 Kamar Mandi dengan waterheater',
      '2 Ruang Keluarga luas & TV',
      'Karaoke portable & dapur lengkap',
      'Halaman rumput & gazebo santai',
      'Pengawalan 2 orang di akses 500m',
    ],
    excluded: [
      'Kolam renang (Tanpa Kolam)',
      'Sarapan pagi (Non-Breakfast)',
    ],
    images: [
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.31.17_6464f9fa.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.31.20_af66d818.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.31.19__2__71f28e11.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.31.17__1__bc53738d.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.31.19__1__c0c3cac7.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.31.18_5e813966.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.31.18__1__0e1edc86.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.31.17__2__5c4707b7.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.31.18__2__e104d626.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.31.19_aa33f18c.jpeg',
    ],
    checkIn: '14.00 WIB',
    checkOut: '12.00 WIB',
    distances: [
      { name: 'Kawah Putih', time: '15 menit' },
      { name: 'Ranca Upas', time: '15 menit' },
      { name: 'Pemandian Air Panas', time: '15 menit' },
      { name: 'Situ Patenggang / Pinisi', time: '20 menit' },
      { name: 'Ecopark Ciwidey', time: '25 menit' },
      { name: 'Jembatan Rengganis', time: '30 menit' },
    ],
    accessNote:
      'Akses sama dengan Arjuna No. 3: masuk jalan desa ±1 km, 500m menanjak/tikungan tajam tidak bisa berpapasan dengan 2 orang pengawal resmi. Hiace & Elf short 15 seat bisa masuk; Elf long 20 seat perlu driver ahli.',
  },
  {
    id: 'homestay-pondok-1-dan-b',
    number: 19,
    name: 'Homestay Pondok 1 (3KT) & Homestay B (3KT)',
    location: 'Jl. Rancabali–Patengan (3 mnt dr Kawah Putih)',
    unitAvailability: '2 pilihan unit berdekatan',
    categories: ['cottage-homestay'],
    typeLabel: 'Homestay Keluarga 3KT',
    bedrooms: '3 Kamar Tidur',
    bathrooms: '1 Kamar Mandi Air Hangat',
    capacity: '6–12 Orang',
    shortDescription:
      'Dua pilihan homestay 3 kamar tidur bernuansa rumahan hangat hanya 3 menit dari Kawah Putih dengan parkir 2 mobil dan pemandangan gunung.',
    fullDescription:
      'Cocok untuk keluarga beranggotakan 6 hingga 12 orang yang menginginkan lokasi super dekat dengan seluruh objek wisata Rancabali. Tersedia dua pilihan unit (Pondok 1 dilengkapi WiFi & Homestay B dengan teras panorama perbukitan), sama-sama memiliki 3 kamar tidur, dapur, dispenser, kamar mandi air hangat, dan parkir 2 mobil.',
    highlights: [
      '3 KT & Ruang Keluarga',
      '3 mnt setelah Kawah Putih',
      'Parkir 2 Mobil & Dapur',
      'WiFi (unit Pondok 1)',
    ],
    included: [
      '3 Kamar Tidur nyaman',
      '1 Kamar Mandi dengan air hangat',
      'Ruang keluarga & TV',
      'WiFi (tersedia di unit Pondok 1)',
      'Dapur & dispenser air minum',
      'Parkir hingga 2 mobil',
    ],
    excluded: [
      'Kolam renang & sarapan pagi',
      'Extrabed (tersedia berbayar)',
    ],
    images: [
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.40.26__1__f8f6b5a0.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.40.26__2__101e8edf.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.40.26_d638541c.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.40.26__3__8c669338.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.40.30__1__6757fe5e.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.40.30_10691c11.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.40.31__1__018eec4e.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.40.32__1__eaabb288.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.40.32_e5eaa748.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.40.32__2__bef30fa5.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.40.24_982ce674.jpeg',
    ],
    checkIn: '14.00 WIB',
    checkOut: '12.00 WIB',
    distances: [
      { name: 'Kawah Putih', time: '3 menit' },
      { name: 'Ranca Upas & Wisata Sekitar', time: '3–10 menit' },
      { name: 'Situ Patenggang', time: '10 menit' },
    ],
    accessNote:
      'Berlokasi di Jl. Rancabali–Patengan, hanya 3 menit setelah pintu gerbang Kawah Putih. Area parkir memadai untuk 2 mobil.',
    extrabedNote: 'Extrabed tersedia Rp 100.000/set.',
  },
];

export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: 'atv-kebun-teh',
    name: 'ATV Kebun Teh Rancabali',
    subtitle: 'Off-Road Panorama Pegunungan',
    description:
      'Susuri jalur perkebunan teh hijau dan aliran air segar Rancabali dengan pemandu lokal berpengalaman. Satu unit ATV dapat digunakan berdua (boncengan).',
    pricingOptions: [
      {
        label: 'Track Short (3 KM · ±30 menit)',
        price: 'Rp 250.000',
        detail: 'per unit (muat 2 orang)',
      },
      {
        label: 'Track Long (5 KM · 1–1,5 jam)',
        price: 'Rp 350.000',
        detail: 'lintas jalur air · per unit (muat 2 orang)',
      },
    ],
    highlights: [
      '1 unit ATV muat hingga 2 orang',
      'Melintasi jalur kebun teh & aliran air',
      'Cocok untuk pemula maupun keluarga',
    ],
    images: [
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.37.49_733973bd.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.37.46_9f96db15.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.37.46__1__dd988468.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.37.49__1__db49c7a2.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.37.48_451dfb19.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.37.50_27816ae6.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.37.45__1__ba9f4545.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.37.02_9fcfd910.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.37.04_11b76c33.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.37.45_1ac91b16.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.37.02__2__3fa1d98f.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.37.42_fd04c522.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.37.02__1__5f130801.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.37.48__1__bb244053.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.36.59_2fe7b4b1.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.37.00_70b97354.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.37.01_cc15fab9.jpeg',
    ],
    waMessage:
      'Halo Admin LOKA Villa & Getaway Ciwidey (mitra resmi CV Villa Ciwidey), saya ingin info ketersediaan & reservasi Paket ATV Kebun Teh Rancabali.',
  },
  {
    id: 'rafting-sungai-alami',
    name: 'Rafting Sungai Alami Ciwidey',
    subtitle: 'Arung Jeram 5 KM (Min. 15 Peserta)',
    description:
      'Taklukkan jeram seru sepanjang 5 KM (±1–1,5 jam) di sungai alami berair jernih khas pegunungan Ciwidey bersama instruktur bersertifikat.',
    pricingOptions: [
      {
        label: 'Paket Tanpa Makan',
        price: 'Rp 175.000',
        detail: '/orang (min. 15 peserta)',
      },
      {
        label: 'Paket + Makan 1×',
        price: 'Rp 200.000',
        detail: '/orang (min. 15 peserta)',
      },
    ],
    highlights: [
      'Safety equipment, rescue team, guide & asuransi',
      'P3K, dokumentasi foto/video & transportasi lokal',
      'Fasilitas tempat bilas, toilet, gazebo & mushola',
    ],
    note: 'Catatan: pengurangan jumlah peserta pada hari H tetap dihitung sesuai pesanan awal.',
    images: [
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.43.44_1ea7295d.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.43.44__1__9d398974.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.43.33_031eff33.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.43.31_89a9fa40.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.43.32_8f15c4b0.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.41.34_83bf1220.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.41.34__1__966a0253.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.43.37_4a753038.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.43.41_f9dc14ca.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.43.39_956fc7ef.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.43.40_7f0eb93e.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.43.37__1__bf380484.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.43.37__2__bb9bbde1.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.43.37__3__7574322b.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.43.38_23cace8a.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.43.38__1__b2d3f1d3.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.43.36_fc41302a.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.43.36__1__8bc909f3.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.43.35_57fed713.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.43.34__1__17af6ce6.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.43.33__1__b9f1af78.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.43.41__1__4e2449f4.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.43.33__2__181d6774.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.43.42_3c866616.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.43.35__2__287f0994.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.43.34_69ef7e1c.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.43.43_48ac2fcb.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.43.43__1__6f88db2f.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.43.42__1__820ba150.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-23_at_08.43.35__1__eabe6593.jpeg',
    ],
    waMessage:
      'Halo Admin LOKA Villa & Getaway Ciwidey (mitra resmi CV Villa Ciwidey), saya ingin menanyakan jadwal & booking Paket Rafting Sungai Alami Ciwidey.',
  },
  {
    id: 'paintball-battle',
    name: 'Paintball Battle',
    subtitle: 'Simulasi Strategi & Kekompakan Tim',
    description:
      'Adu strategi dan adrenalin di arena hutan pinus Ciwidey. Pilihan aktivitas seru untuk gathering perusahaan, komunitas, maupun reuni sekolah.',
    pricingOptions: [
      {
        label: 'Paket Grup & Custom Jumlah Peserta',
        price: 'Hubungi via WhatsApp',
      },
    ],
    highlights: [
      'Perlengkapan pelindung, masker & seragam lengkap',
      'Arena alam terbuka & wasit/instruktur pendamping',
      'Bisa dikombinasikan dengan menginap di villa',
    ],
    images: [
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.36.18__1__c66fa1e5.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.37.16__2__1779488e.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.37.19__2__4b868c6d.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.37.20__1__d35180cc.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.37.16__1__0403197d.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.37.18__1__1373df0a.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.37.20_0f909885.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.37.17__2__29a5c4c8.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.37.17_a91193bf.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.37.18_cd7c634d.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.37.19_eadd0a9a.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.37.19__1__21b22ef3.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.36.23_bcf107af.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.36.18__2__2311b725.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.37.17__1__47e28881.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.37.15_d86dc3a0.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.37.15__1__66617d8e.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.36.19__1__aabefeb5.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.37.16_aee4e3cf.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.36.53_68db9d24.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.36.19_0509b140.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.36.20_8f770c88.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.36.18_5a8dcbc6.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.37.30_ba785069.jpeg',
    ],
    waMessage:
      'Halo Admin LOKA Villa & Getaway Ciwidey (mitra resmi CV Villa Ciwidey), saya ingin tanya harga paket grup Paintball Battle di Ciwidey.',
  },
  {
    id: 'fun-game-gathering',
    name: 'Fun Game & Gathering',
    subtitle: 'Ice Breaking & Team Building Outdoor',
    description:
      'Program permainan kreatif dan penuh tawa yang dipandu master game berpengalaman untuk mempererat kebersamaan keluarga besar maupun tim kantor.',
    pricingOptions: [
      {
        label: 'Paket Gathering & Rundown Acara',
        price: 'Hubungi via WhatsApp',
      },
    ],
    highlights: [
      'Dipandu fasilitator & game master profesional',
      'Konsep permainan disesuaikan usia peserta',
      'Cocok untuk family gathering & company outing',
    ],
    images: [
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_07.54.50_275037a3.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_07.54.50__1__9792e027.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_07.54.55_e24d46e8.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_07.54.53_33f14186.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_07.54.52__1__1951d18e.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_07.54.54__1__e8ef6e40.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_07.54.54_11420dfc.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_07.54.56__1__892dca17.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_07.54.56_4a28e17d.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_07.54.51_c697eb96.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_07.54.12_11856556.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_07.54.26_d808a5b4.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_07.54.52_e6db2c98.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_07.54.49_1272aa73.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-24_at_07.54.11_99bb4111.jpeg',
    ],
    waMessage:
      'Halo Admin LOKA Villa & Getaway Ciwidey (mitra resmi CV Villa Ciwidey), saya ingin konsultasi Paket Fun Game & Gathering di Ciwidey.',
  },
];
