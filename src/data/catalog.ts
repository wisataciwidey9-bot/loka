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
export const BRAND_NAME = 'CV Villa Ciwidey';
export const BRAND_TAGLINE = 'Serving Your Holiday Needs';
export const TRUST_BADGE_FULL =
  '100% Amanah • No Tipu-Tipu • Resmi Berbadan Hukum Legal CV (CV Villa Ciwidey)';
export const HERO_TRUST_BADGE =
  'Resmi Berbadan Hukum CV • 100% Amanah & Anti Penipuan';

export function buildWaUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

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
      'Seluruh cek harga, ketersediaan tanggal, dan pembayaran resmi hanya dilakukan melalui admin WhatsApp CV Villa Ciwidey (0822-9505-6408).',
  },
];

export const TRUST_PILLARS = [
  {
    number: '01',
    title: 'Legalitas Resmi Berbadan Hukum CV',
    description:
      'Dikelola secara profesional di bawah naungan CV Villa Ciwidey dengan alamat dan kontak admin resmi yang terverifikasi—amanah dan bebas risiko penipuan.',
  },
  {
    number: '02',
    title: 'Lokasi Strategis Dekat Wisata Ciwidey',
    description:
      'Mayoritas unit berada hanya 5–30 menit dari Kawah Putih, Ranca Upas, Situ Patenggang, Pemandian Air Panas Walini, dan Jembatan Rengganis.',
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
      '/assets/catalog/p3.jpg',
      '/assets/catalog/p4.jpg',
      '/assets/catalog/p9.jpg',
      '/assets/catalog/p8.jpg',
      '/assets/catalog/p12.jpg',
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
      '/assets/catalog/p25.jpg',
      '/assets/catalog/p27.jpg',
      '/assets/catalog/p29.jpg',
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
    specialRules: [
      'Karaoke portable dibatasi hingga pukul 22.00 WIB.',
    ],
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
      '/assets/catalog/p46.jpg',
      '/assets/catalog/p39.jpg',
      '/assets/catalog/p48.jpg',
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
      '/assets/catalog/p106.jpg',
      '/assets/catalog/p104.jpg',
      '/assets/catalog/p108.jpg',
      '/assets/catalog/p100.jpg',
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
      '/assets/catalog/p130.jpg',
      '/assets/catalog/p134.jpg',
      '/assets/catalog/p118.jpg',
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
    excluded: [
      'Sarapan pagi (Non-Breakfast)',
    ],
    images: [
      '/assets/catalog/p146.jpg',
      '/assets/catalog/p140.jpg',
      '/assets/catalog/p145.jpg',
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
    specialRules: [
      'Karaoke dibatasi maksimal hingga pukul 22.00 WIB.',
    ],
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
    excluded: [
      'Kolam pancing (fasilitas berbayar di lokasi)',
    ],
    images: [
      '/assets/catalog/p159.jpg',
      '/assets/catalog/p164.jpg',
      '/assets/catalog/p157.jpg',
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
    excluded: [
      'Kebutuhan makan siang/malam & perlengkapan pribadi',
    ],
    images: [
      '/assets/catalog/p177.jpg',
      '/assets/catalog/p188.jpg',
      '/assets/catalog/p176.jpg',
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
    excluded: [
      'Kolam renang',
      'Sarapan pagi (Non-Breakfast)',
    ],
    images: [
      '/assets/catalog/p197.jpg',
      '/assets/catalog/p194.jpg',
      '/assets/catalog/p203.jpg',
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
      '/assets/catalog/p225.jpg',
      '/assets/catalog/p224.jpg',
      '/assets/catalog/p236.jpg',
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
    excluded: [
      'Kebutuhan makan di luar sarapan yang tertera',
    ],
    images: [
      '/assets/catalog/p243.jpg',
      '/assets/catalog/p249.jpg',
      '/assets/catalog/p254.jpg',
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
    excluded: [
      'Perlengkapan pribadi & kebutuhan makan siang/malam',
    ],
    images: [
      '/assets/catalog/p264.jpg',
      '/assets/catalog/p267.jpg',
      '/assets/catalog/p262.jpg',
      '/assets/catalog/p266.jpg',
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
    excluded: [
      'Tambahan orang di luar kapasitas unit (konfirmasi WA)',
    ],
    images: [
      '/assets/catalog/p273.jpg',
      '/assets/catalog/p280.jpg',
      '/assets/catalog/p281.jpg',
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
    excluded: [
      'Kolam renang & fasilitas karaoke',
    ],
    images: [
      '/assets/catalog/p287.jpg',
      '/assets/catalog/p285.jpg',
      '/assets/catalog/p291.jpg',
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
    excluded: [
      'Dapur pribadi di dalam kamar',
    ],
    images: [
      '/assets/catalog/p301.jpg',
      '/assets/catalog/p302.jpg',
      '/assets/catalog/p307.jpg',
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
      '/assets/catalog/p315.jpg',
      '/assets/catalog/p310.jpg',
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
    excluded: [
      'Extrabed (tersedia berbayar sesuai permintaan)',
    ],
    images: [
      '/assets/catalog/p319.jpg',
      '/assets/catalog/p328.jpg',
      '/assets/catalog/p323.jpg',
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
      '/assets/catalog/p332.jpg',
      '/assets/catalog/p337.jpg',
      '/assets/catalog/p338.jpg',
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
      '/assets/catalog/p372.jpg',
      '/assets/catalog/p381.jpg',
      '/assets/catalog/p382.jpg',
      '/assets/catalog/p383.jpg',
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
    images: ['/assets/catalog/p56.jpg', '/assets/catalog/p55.jpg'],
    waMessage:
      'Halo Admin CV Villa Ciwidey, saya ingin info ketersediaan & reservasi Paket ATV Kebun Teh Rancabali.',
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
    images: ['/assets/catalog/p87.jpg', '/assets/catalog/p77.jpg'],
    waMessage:
      'Halo Admin CV Villa Ciwidey, saya ingin menanyakan jadwal & booking Paket Rafting Sungai Alami Ciwidey.',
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
    images: ['/assets/catalog/p344.jpg', '/assets/catalog/p359.jpg'],
    waMessage:
      'Halo Admin CV Villa Ciwidey, saya ingin tanya harga paket grup Paintball Battle di Ciwidey.',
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
    images: ['/assets/catalog/p211.jpg', '/assets/catalog/p207.jpg'],
    waMessage:
      'Halo Admin CV Villa Ciwidey, saya ingin konsultasi Paket Fun Game & Gathering di Ciwidey.',
  },
];
