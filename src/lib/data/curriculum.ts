import type { Lesson } from '@/types';

// === Struktur kurikulum LearnyBee ===

export const LEVELS = ['SD', 'SMP', 'SMA', 'Persiapan UTBK', 'Mahasiswa'] as const;

export const SD_SUBJECTS = [
  { id: 'Matematika', icon: 'calculator' },
  { id: 'Bahasa Indonesia', icon: 'book' },
  { id: 'Bahasa Inggris', icon: 'globe' },
  { id: 'IPA', icon: 'spark' },
  { id: 'PJOK', icon: 'heart' },
  { id: 'Pancasila', icon: 'star' },
  { id: 'Agama', icon: 'moon' },
] as const;

export const SMP_SUBJECTS = SD_SUBJECTS;

export const SMA_GROUPS: { group: string; subjects: string[] }[] = [
  { group: 'SMA IPA', subjects: ['Fisika', 'Kimia', 'Biologi', 'Matematika'] },
  { group: 'SMA IPS', subjects: ['Geografi', 'Sosiologi', 'Ekonomi'] },
  { group: 'SMA Bahasa', subjects: ['Bahasa Indonesia', 'Bahasa Inggris', 'Bahasa Arab', 'Bahasa Jepang', 'Bahasa Korea'] },
];

export const UTBK_SUBTESTS = [
  'Penalaran Umum',
  'Pemahaman Bacaan & Menulis',
  'Pengetahuan Kuantitatif',
  'Literasi Bahasa Indonesia',
  'Literasi Bahasa Inggris',
  'Penalaran Matematika',
] as const;

export const MAJORS: Record<string, string[][]> = {
  Akuntansi: [
    ['Pengantar Akuntansi', 'Prinsip Dasar Akuntansi'],
    ['Akuntansi Keuangan Menengah', 'Aplikasi Komputer Akuntansi'],
    ['Akuntansi Biaya', 'Akuntansi Keuangan Lanjutan'],
    ['Akuntansi Manajemen', 'Sistem Informasi Akuntansi'],
    ['Auditing', 'Akuntansi Sektor Publik'],
    ['Akuntansi Pajak', 'Analisis Laporan Keuangan'],
    ['Seminar Akuntansi', 'Etika Profesi Akuntan'],
    ['Skripsi', 'Praktik Kerja Profesi'],
  ],
  Manajemen: [
    ['Pengantar Manajemen', 'Prinsip-prinsip Manajemen'],
    ['Manajemen Pemasaran', 'Perilaku Organisasi'],
    ['Manajemen Keuangan', 'Manajemen Sumber Daya Manusia'],
    ['Manajemen Operasi', 'Manajemen Strategik'],
    ['Kewirausahaan', 'Manajemen Perubahan'],
    ['Manajemen Risiko', 'Manajemen Proyek'],
    ['Seminar Manajemen', 'Kepemimpinan'],
    ['Skripsi', 'Praktik Kerja Lapangan'],
  ],
  'Teknik Informatika': [
    ['Algoritma & Pemrograman', 'Matematika Diskrit'],
    ['Struktur Data', 'Basis Data'],
    ['Pemrograman Web', 'Sistem Operasi'],
    ['Kecerdasan Buatan', 'Jaringan Komputer'],
    ['Rekayasa Perangkat Lunak', 'Keamanan Informasi'],
    ['Pemrograman Mobile', 'Komputasi Awan'],
    ['Proyek Perangkat Lunak', 'Etika Profesi TI'],
    ['Skripsi', 'Kerja Praktik'],
  ],
  'Sistem Informasi': [
    ['Pengantar Sistem Informasi', 'Logika & Algoritma'],
    ['Basis Data', 'Pemrograman Berorientasi Objek'],
    ['Analisis & Desain Sistem', 'Manajemen Proyek TI'],
    ['E-Business', 'Data Mining'],
    ['Manajemen Layanan TI', 'Tata Kelola TI'],
    ['Integrasi Sistem', 'UX Design'],
    ['Seminar Sistem Informasi', 'Audit Sistem Informasi'],
    ['Skripsi', 'Kerja Praktik'],
  ],
  'Teknik Industri': [
    ['Pengantar Teknik Industri', 'Kalkulus & Aljabar Linear'],
    ['Statistika Industri', 'Ergonomi'],
    ['Perencanaan & Pengendalian Produksi', 'Riset Operasi'],
    ['Manajemen Rantai Pasok', 'Kualitas & Produktivitas'],
    ['Simulasi Sistem', 'Manajemen Logistik'],
    ['Sistem Manufaktur', 'Teknologi Informasi Industri'],
    ['Seminar Teknik Industri', 'Manajemen Proyek Industri'],
    ['Skripsi', 'Kerja Praktik Industri'],
  ],
  'Teknik Mesin': [
    ['Pengantar Teknik Mesin', 'Fisika Teknik'],
    ['Mekanika Teknik', 'Termodinamika'],
    ['Bahan Teknik', 'Mesin Konversi Energi'],
    ['Teknik Pembuatan', 'Perancangan Mesin'],
    ['Sistem Kendali', 'Teknik Tenaga Uap'],
    ['Manufaktur Lanjut', 'Kendaraan Bermotor'],
    ['Seminar Teknik Mesin', 'K3 Industri'],
    ['Skripsi', 'Kerja Praktik'],
  ],
  Kedokteran: [
    ['Anatomi & Fisiologi', 'Biokimia Kedokteran'],
    ['Histologi & Embriologi', 'Patologi Umum'],
    ['Farmakologi', 'Mikrobiologi Klinik'],
    ['Patologi Klinik', 'Ilmu Bedah'],
    ['Ilmu Penyakit Dalam', 'Kesehatan Masyarakat'],
    ['Anestesi & Gawat Darurat', 'Neurologi'],
    ['Kedokteran Forensik', 'Etik Kedokteran'],
    ['Profesi Kedokteran', 'Koas (Klinik)'],
  ],
  'Ilmu Komunikasi': [
    ['Pengantar Ilmu Komunikasi', 'Teori Komunikasi'],
    ['Komunikasi Massa', 'Jurnalistik'],
    ['Komunikasi Organisasi', 'Public Relations'],
    ['Kajian Media', 'Komunikasi Pemasaran'],
    ['Fotografi & Videografi', 'Komunikasi Politik'],
    ['Strategi Komunikasi', 'Komunikasi Interkultural'],
    ['Seminar Ilmu Komunikasi', 'Media Digital'],
    ['Skripsi', 'Praktik Kerja Lapangan'],
  ],
  Hukum: [
    ['Pengantar Ilmu Hukum', 'Hukum Perdata'],
    ['Hukum Pidana', 'Hukum Tata Negara'],
    ['Hukum Administrasi Negara', 'Hukum Internasional'],
    ['Hukum Dagang', 'Hukum Agraria'],
    ['Hukum Acara Perdata', 'Hukum Acara Pidana'],
    ['Hukum Lingkungan', 'Hukum Ketenagakerjaan'],
    ['Seminar Hukum', 'Etika Profesi Advokat'],
    ['Skripsi', 'Klinik Hukum'],
  ],
  Pendidikan: [
    ['Pengantar Ilmu Pendidikan', 'Psikologi Pendidikan'],
    ['Kurikulum & Pembelajaran', 'Metodologi Penelitian Pendidikan'],
    ['Teknologi Pendidikan', 'Manajemen Pendidikan'],
    ['Evaluasi Pembelajaran', 'Bimbingan & Konseling'],
    ['Pendidikan Inklusif', 'Pendidikan Karakter'],
    ['Micro Teaching', 'Sosiologi Pendidikan'],
    ['Seminar Pendidikan', 'Literasi Digital Pendidikan'],
    ['Skripsi', 'Praktik Pengalaman Lapangan (PPL)'],
  ],
  Lainnya: [
    ['Pengantar Ilmu Sosial', 'Metodologi Penelitian'],
    ['Matematika Terapan', 'Statistika Sosial'],
    ['Bahasa Akademik', 'Kewarganegaraan'],
    ['Etika & Filsafat', 'Ekonomi Pembangunan'],
    ['Sosiologi Umum', 'Psikologi Umum'],
    ['Manajemen Proyek Sosial', 'Kewirausahaan Sosial'],
    ['Seminar Umum', 'Literasi Riset'],
    ['Skripsi', 'Kerja Praktik Umum'],
  ],
};

