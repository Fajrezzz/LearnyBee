// Data Ide Bisnis LearnyBee — 7 kategori.
// Angka modal/margin bersifat ilustrasi ("bukan jaminan keuntungan") dan
// ditandai jujur di antarmuka. Dua ide unggulan memiliki detail lengkap.

export type IdeaDetail = {
  ingredients: string[];
  steps: string[];
  capitalBreakdown: { label: string; amount: number }[];
  startSteps: string[];
  sellingTips: string[];
  hppPrefill: { items: { label: string; qty: number; price: number }[]; laborCost: number; otherCost: number; suggestedMargin: number };
};

export type BusinessIdea = {
  id: string;
  category: string;
  subcategory: string;
  name: string;
  description: string;
  capital: number;
  marginLabel: string;
  difficulty: 'Mudah' | 'Sedang' | 'Sulit';
  detail?: IdeaDetail;
};

export const IDEA_CATEGORIES = [
  'Makanan',
  'Minuman',
  'Fashion',
  'Kerajinan',
  'Jasa',
  'Toko Online',
  'Pertanian & Perkebunan',
] as const;

export const IDEAS: BusinessIdea[] = [
  {
    id: 'dimsum-ayam',
    category: 'Makanan',
    subcategory: 'Frozen Food',
    name: 'Dimsum Ayam',
    description: 'Dimsum ayam beku yang dijual satuan atau paket, cocok untuk camilan keluarga dan ide jualan modal kecil.',
    capital: 350000,
    marginLabel: 'Ilustrasi margin 30–45%',
    difficulty: 'Sedang',
    detail: {
      ingredients: [
        '500 g daging ayam giling',
        '100 g tepung tapioka',
        '2 siung bawang putih, haluskan',
        '1 butir telur',
        '1 sdm minyak wijen',
        '1 sdt garam, ½ sdt merica, 1 sdt gula',
        '25 lembar kulit pangsit',
        'Wortel parut untuk taburan',
      ],
      steps: [
        'Campur ayam giling, tapioka, bawang putih, telur, minyak wijen, dan bumbu hingga kalis.',
        'Ambil 1 sdt adonan, bungkus dengan kulit pangsit, lipat dan rapikan.',
        'Taburi wortel parut di atasnya.',
        'Kukus 15–20 menit hingga matang.',
        'Sajikan dengan saus atau bekukan sebagai frozen food.',
      ],
      capitalBreakdown: [
        { label: 'Daging ayam 500 g', amount: 35000 },
        { label: 'Tepung tapioka & bumbu', amount: 25000 },
        { label: 'Kulit pangsit & wortel', amount: 20000 },
        { label: 'Kemasan mika + stiker (50 pcs)', amount: 40000 },
        { label: 'Gas & alat kukus (proporsional)', amount: 30000 },
      ],
      startSteps: [
        'Hitung HPP per porsi dengan Kalkulator HPP LearnyBee.',
        'Uji rasa ke 5–10 orang terdekat dan minta masukan.',
        'Buat 2 ukuran: satuan (isi 5) dan paket keluarga (isi 10).',
        'Tawarkan ke grup WhatsApp keluarga/RT sebelum buka di marketplace.',
      ],
      sellingTips: [
        'Foto produk dengan cahaya alami dan latar polos.',
        'Bundling "beli 2 gratis 1" di akhir pekan.',
        'Jual frozen: tahan lama, memperluas area pengiriman.',
        'Catat setiap transaksi di Pembukuan agar tahu untung riil.',
      ],
      hppPrefill: {
        items: [
          { label: 'Daging ayam (per 5 porsi)', qty: 1, price: 35000 },
          { label: 'Tepung & bumbu', qty: 1, price: 25000 },
          { label: 'Kulit pangsit & wortel', qty: 1, price: 20000 },
        ],
        laborCost: 15000,
        otherCost: 10000,
        suggestedMargin: 40,
      },
    },
  },
  {
    id: 'es-kopi-susu-gula-aren',
    category: 'Minuman',
    subcategory: 'Kopi Kekinian',
    name: 'Es Kopi Susu Gula Aren',
    description: 'Minuman kekinian dengan bahan sederhana, disajikan dingin dalam botol cup — favorit mahasiswa dan pekerja.',
    capital: 300000,
    marginLabel: 'Ilustrasi margin 40–55%',
    difficulty: 'Mudah',
    detail: {
      ingredients: [
        '100 g kopi bubuk robusta',
        '500 ml susu UHT full cream',
        '200 g gula aren cair',
        'Es batu secukupnya',
        'Botol cup 250 ml + sedotan',
      ],
      steps: [
        'Seduh kopi dengan 300 ml air panas, saring, dinginkan.',
        'Larutkan gula aren dengan sedikit air panas jika masih kental.',
        'Tuang 50 ml kopi + 30 ml gula aren + 100 ml susu ke dalam botol.',
        'Tambahkan es batu, tutup rapat, simpan di chiller.',
        'Kocok sebelum diminum.',
      ],
      capitalBreakdown: [
        { label: 'Kopi bubuk 100 g', amount: 25000 },
        { label: 'Susu UHT 500 ml', amount: 18000 },
        { label: 'Gula aren 200 g', amount: 15000 },
        { label: 'Botol cup + sedotan (25 pcs)', amount: 35000 },
        { label: 'Es batu & listrik', amount: 15000 },
      ],
      startSteps: [
        'Tentukan harga jual setelah melihat saran HPP di Kalkulator HPP.',
        'Mulai dari titip jual di kantin kampus / warung sekitar.',
        'Buat nama brand sederhana + stiker label botol.',
        'Sediakan pembayaran QRIS untuk memudahkan pembeli.',
      ],
      sellingTips: [
        'Promo "first order" di story media sosial (tanpa spam).',
        'Varian gula normal/sedikit untuk yang takut manis.',
        'Jam sibuk: 09.00–11.00 dan 15.00–17.00 — stok lebih banyak.',
        'Gunakan Tips Pemasaran LearnyBee untuk strategi konten.',
      ],
      hppPrefill: {
        items: [
          { label: 'Kopi & gula aren (per 5 gelas)', qty: 1, price: 40000 },
          { label: 'Susu UHT (per 5 gelas)', qty: 1, price: 18000 },
          { label: 'Botol cup + sedotan', qty: 5, price: 1400 },
        ],
        laborCost: 10000,
        otherCost: 8000,
        suggestedMargin: 50,
      },
    },
  },
  {
    id: 'nasi-kuning-wrap',
    category: 'Makanan',
    subcategory: 'Katering Harian',
    name: 'Nasi Kuning Wrap',
    description: 'Nasi kuning praktis dibungkus, dijual untuk sarapan kantor dan sekolah.',
    capital: 250000,
    marginLabel: 'Ilustrasi margin 25–40%',
    difficulty: 'Sedang',
  },
  {
    id: 'keripik-singkong',
    category: 'Makanan',
    subcategory: 'Camilan',
    name: 'Keripik Singkong Aneka Rasa',
    description: 'Camilan tahan lama dengan varian balado, jagung bakar, dan keju.',
    capital: 200000,
    marginLabel: 'Ilustrasi margin 35–50%',
    difficulty: 'Mudah',
  },
  {
    id: 'thai-tea',
    category: 'Minuman',
    subcategory: 'Minuman Dingin',
    name: 'Thai Tea Kemasan Botol',
    description: 'Minuman teh susu dalam botol, cocok untuk dijual di acara dan kantin.',
    capital: 250000,
    marginLabel: 'Ilustrasi margin 40–55%',
    difficulty: 'Mudah',
  },
  {
    id: 'jus-buah-sehat',
    category: 'Minuman',
    subcategory: 'Minuman Sehat',
    name: 'Jus Buah Segar',
    description: 'Jus tanpa gula tambahan untuk pasar kesehatan dan gym.',
    capital: 300000,
    marginLabel: 'Ilustrasi margin 35–50%',
    difficulty: 'Mudah',
  },
  {
    id: 'kaos-print-on-demand',
    category: 'Fashion',
    subcategory: 'Kaos',
    name: 'Kaos Custom Print-on-Demand',
    description: 'Kaos desain sendiri tanpa stok — produksi setelah pesanan masuk.',
    capital: 150000,
    marginLabel: 'Ilustrasi margin 30–45%',
    difficulty: 'Mudah',
  },
  {
    id: 'hijab-syari',
    category: 'Fashion',
    subcategory: 'Muslim Fashion',
    name: 'Hijab Syari Bahan Ceruty',
    description: 'Hijab nyaman dengan varian warna pastel untuk pasar dewasa muda.',
    capital: 500000,
    marginLabel: 'Ilustrasi margin 35–50%',
    difficulty: 'Sedang',
  },
  {
    id: 'totebag-kanvas',
    category: 'Kerajinan',
    subcategory: 'Aksesori',
    name: 'Totebag Kanvas Sablon',
    description: 'Tas kanvas ramah lingkungan dengan sablon custom untuk komunitas dan event.',
    capital: 300000,
    marginLabel: 'Ilustrasi margin 40–55%',
    difficulty: 'Sedang',
  },
  {
    id: 'lilin-aromaterapi',
    category: 'Kerajinan',
    subcategory: 'Home Décor',
    name: 'Lilin Aromaterapi',
    description: 'Lilin soya dengan aroma lavender/vanilla untuk relaksasi.',
    capital: 250000,
    marginLabel: 'Ilustrasi margin 45–60%',
    difficulty: 'Mudah',
  },
  {
    id: 'les-privat',
    category: 'Jasa',
    subcategory: 'Pendidikan',
    name: 'Les Privat Anak SD',
    description: 'Jasa les privat datang ke rumah untuk pelajaran Matematika dan B. Indonesia.',
    capital: 100000,
    marginLabel: 'Ilustrasi margin 60–80%',
    difficulty: 'Mudah',
  },
  {
    id: 'laundry-kiloan',
    category: 'Jasa',
    subcategory: 'Rumah Tangga',
    name: 'Laundry Kiloan',
    description: 'Jasa cuci setrika dengan layanan antar-jemput untuk kos dan rumah.',
    capital: 1500000,
    marginLabel: 'Ilustrasi margin 25–40%',
    difficulty: 'Sulit',
  },
  {
    id: 'reseller-skincare',
    category: 'Toko Online',
    subcategory: 'Reseller',
    name: 'Reseller Skincare BPOM',
    description: 'Berjualan produk skincare legal tanpa stok besar melalui marketplace.',
    capital: 200000,
    marginLabel: 'Ilustrasi margin 20–35%',
    difficulty: 'Mudah',
  },
  {
    id: 'dropship-alat-tulis',
    category: 'Toko Online',
    subcategory: 'Dropship',
    name: 'Dropship Alat Tulis Sekolah',
    description: 'Menjual alat tulis ke sekolah-sekolah tanpa modal stok.',
    capital: 100000,
    marginLabel: 'Ilustrasi margin 15–30%',
    difficulty: 'Mudah',
  },
  {
    id: 'hidroponik-rumahan',
    category: 'Pertanian & Perkebunan',
    subcategory: 'Hidroponik',
    name: 'Sayur Hidroponik Rumahan',
    description: 'Menanam selada, pakcoy, dan kangkung hidroponik untuk pasar sekitar.',
    capital: 750000,
    marginLabel: 'Ilustrasi margin 30–45%',
    difficulty: 'Sedang',
  },
  {
    id: 'bibit-buah',
    category: 'Pertanian & Perkebunan',
    subcategory: 'Perbenihan',
    name: 'Bibit Buah Unggul',
    description: 'Menjual bibit jeruk, alpukat, dan mangga hasil okulasi untuk petani dan hobiis.',
    capital: 1000000,
    marginLabel: 'Ilustrasi margin 35–55%',
    difficulty: 'Sulit',
  },
];

export function findIdea(id: string): BusinessIdea | undefined {
  return IDEAS.find((i) => i.id === id);
}