// === Daftar bab per mata pelajaran (tuple: [id, judul, deskripsi]) ===
type ChapterT = [string, string, string];
export const SUBJECT_CHAPTERS: Record<string, ChapterT[]> = {
  'SD/Matematika': [
    ['bilangan', 'Bilangan & Operasi Hitung', 'Penjumlahan, pengurangan, perkalian, pembagian.'],
    ['pecahan', 'Pecahan & Pembulatan', 'Mengenal pecahan sederhana dan pembulatan bilangan.'],
    ['pengukuran', 'Pengukuran & Geometri', 'Satuan panjang, berat, waktu, dan bangun datar.'],
    ['soal-cerita', 'Soal Cerita', 'Menerapkan hitungan pada masalah sehari-hari.'],
  ],
  'SD/Bahasa Indonesia': [
    ['membaca', 'Membaca Pemahaman', 'Memahami isi bacaan pendek.'],
    ['menulis', 'Menulis Paragraf', 'Menyusun kalimat dan paragraf yang runtut.'],
    ['ejaan', 'Ejaan & Tata Bahasa', 'Penggunaan huruf kapital dan tanda baca.'],
  ],
  'SD/Bahasa Inggris': [
    ['abc', 'Alphabet & Greetings', 'Letters, greetings, and simple words.'],
    ['vocabulary', 'Basic Vocabulary', 'Numbers, colors, family, and daily objects.'],
    ['sentences', 'Simple Sentences', 'Introducing yourself and simple conversations.'],
  ],
  'SD/IPA': [
    ['makhluk', 'Makhluk Hidup', 'Tumbuhan, hewan, dan kebutuhannya.'],
    ['tubuh', 'Tubuh Manusia', 'Organ tubuh dan fungsinya.'],
    ['alam', 'Benda & Lingkungan', 'Sifat benda, cuaca, dan perawatan lingkungan.'],
  ],
  'SD/PJOK': [
    ['gerak', 'Gerak Dasar', 'Lompat, lari, lempar, dan tangkap.'],
    ['kebugaran', 'Kebugaran Jasmani', 'Senam dan kebiasaan hidup sehat.'],
  ],
  'SD/Pancasila': [
    ['sila', 'Nilai-nilai Pancasila', 'Makna setiap sila dalam kehidupan sehari-hari.'],
    ['kewargaan', 'Sikap Warga Negara', 'Gotong royong, disiplin, dan tanggung jawab.'],
  ],
  'SD/Agama': [
    ['akidah', 'Dasar-dasar Agama', 'Pengenalan nilai dan ibadah dasar.'],
    ['akhlak', 'Akhlak Terpuji', 'Jujur, santun, dan peduli sesama.'],
  ],
  'SMP/Matematika': [
    ['bilangan', 'Bilangan Bulat & Pecahan', 'Operasi hitung dan sifat-sifatnya.'],
    ['aljabar', 'Persamaan Linear', 'Variabel, koefisien, dan menyelesaikan persamaan.'],
    ['geometri', 'Bangun Datar', 'Segitiga, persegi, dan keliling-luas.'],
    ['statistika', 'Statistika Dasar', 'Mean, median, modus, dan diagram.'],
  ],
  'SMP/Bahasa Indonesia': [
    ['teks', 'Teks Eksposisi & Narasi', 'Struktur dan gaya bahasa teks.'],
    ['tatabahasa', 'Tata Bahasa', 'Kata baku, imbuhan, dan kalimat efektif.'],
    ['sastra', 'Puisi & Cerpen', 'Membaca dan menulis karya sastra sederhana.'],
  ],
  'SMP/Bahasa Inggris': [
    ['tenses', 'Simple Tenses', 'Simple present, past, and future.'],
    ['vocabulary', 'Daily Vocabulary', 'Food, travel, and school vocabulary.'],
    ['writing', 'Short Texts', 'Describing people and places in writing.'],
  ],
  'SMP/IPA': [
    ['fisika', 'Gerak & Gaya', 'Kecepatan, gaya, dan energi.'],
    ['biologi', 'Sistem Organ Tubuh', 'Pencernaan, pernapasan, dan saraf.'],
    ['kimia', 'Zat & Perubahannya', 'Campuran, larutan, dan perubahan wujud.'],
    ['alam', 'Tata Surya & Bumi', 'Planet, rotasi-revolusi, dan gerhana.'],
  ],
  'SMP/IPS': [
    ['ekonomi', 'Kegiatan Ekonomi', 'Produksi, distribusi, dan konsumsi.'],
    ['geografi', 'Keragaman Wilayah', 'Peta, iklim, dan sumber daya alam.'],
    ['sosiologi', 'Kehidupan Bermasyarakat', 'Norma, lembaga sosial, dan keberagaman.'],
  ],
  'SMP/Pancasila': [
    ['uud', 'Pancasila & UUD 1945', 'Hubungan sila dengan norma bernegara.'],
    ['karakter', 'Pendidikan Karakter', 'Toleransi, demokrasi, dan persatuan.'],
  ],
  'SMP/Agama': [
    ['keimanan', 'Keimanan & Ibadah', 'Landasan keimanan dan praktik ibadah.'],
    ['muamalah', 'Muamalah & Akhlak', 'Jujur, amanah, dan peduli sosial.'],
  ],
  'SMA/Fisika': [
    ['mekanika', 'Kinematika & Dinamika', 'Gerak lurus, gaya, dan hukum Newton.'],
    ['energi', 'Energi & Usaha', 'Usaha, energi kinetik-potensial, dan daya.'],
    ['listrik', 'Listrik & Magnet', 'Arus, tegangan, hambatan, dan medan magnet.'],
  ],
  'SMA/Kimia': [
    ['atom', 'Struktur Atom & Periodik', 'Konfigurasi elektron dan tabel periodik.'],
    ['mol', 'Konsep Mol', 'Perhitungan massa, mol, dan persamaan kimia.'],
    ['asam-basa', 'Asam & Basa', 'pH, larutan penyangga, dan titrasi.'],
  ],
  'SMA/Biologi': [
    ['sel', 'Sel & Jaringan', 'Struktur, fungsi, dan jaringan tumbuhan-hewan.'],
    ['sistem', 'Sistem Organ Manusia', 'Koordinasi, ekskresi, dan reproduksi.'],
    ['genetika', 'Genetika & Pewarisan', 'DNA, gen, dan hukum pewarisan.'],
  ],
  'SMA/Matematika': [
    ['fungsi', 'Fungsi & Persamaan', 'Fungsi linear, kuadrat, dan komposisinya.'],
    ['trigonometri', 'Trigonometri', 'Perbandingan trigonometri dan identitas.'],
    ['kalkulus', 'Limit & Turunan', 'Limit fungsi dan penerapan turunan.'],
    ['statistika', 'Peluang & Statistika', 'Peluang kejadian dan penarikan simpulan.'],
  ],
  'SMA/Geografi': [
    ['bentang', 'Bentang Alam & Iklim', 'Proses pembentukan permukaan bumi.'],
    ['demografi', 'Kependudukan & Persebaran', 'Pertumbuhan dan migrasi penduduk.'],
    ['wilayah', 'Pengelolaan Wilayah', 'Sumber daya alam dan pembangunan wilayah.'],
  ],
  'SMA/Sosiologi': [
    ['sosial', 'Perubahan Sosial', 'Faktor pendorong dan dampak perubahan.'],
    ['kelompok', 'Kelompok Sosial', 'Struktur sosial dan dinamika kelompok.'],
    ['konflik', 'Konflik & Integrasi', 'Penyelesaian konflik dan integrasi nasional.'],
  ],
  'SMA/Ekonomi': [
    ['mikro', 'Permintaan & Penawaran', 'Mekanisme harga dan elastisitas.'],
    ['makro', 'Uang & Kebijakan Ekonomi', 'Inflasi, APBN, dan kebijakan pemerintah.'],
    ['perdagangan', 'Perdagangan Internasional', 'Neraca perdagangan dan kurs valuta asing.'],
  ],
  'SMA/Bahasa Indonesia': [
    ['esai', 'Esai & Argumentasi', 'Menulis karya ilmiah populer.'],
    ['literasi', 'Literasi Lanjutan', 'Kritik sastra dan analisis teks.'],
  ],
  'SMA/Bahasa Inggris': [
    ['academic', 'Academic English', 'Formal writing and presentation skills.'],
    ['literature', 'Reading Literature', 'Short stories and poems analysis.'],
  ],
  'SMA/Bahasa Arab': [
    ['isim', 'Kosakata & Nahwu Dasar', 'Isim, fiil, dan kalimat dasar.'],
    ['muhadatsah', 'Percakapan', 'Sapaan, profesi, dan aktivitas sehari-hari.'],
  ],
  'SMA/Bahasa Jepang': [
    ['hiragana', 'Hiragana & Katakana', 'Sistem penulisan dasar Jepang.'],
    ['nihongo', 'Percakapan Dasar', 'Perkenalan dan kehidupan sehari-hari.'],
  ],
  'SMA/Bahasa Korea': [
    ['hangul', 'Hangul Dasar', 'Huruf dan suku kata Korea.'],
    ['hangugeo', 'Percakapan Dasar', 'Sapaan, bilangan, dan kehidupan sehari-hari.'],
  ],
  'UTBK/Penalaran Umum': [
    ['logika', 'Logika & Penalaran', 'Kesimpulan, premis, dan silogisme.'],
    ['penalaran-data', 'Penalaran Data', 'Membaca tabel, grafik, dan informasi kompleks.'],
    ['argumentasi', 'Penalaran Argumen', 'Identifikasi asumsi dan kekuatan argumen.'],
  ],
  'UTBK/Pemahaman Bacaan & Menulis': [
    ['pemahaman', 'Pemahaman Teks', 'Ide pokok, makna kontekstual, dan inferensi.'],
    ['menulis', 'Menulis Efektif', 'Paragraf, koherensi, dan penyuntingan kalimat.'],
  ],
  'UTBK/Pengetahuan Kuantitatif': [
    ['kuantitatif', 'Konsep Kuantitatif', 'Rasio, persentase, dan bilangan.'],
    ['data-kuant', 'Interpretasi Data', 'Data grafik dan perbandingan kuantitatif.'],
  ],
  'UTBK/Literasi Bahasa Indonesia': [
    ['literasi-teks', 'Literasi Teks Indonesia', 'Teks fungsional, akademik, dan populer.'],
    ['kosakata', 'Kosakata & Kebahasaan', 'Pilihan kata, diksi, dan register.'],
  ],
  'UTBK/Literasi Bahasa Inggris': [
    ['reading', 'Academic Reading', 'Passage analysis and vocabulary in context.'],
    ['grammar', 'Grammar & Usage', 'Sentence structure and common errors.'],
  ],
  'UTBK/Penalaran Matematika': [
    ['kuant-logic', 'Matematika Penalaran', 'Pola bilangan, aljabar, dan geometri penalaran.'],
    ['soal-cerita', 'Model Matematika', 'Menerjemahkan situasi ke model matematika.'],
  ],
  'Mahasiswa/Akuntansi': [
    ['persamaan-dasar', 'Persamaan Dasar Akuntansi', 'Aset = Liabilitas + Ekuitas dan dampak transaksi.'],
    ['jurnal', 'Jurnal & Buku Besar', 'Mencatat transaksi dan mempostingnya.'],
    ['laporan', 'Laporan Keuangan', 'Laba rugi dan neraca sederhana.'],
  ],
};

// === Pelajaran lengkap (8 konten unggulan) ===
export const LESSONS: Lesson[] = [
  {
    id: 'smp-mtk-persamaan-linear',
    title: 'Persamaan Linear Satu Variabel',
    subject: 'Matematika',
    level: 'SMP',
    summary:
      'Persamaan linear satu variabel adalah kalimat terbuka berbentuk ax + b = c yang hanya memiliki satu variabel dengan pangkat satu. Menyelesaikannya berarti mencari nilai variabel yang membuat kedua ruas sama.',
    terms: [
      { term: 'Variabel', def: 'Simbol (biasanya x atau y) yang mewakili nilai belum diketahui.' },
      { term: 'Koefisien', def: 'Angka pengali variabel, misalnya pada 3x, koefisiennya 3.' },
      { term: 'Konstanta', def: 'Nilai tetap tanpa variabel, misalnya 5 pada 3x + 5.' },
      { term: 'Ruas', def: 'Bagian persamaan di kiri atau kanan tanda "="' },
    ],
    summaryPoints: [
      'Persamaan linear satu variabel memakai pangkat satu, contoh 2x + 3 = 11.',
      'Cara penyelesaian: pindahkan konstanta ke satu ruas, koefisien ke ruas lain.',
      'Bisa memakai sifat penjumlahan/pengurangan atau perkalian/pembagian kedua ruas.',
      'Selalu periksa hasil dengan memasukkan nilai x kembali ke persamaan awal.',
    ],
    videoUrl: 'https://www.youtube.com/embed/videoseries?list=PLmock-linear',
    videoNote: 'Video pembelajaran resmi sedang disiapkan tim konten LearnyBee.',
    explanation: [
      'Misalnya 2x + 3 = 11. Kita ingin mencari x agar persamaan ini benar.',
      'Langkah 1: kurangi kedua ruas dengan 3 → 2x = 8.',
      'Langkah 2: bagi kedua ruas dengan 2 → x = 4.',
      'Periksa: 2(4) + 3 = 8 + 3 = 11 ✓. Jadi x = 4 adalah penyelesaiannya.',
      'Contoh lain: 5x − 7 = 3x + 1. Pindahkan 3x ke kiri dan −7 ke kanan → 2x = 8 → x = 4. Periksa lagi ya!',
    ],
    exercises: [
      { q: 'Tentukan nilai x dari 3x + 5 = 20.', a: 'x = 5 (karena 3x = 15)', hint: 'Kurangi 5 dari kedua ruas dulu.' },
      { q: 'Selesaikan 4x − 6 = 2x + 8.', a: 'x = 7 (2x = 14)', hint: 'Kumpulkan variabel di ruas kiri.' },
      { q: 'Umur Adi 3 kali umur Budi. Jumlah umur mereka 24 tahun. Berapa umur Budi?', a: 'Budi 6 tahun, Adi 18 tahun', hint: 'Misalkan umur Budi = x, maka umur Adi = 3x.' },
    ],
    quiz: [
      { q: 'Hasil dari 2x + 3 = 11 adalah…', options: ['x = 3', 'x = 4', 'x = 5', 'x = 7'], answer: 1, explain: '2x = 8, sehingga x = 4.' },
      { q: 'Bentuk persamaan linear satu variabel adalah…', options: ['x² + 2x = 5', '3x + 2 = 10', '2x + y = 6', '5/x = 1'], answer: 1, explain: 'Pangkat variabelnya satu dan hanya satu variabel.' },
      { q: 'Jika 5x − 4 = 2x + 8, maka x = …', options: ['2', '3', '4', '5'], answer: 2, explain: '3x = 12 → x = 4.' },
    ],
    beeQa: [
      { q: 'Kenapa hasilnya harus dicek ulang?', a: 'Karena kesalahan tanda saat memindahkan ruas sangat umum. Dengan memasukkan nilai x kembali ke persamaan awal, kita memastikan jawaban benar-benar tepat.' },
      { q: 'Kalau ada pecahan, bagaimana?', a: 'Kalikan kedua ruas dengan penyebut pecahan untuk menghapusnya, lalu lanjutkan seperti biasa. Contoh: x/2 = 5 → x = 10.' },
    ],
  },
  {
    id: 'uni-akuntansi-persamaan-dasar',
    title: 'Persamaan Dasar Akuntansi',
    subject: 'Akuntansi',
    level: 'Mahasiswa',
    summary:
      'Persamaan dasar akuntansi berbunyi Aset = Liabilitas + Ekuitas. Setiap transaksi yang terjadi pada perusahaan selalu menjaga keseimbangan persamaan ini.',
    terms: [
      { term: 'Aset', def: 'Kekayaan perusahaan: kas, persediaan, peralatan, piutang.' },
      { term: 'Liabilitas', def: 'Kewajiban/utang perusahaan kepada pihak lain.' },
      { term: 'Ekuitas', def: 'Hak pemilik atas aset setelah dikurangi liabilitas (modal).' },
      { term: 'Transaksi', def: 'Peristiwa ekonomi yang mengubah posisi keuangan perusahaan.' },
    ],
    summaryPoints: [
      'Aset = Liabilitas + Ekuitas selalu seimbang.',
      'Menambah aset bisa dengan menambah liabilitas atau ekuitas.',
      'Mengurangi aset (misal belanja) bisa diimbangi pengurangan aset lain (kas) — tetap seimbang.',
      'Laporan keuangan lahir dari pencatatan transaksi berbasis persamaan ini.',
    ],
    videoUrl: 'https://www.youtube.com/embed/videoseries?list=PLmock-akuntansi',
    videoNote: 'Video pembelajaran resmi sedang disiapkan tim konten LearnyBee.',
    explanation: [
      'Bayangkan sebuah toko. Kas, etalase, dan stok barang adalah aset.',
      'Jika pemilik menyetor modal Rp5.000.000: aset (kas) naik 5 juta, ekuitas naik 5 juta → seimbang.',
      'Jika toko berutang bahan baku Rp2.000.000: aset (persediaan) naik 2 juta, liabilitas naik 2 juta → seimbang.',
      'Membayar sewa Rp1.000.000: kas turun 1 juta, ekuitas turun 1 juta (beban sewa) → seimbang.',
      'Prinsipnya: setiap transaksi memengaruhi minimal dua akun dan persamaan tidak pernah "rusak".',
    ],
    exercises: [
      { q: 'Sebutkan persamaan dasar akuntansi.', a: 'Aset = Liabilitas + Ekuitas.', hint: 'Ingat kata "ALE".' },
      { q: 'Modal Rp5 juta disetor ke kas perusahaan. Apa yang berubah?', a: 'Kas (aset) +5 juta, Modal (ekuitas) +5 juta.', hint: 'Dua akun berubah, persamaan tetap seimbang.' },
      { q: 'Bayar sewa Rp1 juta tunai. Apa yang berubah?', a: 'Kas (aset) −1 juta, ekuitas −1 juta (beban).', hint: 'Beban mengurangi ekuitas.' },
    ],
    quiz: [
      { q: 'Persamaan dasar akuntansi adalah…', options: ['Aset = Liabilitas + Ekuitas', 'Aset = Pendapatan − Beban', 'Liabilitas = Aset + Ekuitas', 'Modal = Aset + Liabilitas'], answer: 0, explain: 'Rumus dasarnya Aset = Liabilitas + Ekuitas.' },
      { q: 'Perusahaan membeli peralatan tunai. Yang terjadi adalah…', options: ['Aset naik, aset turun', 'Aset naik, liabilitas naik', 'Aset turun, ekuitas turun', 'Liabilitas naik, ekuitas turun'], answer: 0, explain: 'Peralatan (aset) naik, kas (aset) turun, total aset tetap.' },
      { q: 'Jika liabilitas naik dan aset tetap, maka ekuitas…', options: ['naik', 'turun', 'tetap', 'tidak dapat ditentukan'], answer: 1, explain: 'Aset = L + E, jika A tetap dan L naik, E harus turun.' },
    ],
    beeQa: [
      { q: 'Mengapa harus seimbang?', a: 'Karena setiap aset yang dimiliki perusahaan pasti berasal dari dana pemberi dana: pemilik (ekuitas) atau kreditor (liabilitas). Tidak ada aset yang "datang sendiri".' },
      { q: 'Apa beda aset dan liabilitas?', a: 'Aset adalah harta yang dimiliki dan memberi manfaat di masa depan. Liabilitas adalah kewajiban yang harus dibayar kepada pihak lain.' },
    ],
  },
  {
    id: 'sd-bi-a-i-u-e-o',
    title: 'Mengenal Huruf A, I, U, E, O',
    subject: 'Bahasa Indonesia',
    level: 'SD',
    summary:
      'A, I, U, E, O adalah huruf vokal. Hampir setiap kata dalam bahasa Indonesia mengandung huruf vokal. Dengan mengenalnya, kita bisa membaca dan menulis kata dengan lancar.',
    terms: [
      { term: 'Huruf vokal', def: 'Huruf yang bunyinya jelas: A, I, U, E, O.' },
      { term: 'Kata', def: 'Gabungan huruf yang punya arti.' },
      { term: 'Suku kata', def: 'Bagian bunyi dalam satu kata.' },
    ],
    summaryPoints: [
      'Huruf vokal ada lima: A, I, U, E, O.',
      'Setiap kata pasti mengandung huruf vokal.',
      'Bunyi vokal membantu kita membaca kata dengan tepat.',
    ],
    videoUrl: 'https://www.youtube.com/embed/videoseries?list=PLmock-huruf',
    videoNote: 'Video pembelajaran resmi sedang disiapkan tim konten LearnyBee.',
    explanation: [
      'A bunyinya seperti pada "apel". I seperti pada "ibu". U seperti pada "ular". E seperti pada "enak". O seperti pada "orang".',
      'Coba baca: a-pel, i-bu, u-lar. Asyik, kan?',
      'Sekarang cari benda di sekitarmu dan sebutkan huruf vokal di dalamnya!',
    ],
    exercises: [
      { q: 'Tulis tiga kata yang mengandung huruf A.', a: 'Contoh: apel, ayam, air.', hint: 'Lihat buah di meja dapur.' },
      { q: 'Huruf vokal apa saja yang ada pada kata "meja"?', a: 'e dan a.', hint: 'Baca pelan-pelan: me-ja.' },
      { q: 'Buat satu kalimat pendek memakai kata "ibu".', a: 'Contoh: Ibu memasak nasi.', hint: 'Siapa melakukan apa?' },
    ],
    quiz: [
      { q: 'Berapa jumlah huruf vokal?', options: ['Tiga', 'Empat', 'Lima', 'Enam'], answer: 2, explain: 'Ada lima: A, I, U, E, O.' },
      { q: 'Huruf vokal pada kata "buku" adalah…', options: ['a dan i', 'u dan u', 'e dan o', 'a dan u'], answer: 1, explain: 'Bu-ku mengandung huruf u dua kali.' },
      { q: 'Kata berikut yang mengandung huruf E adalah…', options: ['apel', 'meja', 'ibu', 'ular'], answer: 1, explain: 'Meja mengandung huruf e dan a.' },
    ],
    beeQa: [
      { q: 'Kenapa vokal penting?', a: 'Tanpa huruf vokal, kata jadi sulit dibaca. Vokal membuat kata terdengar jelas, seperti "apel" bukan "apl".' },
      { q: 'Huruf Y termasuk vokal?', a: 'Pada kata Indonesia, Y biasanya konsonan. Tapi pada beberapa bahasa, Y bisa berbunyi vokal. Untuk sekarang, ingat A, I, U, E, O ya!' },
    ],
  },
  {
    id: 'sd-mtk-penjumlahan',
    title: 'Penjumlahan dan Pengurangan',
    subject: 'Matematika',
    level: 'SD',
    summary:
      'Penjumlahan adalah menggabungkan dua atau lebih bilangan, sedangkan pengurangan adalah mengambil sebagian dari bilangan. Keduanya adalah dasar dari semua perhitungan matematika.',
    terms: [
      { term: 'Penjumlahan', def: 'Menambah atau menggabungkan, ditulis dengan tanda +.' },
      { term: 'Pengurangan', def: 'Mengambil atau mengurangi, ditulis dengan tanda −.' },
      { term: 'Hasil', def: 'Jawaban dari operasi hitung.' },
    ],
    summaryPoints: [
      'Penjumlahan membuat bilangan bertambah besar.',
      'Pengurangan membuat bilangan menjadi lebih kecil.',
      'Urutan memhitung: kerjakan dari kiri ke kanan, satu per satu.',
    ],
    videoUrl: 'https://www.youtube.com/embed/videoseries?list=PLmock-matematika',
    videoNote: 'Video pembelajaran resmi sedang disiapkan tim konten LearnyBee.',
    explanation: [
      'Contoh: 7 + 5. Bayangkan kamu punya 7 apel, lalu dapat 5 lagi. Totalnya 12 apel.',
      'Contoh: 12 − 5. Dari 12 apel, kamu berikan 5. Tersisa 7 apel.',
      'Sekarang coba hitung 15 + 8 − 3. Hitung berurutan: 15 + 8 = 23, lalu 23 − 3 = 20. Hebat!',
    ],
    exercises: [
      { q: 'Hitung 8 + 7.', a: '15', hint: 'Gabungkan apelnya: 8 lalu 7.' },
      { q: 'Hitung 20 − 6.', a: '14', hint: 'Kurangi enam dari dua puluh.' },
      { q: 'Andi punya 10 permen, diberi 5, lalu dimakan 3. Berapa sisa permen?', a: '12 permen (10 + 5 − 3)', hint: 'Jumlahkan dulu, baru kurangi.' },
    ],
    quiz: [
      { q: '9 + 6 = …', options: ['13', '14', '15', '16'], answer: 2, explain: '9 + 6 = 15.' },
      { q: '18 − 9 = …', options: ['8', '9', '10', '11'], answer: 1, explain: '18 − 9 = 9.' },
      { q: '12 + 8 − 5 = …', options: ['13', '14', '15', '16'], answer: 2, explain: '12 + 8 = 20, 20 − 5 = 15.' },
    ],
    beeQa: [
      { q: 'Apakah pengurangan bisa menghasilkan angka negatif?', a: 'Bisa, tapi untuk sekarang kita pakai soal yang hasilnya tidak minus dulu. Nanti di SMP kamu akan belajar bilangan negatif!' },
      { q: 'Ada cara cepat menghitung?', a: 'Ya! Contoh 9 + 6: anggap 10 + 6 = 16, lalu kurangi 1 jadi 15. Namanya strategi "menambah sampai sepuluh".' },
    ],
  },
  {
    id: 'smp-ipa-tata-surya',
    title: 'Tata Surya dan Bumi Kita',
    subject: 'IPA',
    level: 'SMP',
    summary:
      'Tata surya terdiri dari Matahari dan benda-benda langit yang mengorbitinya, termasuk delapan planet. Bumi adalah planet ketiga yang menjadi rumah bagi kehidupan.',
    terms: [
      { term: 'Orbit', def: 'Lintasan mengelilingi benda lain akibat gravitasi.' },
      { term: 'Rotasi', def: 'Perputaran benda pada porosnya (Bumi: 24 jam → siang-malam).' },
      { term: 'Revolusi', def: 'Perputaran mengelilingi Matahari (Bumi: 365 hari → pergantian tahun).' },
      { term: 'Gerhana', def: 'Peristiwa tertutupnya cahaya Matahari/Bulan karena posisi sejajar.' },
    ],
    summaryPoints: [
      'Tata surya: Matahari + 8 planet, asteroid, komet, dan meteorit.',
      'Urutan planet: Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, Neptunus.',
      'Rotasi Bumi menyebabkan siang dan malam; revolusi menyebabkan pergantian musim.',
      'Gerhana terjadi saat Matahari, Bulan, dan Bumi sejajar.',
    ],
    videoUrl: 'https://www.youtube.com/embed/videoseries?list=PLmock-tatasurya',
    videoNote: 'Video pembelajaran resmi sedang disiapkan tim konten LearnyBee.',
    explanation: [
      'Matahari adalah bintang pusat tata surya yang memancarkan cahaya dan panas.',
      'Planet bergerak mengelilingi Matahari karena gaya gravitasi.',
      'Bumi berputar pada porosnya (rotasi) selama 24 jam — dari sinilah datangnya siang dan malam.',
      'Bumi juga mengelilingi Matahari (revolusi) selama setahun, menyebabkan pergantian musim di berbagai belahan dunia.',
      'Gerhana matahari terjadi saat Bulan berada di antara Bumi dan Matahari.',
    ],
    exercises: [
      { q: 'Sebutkan tiga planet terdekat dengan Matahari.', a: 'Merkurius, Venus, Bumi.', hint: 'Bumi itu nomor tiga.' },
      { q: 'Apa yang menyebabkan siang dan malam?', a: 'Rotasi Bumi pada porosnya.', hint: 'Bumi berputar seperti gasing.' },
      { q: 'Berapa lama Bumi melakukan satu revolusi?', a: '±365 hari (satu tahun).', hint: 'Satu tahun kalender.' },
    ],
    quiz: [
      { q: 'Planet terbesar di tata surya adalah…', options: ['Bumi', 'Mars', 'Jupiter', 'Saturnus'], answer: 2, explain: 'Jupiter adalah planet terbesar.' },
      { q: 'Perputaran Bumi pada porosnya disebut…', options: ['Revolusi', 'Rotasi', 'Orbitasi', 'Eklips'], answer: 1, explain: 'Rotasi = berputar pada poros; revolusi = mengelilingi Matahari.' },
      { q: 'Gerhana matahari terjadi saat…', options: ['Bulan di antara Bumi dan Matahari', 'Bumi di antara Bulan dan Matahari', 'Matahari di antara Bumi dan Bulan', 'Bulan berada di belakang Matahari'], answer: 0, explain: 'Bayangan Bulan jatuh ke Bumi.' },
    ],
    beeQa: [
      { q: 'Kenapa Pluto tidak dihitung planet?', a: 'Sejak 2006, Pluto diklasifikasikan sebagai planet kerdil karena orbitnya belum "bersih" dari benda-benda lain. Ilmu pengetahuan memang bisa berkembang!' },
      { q: 'Apakah Matahari bisa habis?', a: 'Suatu saat ya, tapi masih miliaran tahun lagi. Matahari adalah bintang yang membakar hidrogen untuk menghasilkan energi.' },
    ],
  },
  {
    id: 'sma-fisika-hukum-newton',
    title: 'Hukum Newton tentang Gerak',
    subject: 'Fisika',
    level: 'SMA',
    summary:
      'Tiga hukum Newton menjelaskan hubungan antara gaya dan gerak benda: kelembaman (hukum I), F = m·a (hukum II), dan aksi-reaksi (hukum III).',
    terms: [
      { term: 'Gaya (F)', def: 'Dorongan atau tarikan yang mengubah gerak benda, satuannya Newton (N).' },
      { term: 'Massa (m)', def: 'Jumlah materi benda, satuannya kilogram (kg).' },
      { term: 'Percepatan (a)', def: 'Perubahan kecepatan per satuan waktu, m/s².' },
      { term: 'Kelembaman', def: 'Kecenderungan benda mempertahankan keadaannya.' },
    ],
    summaryPoints: [
      'Hukum I: benda diam tetap diam, benda bergerak tetap bergerak lurus beraturan kecuali ada gaya luar.',
      'Hukum II: F = m · a — gaya sebanding dengan percepatan dan massa.',
      'Hukum III: setiap aksi memiliki gaya reaksi yang sama besar dan berlawanan arah.',
      'Hukum ini adalah dasar mekanika klasik dan sangat sering muncul di UTBK.',
    ],
    videoUrl: 'https://www.youtube.com/embed/videoseries?list=PLmock-newton',
    videoNote: 'Video pembelajaran resmi sedang disiapkan tim konten LearnyBee.',
    explanation: [
      'Bayangkan papan catur: saat papan ditarik cepat, koin tetap di tempat karena kelembaman (hukum I).',
      'Dorong keranjang belanja: makin besar gayamu, makin cepat keranjang melaju (F = m·a, hukum II).',
      'Saat kamu menolak dinding, dinding menolakmu kembali dengan gaya yang sama besar (hukum III).',
      'Contoh hitung: m = 10 kg, a = 2 m/s² → F = 10 × 2 = 20 N.',
    ],
    exercises: [
      { q: 'Hitung gaya yang diperlukan untuk memberi percepatan 3 m/s² pada benda bermassa 4 kg.', a: 'F = 12 N (4 × 3)', hint: 'Gunakan F = m·a.' },
      { q: 'Berikan contoh hukum III dalam kehidupan sehari-hari.', a: 'Mendayung perahu: dayung menolak air, air mendorong perahu maju.', hint: 'Aksi dan reaksi selalu berpasangan.' },
      { q: 'Mengapa penumpang terdorong ke depan saat bus direm mendadak?', a: 'Karena kelembaman (hukum I): tubuh mempertahankan gerakannya.', hint: 'Benda ingin tetap bergerak.' },
    ],
    quiz: [
      { q: 'Sebuah benda bermassa 5 kg mendapat percepatan 4 m/s². Besar gayanya…', options: ['9 N', '10 N', '20 N', '25 N'], answer: 2, explain: 'F = m·a = 5 × 4 = 20 N.' },
      { q: 'Hukum I Newton dikenal juga sebagai…', options: ['Hukum aksi-reaksi', 'Hukum kelembaman', 'Hukum gravitasi', 'Hukum kekekalan energi'], answer: 1, explain: 'Hukum I menjelaskan sifat kelembaman (inertia).' },
      { q: 'Roket dapat melaju karena…', options: ['Aksi-reaksi gas yang dihasilkan mesin', 'Tidak ada gaya gravitasi di ruang angkasa', 'Massa roket menjadi nol', 'Udara mendorong roket'], answer: 0, explain: 'Gas didorong ke bawah (aksi), roket terdorong ke atas (reaksi).' },
    ],
    beeQa: [
      { q: 'Apakah hukum Newton selalu benar?', a: 'Hukum Newton sangat akurat untuk kecepatan dan skala sehari-hari. Pada kecepatan mendekati cahaya atau skala sangat kecil, fisika modern (relativitas dan kuantum) memberi penjelasan yang lebih tepat.' },
      { q: 'Mengapa F = m·a bukan F = m + a?', a: 'Karena percepatan yang dihasilkan sebanding dengan gaya dan berbanding terbalik dengan massa — hubungan perkalian, bukan penjumlahan. Satuannya juga konsisten: N = kg·m/s².' },
    ],
  },
  {
    id: 'utbk-penalaran-umum-strategi',
    title: 'Strategi Penalaran Umum UTBK',
    subject: 'Penalaran Umum',
    level: 'Persiapan UTBK',
    summary:
      'Subtes Penalaran Umum menguji kemampuan menarik kesimpulan dari informasi, menilai argumen, dan membaca data. Strateginya: kenali struktur argumen, cek kesimpulan, dan kelola waktu.',
    terms: [
      { term: 'Premis', def: 'Pernyataan dasar yang menjadi alasan sebuah argumen.' },
      { term: 'Kesimpulan', def: 'Pernyataan yang ditarik dari premis-premis.' },
      { term: 'Asumsi', def: 'Anggapan tersembunyi yang dibutuhkan agar argumen valid.' },
      { term: 'Silogisme', def: 'Penarikan kesimpulan dari dua premis.' },
    ],
    summaryPoints: [
      'Identifikasi dulu bagian mana argumen dan bagian mana kesimpulannya.',
      'Cek apakah kesimpulan benar-benar ditopang premis, bukan sekadar terdengar masuk akal.',
      'Soal data: baca pertanyaan dulu sebelum membaca data, agar lebih hemat waktu.',
      'Kerjakan soal yang yakin dulu; tandai yang sulit dan kembali lagi.',
    ],
    videoUrl: 'https://www.youtube.com/embed/videoseries?list=PLmock-utbk',
    videoNote: 'Video pembelajaran resmi sedang disiapkan tim konten LearnyBee.',
    explanation: [
      'Contoh: "Semua siswa rajin lulus ujian. Rani rajin." Apakah kesimpulannya "Rani lulus ujian"? Ya — ini silogisme valid.',
      'Contoh jebakan: "Banyak pemenang olimpiade tidur cukup. Jadi tidur cukup bikin juara." Salah! Korelasi bukan sebab-akibat.',
      'Untuk soal data, misalnya grafik penjualan naik 20% — tanya dulu: 20% dari apa? Basis perbandingannya penting.',
      'Latihan terbaik: bahas setiap soal yang salah sampai tahu mengapa pilihan lain keliru.',
    ],
    exercises: [
      { q: '"Semua mahasiswa membaca. Budi mahasiswa." Apa kesimpulannya?', a: 'Budi membaca.', hint: 'Gunakan pola silogisme.' },
      { q: 'Sebuah kota menambah lampu jalan dan angka kecelakaan turun. Apakah lampu jalan pasti penyebabnya?', a: 'Belum tentu; bisa ada faktor lain (misal patroli polisi bertambah).', hint: 'Korelasi ≠ kausalitas.' },
      { q: 'Jika grafik menunjukkan kenaikan 10% dari 200 menjadi berapa?', a: '220.', hint: '200 + 10% × 200.' },
    ],
    quiz: [
      { q: 'Argumentasi yang baik harus memiliki…', options: ['Banyak istilah sulit', 'Premis yang mendukung kesimpulan', 'Kesimpulan yang tidak berhubungan', 'Opini penulis saja'], answer: 1, explain: 'Kesimpulan harus ditopang premis yang relevan.' },
      { q: '"Harga naik, pembeli turun." Ini contoh…', options: ['Korelasi negatif', 'Korelasi positif', 'Sebab tunggal', 'Silogisme'], answer: 0, explain: 'Dua variabel bergerak berlawanan arah.' },
      { q: 'Waktu terbaik untuk membaca data pada soal penalaran adalah…', options: ['Sebelum membaca pertanyaan', 'Setelah membaca pertanyaan', 'Tidak perlu membaca data', 'Setelah menjawab semua soal'], answer: 1, explain: 'Pertanyaan menuntun apa yang dicari dalam data.' },
    ],
    beeQa: [
      { q: 'Berapa lama ideal per soal UTBK?', a: 'Rata-rata sekitar 1–1,5 menit per soal. Latihan dengan timer supaya terbiasa, dan lewati dulu soal yang buntu.' },
      { q: 'Bagaimana cara menemukan asumsi tersembunyi?', a: 'Tanyakan: "Apa yang harus benar agar kesimpulan ini masuk akal?" Jawabannya itulah asumsinya.' },
    ],
  },
  {
    id: 'sma-ekonomi-permintaan-penawaran',
    title: 'Permintaan, Penawaran, dan Harga Keseimbangan',
    subject: 'Ekonomi',
    level: 'SMA',
    summary:
      'Permintaan adalah jumlah barang yang ingin dibeli konsumen pada berbagai harga; penawaran adalah jumlah yang ingin dijual produsen. Titik pertemuan keduanya menjadi harga keseimbangan.',
    terms: [
      { term: 'Permintaan', def: 'Jumlah barang yang bersedia dibeli konsumen pada tingkat harga tertentu.' },
      { term: 'Penawaran', def: 'Jumlah barang yang bersedia ditawarkan produsen pada harga tertentu.' },
      { term: 'Harga keseimbangan', def: 'Harga saat jumlah permintaan = jumlah penawaran.' },
      { term: 'Elastisitas', def: 'Tingkat kepekaan permintaan/penawaran terhadap perubahan harga.' },
    ],
    summaryPoints: [
      'Hukum permintaan: harga naik → jumlah permintaan turun (dan sebaliknya).',
      'Hukum penawaran: harga naik → jumlah penawaran naik (dan sebaliknya).',
      'Harga keseimbangan terjadi di titik potong kurva permintaan dan penawaran.',
      'Pergeseran kurva terjadi karena faktor selain harga (selera, pendapatan, biaya produksi).',
    ],
    videoUrl: 'https://www.youtube.com/embed/videoseries?list=PLmock-ekonomi',
    videoNote: 'Video pembelajaran resmi sedang disiapkan tim konten LearnyBee.',
    explanation: [
      'Bayangkan pasar mangga. Saat harga mahal, pembeli sedikit; saat murah, pembeli ramai → itu kurva permintaan.',
      'Sebaliknya, pedagang justru semangat menjual saat harga tinggi → kurva penawaran.',
      'Saat keduanya bertemu, terjadi harga keseimbangan: jumlah mangga yang dijual = yang dibeli.',
      'Jika pendapatan masyarakat naik, kurva permintaan bergeser ke kanan — harga cenderung naik.',
    ],
    exercises: [
      { q: 'Apa yang terjadi pada permintaan jika harga naik?', a: 'Jumlah permintaan turun.', hint: 'Hukum permintaan.' },
      { q: 'Definisikan harga keseimbangan.', a: 'Harga saat jumlah permintaan sama dengan jumlah penawaran.', hint: 'Titik potong dua kurva.' },
      { q: 'Sebutkan dua faktor yang menggeser kurva permintaan.', a: 'Contoh: perubahan pendapatan dan perubahan selera.', hint: 'Faktor selain harga.' },
    ],
    quiz: [
      { q: 'Jika harga sebuah barang naik, maka biasanya…', options: ['Permintaan naik', 'Permintaan turun', 'Penawaran turun', 'Tidak berubah'], answer: 1, explain: 'Hukum permintaan: harga naik, permintaan turun.' },
      { q: 'Harga keseimbangan terjadi ketika…', options: ['Permintaan > penawaran', 'Penawaran > permintaan', 'Permintaan = penawaran', 'Harga ditetapkan pemerintah'], answer: 2, explain: 'Titik potong kurva permintaan dan penawaran.' },
      { q: 'Kenaikan biaya produksi akan mengakibatkan…', options: ['Kurva penawaran bergeser ke kiri', 'Kurva permintaan bergeser ke kanan', 'Harga keseimbangan turun', 'Penawaran naik'], answer: 0, explain: 'Produsen menawarkan lebih sedikit pada harga yang sama.' },
    ],
    beeQa: [
      { q: 'Apa beda pergeseran kurva dan gerak sepanjang kurva?', a: 'Gerak sepanjang kurva karena perubahan harga barang itu sendiri. Pergeseran kurva karena faktor lain seperti pendapatan, selera, atau biaya produksi.' },
      { q: 'Apakah harga selalu turun kalau permintaan turun?', a: 'Umumnya ya, dalam jangka pendek. Tapi bisa dipengaruhi kebijakan pemerintah (harga dasar), persaingan, dan ekspektasi pasar.' },
    ],
  },
];

export function findLesson(id: string): Lesson | undefined {
  return LESSONS.find((l) => l.id === id);
}

export function lessonsForSubject(subjectKey: string): Lesson[] {
  const key = subjectKey.toLowerCase();
  return LESSONS.filter((l) =>
    key.includes(l.subject.toLowerCase()) && (key.includes(l.level.toLowerCase()) || l.level === 'Mahasiswa')
  );
}
