import type { QuizQuestion } from '@/types';

// Business Academy LearnyBee — 11 bab (RPS).
// Setiap bab: ringkasan, studi kasus LearnyBee, materi Pelajar/Mahasiswa,
// penerapan UMKM, latihan, kuis, dan simulasi.

export type AcademyChapter = {
  no: number;
  title: string;
  ringkasan: string;
  poin: string[];
  studiKasus: { title: string; text: string };
  pelajar: string[];
  terapkan: string[];
  latihan: { q: string; a: string }[];
  kuis: QuizQuestion[];
  simulasi: { title: string; scenario: string; steps: string[] };
};

export const ACADEMY: AcademyChapter[] = [
  {
    no: 1,
    title: 'Hakikat & Ruang Lingkup Bisnis',
    ringkasan:
      'Bisnis adalah kegiatan memenuhi kebutuhan dan keinginan melalui penciptaan, penawaran, dan pertukaran nilai. Bab ini membahas fungsi bisnis, pelaku, dan lingkungan internal-eksternal.',
    poin: [
      'Bisnis memenuhi kebutuhan lewat produksi, distribusi, dan konsumsi.',
      'Pelaku bisnis: individu, badan usaha, konsumen, dan pemerintah.',
      'Lingkungan internal (SDM, modal, operasi) dan eksternal (sosial, teknologi, regulasi).',
      'Risiko dan peluang selalu hadir dalam setiap keputusan bisnis.',
    ],
    studiKasus: {
      title: 'Studi Kasus LearnyBee: Menemukan Kebutuhan Belajar',
      text: 'LearnyBee lahir dari kebutuhan nyata: pelajar kesulitan menemukan materi terstruktur dan UMKM butuh panduan praktis. Dengan mengidentifikasi kebutuhan (bukan sekadar ide), tim menyusun produk: materi interaktif untuk pelajar dan pembukuan + ide bisnis untuk UMKM. Pelajarannya: bisnis yang baik dimulai dari masalah yang benar.',
    },
    pelajar: [
      'Pahami perbedaan kebutuhan (need) dan keinginan (want) dengan contoh sehari-hari.',
      'Petakan lingkungan bisnis memakai sederhana: apa yang bisa dikontrol dan apa yang tidak.',
      'Untuk mahasiswa: kaitkan teori fungsi bisnis (keuangan, pemasaran, operasi, SDM) pada studi kasus nyata.',
    ],
    terapkan: [
      'Tulis satu kalimat: "Usahaku memenuhi kebutuhan ___ untuk ___." Kalimat ini menjadi kompas bisnismu.',
      'Identifikasi 3 faktor lingkungan yang paling memengaruhi usahamu (misal harga bahan, musim, regulasi).',
      'Buat daftar risiko sederhana dan cara meminimalkannya.',
    ],
    latihan: [
      { q: 'Apa perbedaan kebutuhan dan keinginan? Berikan contoh pada usaha kuliner.', a: 'Kebutuhan adalah keharusan (lapar → makan), keinginan adalah preferensi (ingin dimsum spesial). Usaha kuliner memenuhi keduanya: porsi ekonomis untuk kebutuhan, varian premium untuk keinginan.' },
      { q: 'Sebutkan tiga lingkungan eksternal yang memengaruhi UMKM.', a: 'Contoh: kondisi ekonomi (daya beli), regulasi (izin, pajak), dan tren teknologi (marketplace).' },
    ],
    kuis: [
      { q: 'Tujuan utama kegiatan bisnis adalah…', options: ['Memenuhi kebutuhan dan mencari laba', 'Mengumpulkan uang sebanyak mungkin', 'Membuat produk termurah', 'Menghindari semua risiko'], answer: 0, explain: 'Bisnis memenuhi kebutuhan sekaligus mencari keuntungan secara wajar.' },
      { q: 'Yang termasuk lingkungan internal bisnis adalah…', options: ['Kebijakan pemerintah', 'SDM dan modal perusahaan', 'Tren media sosial', 'Kurs valuta asing'], answer: 1, explain: 'SDM dan modal berada dalam kendali perusahaan.' },
      { q: 'Risiko dalam bisnis dapat diminimalkan dengan…', options: ['Menghindari semua keputusan', 'Analisis dan perencanaan', 'Meniru pesaing sepenuhnya', 'Menunggu keberuntungan'], answer: 1, explain: 'Analisis risiko dan perencanaan mengurangi ketidakpastian.' },
    ],
    simulasi: {
      title: 'Simulasi: Bisnis Baru dari Masalah Nyata',
      scenario: 'Kamu melihat banyak siswa di sekolahmu kesulitan mencari jajanan sehat.',
      steps: [
        'Tulis masalah dan siapa yang mengalaminya.',
        'Tentukan produk sederhana yang menjawab masalah itu.',
        'Sebutkan 2 faktor lingkungan pendukung dan 2 penghambat.',
        'Tulis satu langkah kecil untuk menguji ide minggu ini.',
      ],
    },
  },
  {
    no: 2,
    title: 'Lingkungan Bisnis & Sistem Ekonomi',
    ringkasan:
      'Bisnis beroperasi dalam sistem ekonomi (kapitalis, sosialis, campuran) dan terpengaruh kebijakan pemerintah, kondisi pasar, serta globalisasi.',
    poin: [
      'Sistem ekonomi menentukan siapa pemilik alat produksi dan bagaimana harga terbentuk.',
      'Indonesia memakai sistem ekonomi campuran dengan prinsip Pancasila.',
      'Kebijakan fiskal dan moneter memengaruhi daya beli dan biaya usaha.',
      'Globalisasi membuka pasar baru sekaligus menambah persaingan.',
    ],
    studiKasus: {
      title: 'Studi Kasus LearnyBee: Menjangkau Pengguna Lewat Teknologi',
      text: 'LearnyBee memakai teknologi web dan AI untuk menjangkau pelajar di banyak kota dengan biaya marginal rendah — dampak globalisasi digital. Namun akses internet yang belum merata menjadi tantangan. LearnyBee menyikapinya dengan desain ringan dan konten yang bisa diakses bertahap.',
    },
    pelajar: [
      'Bandingkan tiga sistem ekonomi memakai tabel sederhana.',
      'Pahami dampak inflasi dan suku bunga pada harga barang sehari-hari.',
      'Mahasiswa: analisis satu kebijakan pemerintah terkini dan dampaknya pada UMKM.',
    ],
    terapkan: [
      'Pantau harga bahan baku utamamu; catat perubahan bulanan di Pembukuan.',
      'Sesuaikan strategi harga saat daya beli pelanggan menurun (paket hemat).',
      'Manfaatkan pasar digital untuk memperluas jangkauan tanpa biaya sewa besar.',
    ],
    latihan: [
      { q: 'Apa perbedaan sistem ekonomi kapitalis dan campuran?', a: 'Kapitalis: pemilik swasta mendominasi dan pasar bebas menentukan harga. Campuran: swasta dan pemerintah berbagi peran, pemerintah mengatur untuk kepentingan umum.' },
      { q: 'Bagaimana inflasi memengaruhi UMKM?', a: 'Biaya bahan baku naik dan daya beli turun; UMKM perlu efisiensi dan penyesuaian harga bertahap.' },
    ],
    kuis: [
      { q: 'Sistem ekonomi Indonesia adalah…', options: ['Kapitalis murni', 'Sosialis murni', 'Campuran berdasarkan Pancasila', 'Tradisional'], answer: 2, explain: 'Ekonomi Indonesia campuran dengan prinsip Pancasila.' },
      { q: 'Kebijakan moneter dijalankan oleh…', options: ['Bank Indonesia', 'Kementerian Perdagangan', 'Bursa saham', 'Pelaku usaha'], answer: 0, explain: 'Bank Indonesia mengatur kebijakan moneter.' },
      { q: 'Globalisasi bagi UMKM berarti…', options: ['Hanya persaingan', 'Hanya peluang', 'Peluang pasar lebih luas sekaligus persaingan meningkat', 'Tidak berdampak'], answer: 2, explain: 'Globalisasi memberi dua sisi: pasar dan persaingan.' },
    ],
    simulasi: {
      title: 'Simulasi: Menghadapi Kenaikan Harga Bahan',
      scenario: 'Harga bahan baku usahamu naik 15% dalam sebulan.',
      steps: [
        'Hitung dampaknya pada HPP memakai Kalkulator HPP LearnyBee.',
        'Tentukan 3 opsi: naikkan harga, kurangi porsi, atau cari pemasok baru.',
        'Pilih opsi dengan risiko terkecil untuk pelanggan setiamu.',
        'Catat perubahan margin di Pembukuan.',
      ],
    },
  },
  {
    no: 3,
    title: 'Bentuk Kepemilikan Bisnis',
    ringkasan:
      'Usaha perseorangan, koperasi, CV, firma, perseroan terbatas — setiap bentuk punya tanggung jawab, modal, dan konsekuensi pajak yang berbeda.',
    poin: [
      'Perseorangan: mudah didirikan, tanggung jawab tidak terbatas.',
      'Badan usaha (CV, PT): modal lebih besar, tanggung jawab terbatas.',
      'Koperasi: berdasarkan kebersamaan dan gotong royong.',
      'Legalitas memengaruju kepercayaan pelanggan dan akses pembiayaan.',
    ],
    studiKasus: {
      title: 'Studi Kasus LearnyBee: Tim dengan Peran Jelas',
      text: 'LearnyBee dikelola tim dengan pembagian peran (CEO, Finance, Marketing, HRD, Operations) meniru struktur organisasi perusahaan. Struktur yang jelas membuat keputusan cepat dan pertanggungjawaban rapi — prinsip yang berlaku untuk UMKM sekalipun masih perseorangan.',
    },
    pelajar: [
      'Buat tabel perbandingan bentuk usaha: pendirian, tanggung jawab, modal, pajak.',
      'Pahami mengapa legalitas penting meski usaha masih kecil.',
      'Mahasiswa: pelajari dasar-dasar perizinan OSS untuk UMKM.',
    ],
    terapkan: [
      'Mulai dengan usaha perseorangan, lalu naik kelas saat skala bertambah.',
      'Pisahkan keuangan pribadi dan usaha sejak awal (catat di Pembukuan!).',
      'Daftarkan NIB lewat OSS agar usahamu legal dan dipercaya.',
    ],
    latihan: [
      { q: 'Apa keuntungan dan kerugian usaha perseorangan?', a: 'Keuntungan: mudah, bebas keputusan. Kerugian: tanggung jawab tidak terbatas, modal terbatas.' },
      { q: 'Kapan UMKM sebaiknya menjadi PT?', a: 'Saat butuh investor, kontrak besar, atau membatasi risiko pribadi.' },
    ],
    kuis: [
      { q: 'Ciri utama CV adalah…', options: ['Tanggung jawab terbatas', 'Ada sekutu aktif dan sekutu pasif', 'Dimiliki negara', 'Berbasis gotong royong'], answer: 1, explain: 'CV punya sekutu aktif (komplementer) dan pasif (komanditer).' },
      { q: 'Koperasi didasarkan pada prinsip…', options: ['Persaingan bebas', 'Kebersamaan dan gotong royong', 'Profit maksimal', 'Kepemilikan asing'], answer: 1, explain: 'Koperasi berlandaskan kekeluargaan.' },
      { q: 'Legalitas usaha bermanfaat untuk…', options: ['Mempercantik toko', 'Kepercayaan pelanggan dan akses pembiayaan', 'Menghindari semua pajak', 'Memperlambat operasi'], answer: 1, explain: 'Legalitas membangun kepercayaan dan membuka akses permodalan.' },
    ],
    simulasi: {
      title: 'Simulasi: Memilih Bentuk Usaha',
      scenario: 'Usaha kateringmu berkembang dan dua teman ingin menanamkan modal.',
      steps: [
        'Bandingkan opsi: tetap perseorangan, koperasi, CV, atau PT.',
        'Tentukan siapa yang mengambil keputusan operasional.',
        'Pertimbangkan tanggung jawab bila usaha merugi.',
        'Tulis rekomendasimu beserta alasannya.',
      ],
    },
  },
  {
    no: 4,
    title: 'Kewirausahaan & UMKM',
    ringkasan:
      'Kewirausahaan adalah sikap berani, kreatif, dan inovatif dalam menciptakan nilai. UMKM adalah tulang punggung ekonomi yang perlu diperkuat dari sisi kapasitas dan pembiayaan.',
    poin: [
      'Karakter wirausaha: inisiatif, tahan banting, kreatif, dan mau belajar.',
      'UMKM menyumbang mayoritas penyerapan tenaga kerja.',
      'Tantangan UMKM: permodalan, literasi digital, dan pemasaran.',
      'Inovasi tidak harus revolusioner — perbaikan kecil yang konsisten cukup berdampak.',
    ],
    studiKasus: {
      title: 'Studi Kasus LearnyBee: Inovasi Bertahap',
      text: 'Fitur LearnyBee tidak dibangun sekaligus: mulai dari materi belajar, lalu quiz, pembukuan UMKM, dan AI tutor. Setiap fitur dirilis berdasarkan kebutuhan pengguna. Prinsip "inovasi bertahap" ini cocok untuk UMKM yang sumber dayanya terbatas.',
    },
    pelajar: [
      'Kenali 6 karakter wirausaha dan evaluasi diri sendiri.',
      'Latih kreativitas dengan metode "10 ide dalam 10 menit".',
      'Mahasiswa: pelajari business model canvas versi satu halaman.',
    ],
    terapkan: [
      'Tetapkan satu inovasi kecil setiap bulan (kemasan, rute antar, varian).',
      'Belajar dari pelanggan: tanyakan satu hal yang bisa diperbaiki.',
      'Manfaatkan program pemerintah (pelatihan, pembiayaan KUR) untuk UMKM.',
    ],
    latihan: [
      { q: 'Sebutkan 3 karakter wirausaha dan contoh penerapannya.', a: 'Contoh: inisiatif (mulai tanpa menunggu sempurna), tahan banting (bangkit saat rugi), kreatif (varian produk baru).' },
      { q: 'Apa inovasi kecil yang bisa dilakukan UMKM kuliner minggu ini?', a: 'Contoh: menambah label komposisi pada kemasan untuk menambah kepercayaan.' },
    ],
    kuis: [
      { q: 'UMKM disebut tulang punggung ekonomi karena…', options: ['Jumlahnya sedikit tapi besar', 'Menyerap mayoritas tenaga kerja', 'Semua beromzet miliaran', 'Tidak membayar pajak'], answer: 1, explain: 'UMKM menyerap paling banyak tenaga kerja.' },
      { q: 'Inovasi yang baik untuk UMKM adalah…', options: ['Selalu revolusioner', 'Perbaikan kecil yang konsisten', 'Meniru produk terkenal', 'Mengubah usaha setiap bulan'], answer: 1, explain: 'Inovasi bertahap dan konsisten lebih berkelanjutan.' },
      { q: 'Sikap tahan banting artinya…', options: ['Menyerah cepat', 'Tetap berusaha saat menghadapi kegagalan', 'Menghindari risiko', 'Bekerja tanpa rencana'], answer: 1, explain: 'Resilience adalah bangkit dari kegagalan.' },
    ],
    simulasi: {
      title: 'Simulasi: 10 Ide dalam 10 Menit',
      scenario: 'Penjualan usahamu stagnan 2 bulan.',
      steps: [
        'Tulis 10 ide perbaikan (boleh seaneh apa pun) dalam 10 menit.',
        'Pilih 3 ide paling realistis.',
        'Uji satu ide minggu ini dengan biaya minimal.',
        'Evaluasi hasilnya dalam 2 minggu.',
      ],
    },
  },
  {
    no: 5,
    title: 'Ekonomi Mikro & Keputusan Bisnis',
    ringkasan:
      'Ekonomi mikro membantu pengambilan keputusan: permintaan, penawaran, elastisitas, biaya, dan keuntungan.',
    poin: [
      'Harga keseimbangan terbentuk dari permintaan dan penawaran.',
      'Elastisitas menentukan reaksi pembeli terhadap perubahan harga.',
      'Biaya tetap vs biaya variabel menentukan titik impas.',
      'Keputusan optimal mempertimbangkan biaya peluang (opportunity cost).',
    ],
    studiKasus: {
      title: 'Studi Kasus LearnyBee: Menentukan Harga Fitur Premium',
      text: 'Saat menyusun model bisnis, LearnyBee menganalisis elastisitas harga untuk pelajar (sensitif harga) vs UMKM (lebih menghargai efisiensi). Hasilnya: paket gratis terbatas untuk pelajar dan paket berbayar untuk UMKM yang nilainya jelas. Analisis mikro menuntun keputusan harga.',
    },
    pelajar: [
      'Gambar kurva permintaan-penawaran dari data sederhana.',
      'Hitung titik impas usaha sederhana.',
      'Mahasiswa: analisis biaya peluang memilih kuliah sambil berbisnis.',
    ],
    terapkan: [
      'Hitung biaya tetap dan variabel usahamu di Kalkulator HPP.',
      'Uji kenaikan harga kecil pada segmen kecil pelanggan dulu.',
      'Ketahui titik impas: berapa unit harus terjual agar tidak rugi.',
    ],
    latihan: [
      { q: 'Jelaskan titik impas dengan contoh angka.', a: 'Biaya tetap 1 juta, kontribusi per unit 10 ribu → titik impas 100 unit. Di atas 100 unit, usaha mulai untung.' },
      { q: 'Apa biaya peluang seorang mahasiswa yang berbisnis?', a: 'Waktu belajar/bersantai yang dikorbankan untuk menjalankan usaha.' },
    ],
    kuis: [
      { q: 'Jika permintaan elastis, kenaikan harga akan…', options: ['Menaikkan total penerimaan', 'Menurunkan total penerimaan', 'Tidak berpengaruh', 'Menaikkan permintaan'], answer: 1, explain: 'Pada permintaan elastis, kenaikan harga menurunkan jumlah yang dibeli drastis.' },
      { q: 'Biaya variabel contohnya…', options: ['Sewa toko', 'Bahan baku', 'Gaji tetap manajer', 'Asuransi tahunan'], answer: 1, explain: 'Bahan baku berubah mengikuti jumlah produksi.' },
      { q: 'Titik impas terjadi saat…', options: ['Laba maksimal', 'Pendapatan = total biaya', 'Biaya variabel nol', 'Harga = biaya marginal'], answer: 1, explain: 'Titik impas: pendapatan menutup seluruh biaya.' },
    ],
    simulasi: {
      title: 'Simulasi: Hitung Titik Impas',
      scenario: 'Usaha jus buahmu: biaya tetap 600 ribu/bulan, laba kotor per gelas 4 ribu.',
      steps: [
        'Hitung berapa gelas harus terjual untuk impas.',
        'Tentukan target penjualan harian.',
        'Susun strategi mencapai target (lokasi, promo).',
        'Catat penjualan riil di Pembukuan untuk membandingkan.',
      ],
    },
  },
  {
    no: 6,
    title: 'Ekonomi Makro & Bisnis',
    ringkasan:
      'Pertumbuhan ekonomi, inflasi, pengangguran, dan kebijakan pemerintah memengaruhi iklim usaha secara keseluruhan.',
    poin: [
      'PDB dan pertumbuhan ekonomi menunjukkan kesehatan pasar.',
      'Inflasi menggerus daya beli dan menaikkan biaya.',
      'Kebijakan fiskal (pajak, belanja negara) dan moneter (suku bunga) mengarahkan ekonomi.',
      'UMKM harus adaptif: strategi saat ekonomi tumbuh berbeda saat lesu.',
    ],
    studiKasus: {
      title: 'Studi Kasus LearnyBee: Rencana Berbasis Skenario',
      text: 'LearnyBee menyusun roadmap produk dengan skenario ekonomi berbeda: jika daya beli turun, paket gratis diperluas untuk menjaga basis pengguna; jika tumbuh, ekspansi paket berbayar. Perencanaan skenario membuat tim siap sebelum perubahan terjadi.',
    },
    pelajar: [
      'Bedakan inflasi, deflasi, dan stagnasi dengan contoh.',
      'Pahami hubungan pengangguran dan daya beli.',
      'Mahasiswa: bandingkan kebijakan fiskal dan moneter dalam mengatasi resesi.',
    ],
    terapkan: [
      'Siapkan strategi cadangan untuk kondisi ekonomi lesu (paket hemat, efisiensi biaya).',
      'Saat ekonomi tumbuh, investasikan keuntungan pada kapasitas produksi.',
      'Ikuti berita ekonomi sederhana untuk antisipasi perubahan harga.',
    ],
    latihan: [
      { q: 'Bagaimana inflasi tinggi memengaruhi strategi harga UMKM?', a: 'Biaya naik; UMKM perlu menaikkan harga bertahap, mengefisienkan, atau menawarkan paket nilai.' },
      { q: 'Apa perbedaan kebijakan fiskal dan moneter?', a: 'Fiskal: pajak & belanja negara (pemerintah). Moneter: uang beredar & suku bunga (bank sentral).' },
    ],
    kuis: [
      { q: 'PDB adalah…', options: ['Jumlah uang beredar', 'Nilai seluruh barang/jasa yang diproduksi suatu negara', 'Jumlah penduduk bekerja', 'Laba perusahaan nasional'], answer: 1, explain: 'PDB mengukur output ekonomi sebuah negara.' },
      { q: 'Inflasi adalah…', options: ['Penurunan harga umum', 'Kenaikan harga umum secara terus-menerus', 'Kenaikan gaji', 'Pertumbuhan PDB'], answer: 1, explain: 'Inflasi = kenaikan harga umum yang terus-menerus.' },
      { q: 'Kebijakan moneter di Indonesia dijalankan oleh…', options: ['Kemenkeu', 'Bank Indonesia', 'OJK saja', 'Bappenas'], answer: 1, explain: 'Bank Indonesia adalah bank sentral.' },
    ],
    simulasi: {
      title: 'Simulasi: Bisnis Saat Daya Beli Turun',
      scenario: 'Ekonomi melambat dan pelangganmu lebih berhemat.',
      steps: [
        'Identifikasi produk paling dan paling tidak tahan krisis.',
        'Buat satu penawaran nilai yang lebih hemat.',
        'Efisienkan satu pos biaya tanpa menurunkan kualitas.',
        'Pantau penjualan 2 minggu dan evaluasi.',
      ],
    },
  },
  {
    no: 7,
    title: 'Konsep & Fungsi Manajemen',
    ringkasan:
      'Manajemen = merencanakan, mengorganisasi, memimpin, mengendalikan (POLC) untuk mencapai tujuan secara efektif dan efisien.',
    poin: [
      'Perencanaan: tujuan, strategi, dan program kerja.',
      'Pengorganisasian: struktur, peran, dan alur kerja.',
      'Kepemimpinan: motivasi, komunikasi, dan pengambilan keputusan.',
      'Pengendalian: pengukuran kinerja dan perbaikan.',
    ],
    studiKasus: {
      title: 'Studi Kasus LearnyBee: POLC dalam Membangun Produk',
      text: 'Tim LearnyBee merencanakan tahapan rilis (planning), membagi peran 5 manajer (organizing), berkoordinasi mingguan (leading), lalu memantau progres dengan dashboard dan pengujian (controlling). Siklus POLC yang sederhana membuat proyek besar tetap terkendali.',
    },
    pelajar: [
      'Hafalkan fungsi POLC dengan contoh organisasi sekolah.',
      'Latih pengambilan keputusan: tulis keputusan, alternatif, dan alasannya.',
      'Mahasiswa: studi kasus struktur organisasi perusahaan nyata.',
    ],
    terapkan: [
      'Terapkan "hari perencanaan" 30 menit setiap minggu untuk usahamu.',
      'Tulis pembagian tugas (meski masih sendirian: Senin produksi, Selasa pemasaran).',
      'Evaluasi kinerja usaha bulanan memakai angka Pembukuan.',
    ],
    latihan: [
      { q: 'Jelaskan fungsi controlling dengan contoh UMKM.', a: 'Membandingkan penjualan aktual dengan target bulanan (dari Pembukuan) lalu mengambil tindakan perbaikan.' },
      { q: 'Apa beda efektif dan efisien?', a: 'Efektif: tepat sasaran. Efisien: tepat guna (hemat sumber daya). Usaha sebaiknya keduanya.' },
    ],
    kuis: [
      { q: 'Fungsi manajemen yang berkaitan dengan pembagian tugas adalah…', options: ['Perencanaan', 'Pengorganisasian', 'Kepemimpinan', 'Pengendalian'], answer: 1, explain: 'Pengorganisasian mengatur struktur dan peran.' },
      { q: 'Keputusan yang baik didasarkan pada…', options: ['Perasaan saja', 'Data dan analisis alternatif', 'Saran satu orang', 'Keberuntungan'], answer: 1, explain: 'Data dan alternatif menghasilkan keputusan berkualitas.' },
      { q: 'Pengendalian kinerja UMKM paling mudah memakai…', options: ['Ramalan', 'Catatan pembukuan', 'Media sosial', 'Kabar tetangga'], answer: 1, explain: 'Pembukuan menyediakan data kinerja riil.' },
    ],
    simulasi: {
      title: 'Simulasi: Siklus POLC Sebulan',
      scenario: 'Kamu ingin menaikkan penjualan 20% bulan depan.',
      steps: [
        'Planning: tulis target dan 3 strategi.',
        'Organizing: siapa mengerjakan apa dan kapan.',
        'Leading: bagaimana kamu menjaga semangat & komunikasi.',
        'Controlling: ukuran keberhasilan dan jadwal evaluasi.',
      ],
    },
  },
  {
    no: 8,
    title: 'Manajemen Pemasaran',
    ringkasan:
      'Pemasaran adalah menciptakan, mengomunikasikan, dan menyerahkan nilai kepada pelanggan. Inti klasiknya: Product, Price, Place, Promotion (4P).',
    poin: [
      'Product: nilai yang dirasakan pelanggan, bukan sekadar barang.',
      'Price: strategi harga berbasis nilai, biaya, dan persaingan.',
      'Place: di mana dan bagaimana pelanggan mengakses produk.',
      'Promotion: komunikasi yang tepat sasaran (lihat Tips Pemasaran).',
    ],
    studiKasus: {
      title: 'Studi Kasus LearnyBee: 4P Platform Belajar',
      text: 'Product: materi + tools UMKM. Price: freemium. Place: web yang bisa diakses dari HP. Promotion: konten edukatif dan komunitas. Keempat P saling mendukung — harga murah tidak berarti tanpa produk bernilai dan distribusi yang mudah.',
    },
    pelajar: [
      'Bedakan pemasaran dan penjualan dengan contoh.',
      'Analisis 4P produk favoritmu.',
      'Mahasiswa: susun strategi STP (segmenting, targeting, positioning) sederhana.',
    ],
    terapkan: [
      'Definisikan pelanggan idealmu (usia, kebiasaan, daya beli).',
      'Tinjau harga: apakah sudah mencerminkan nilai dan biaya?',
      'Pilih kanal penjualan utama dan maksimalkan sebelum menambah kanal baru.',
    ],
    latihan: [
      { q: 'Analisis 4P untuk Es Kopi Susu Gula Aren.', a: 'Product: kopi aren botol; Price: premium terjangkau; Place: kantin kampus & ojol; Promotion: konten reels + promo first order.' },
      { q: 'Apa beda pemasaran dan penjualan?', a: 'Pemasaran membangun keinginan dan nilai jangka panjang; penjualan menutup transaksi.' },
    ],
    kuis: [
      { q: '4P dalam pemasaran adalah…', options: ['People, Process, Physical, Price', 'Product, Price, Place, Promotion', 'Plan, Profit, Place, Promo', 'Product, Profit, People, Process'], answer: 1, explain: 'Bauran pemasaran klasik: Product, Price, Place, Promotion.' },
      { q: 'Strategi harga dengan menetapkan harga rendah untuk menarik pelanggan disebut…', options: ['Penetration pricing', 'Price skimming', 'Premium pricing', 'Psychological pricing'], answer: 0, explain: 'Penetration pricing: masuk murah untuk merebut pasar.' },
      { q: 'Segmentasi pasar berarti…', options: ['Membagi pasar ke kelompok kebutuhan serupa', 'Menjual ke semua orang', 'Menurunkan harga', 'Menambah produk'], answer: 0, explain: 'Segmentasi membagi pasar berdasarkan karakteristik serupa.' },
    ],
    simulasi: {
      title: 'Simulasi: Susun Bauran Pemasaran',
      scenario: 'Kamu meluncurkan produk baru: snack sehat untuk anak sekolah.',
      steps: [
        'Tentukan Product: varian, kemasan, ukuran.',
        'Tetapkan Price memakai hasil Kalkulator HPP.',
        'Pilih Place: kantin, warung, atau online.',
        'Rancang Promotion 2 minggu pertama.',
      ],
    },
  },
  {
    no: 9,
    title: 'Manajemen Operasi',
    ringkasan:
      'Operasi mengubah input menjadi output yang bernilai: desain produk, kapasitas, kualitas, rantai pasok, dan produktivitas.',
    poin: [
      'Desain proses produksi yang efisien dan berulang.',
      'Kendali kualitas: mencegah cacat lebih murah daripada memperbaiki.',
      'Rantai pasok: hubungan dengan pemasok dan persediaan.',
      'Produktivitas = output ÷ input.',
    ],
    studiKasus: {
      title: 'Studi Kasus LearnyBee: Rilis Bertahap (MVP)',
      text: 'LearnyBee merilis produk bertahap (minimum viable product) untuk menguji operasi: materi dulu, lalu fitur lain. Setiap rilis dievaluasi sebelum dikembangkan. Pendekatan ini meminimalkan pemborosan sumber daya — prinsip inti manajemen operasi.',
    },
    pelajar: [
      'Hitung produktivitas dari contoh data sederhana.',
      'Kenali konsep kualitas: pencegahan vs inspeksi.',
      'Mahasiswa: pelajari metode lean sederhana (eliminasi pemborosan).',
    ],
    terapkan: [
      'Standarkan proses produksi utamamu (tulis langkahnya).',
      'Lakukan pemeriksaan kualitas sederhana sebelum produk keluar.',
      'Kelola persediaan: jangan sampai kehabisan bahan atau kelebihan stok.',
    ],
    latihan: [
      { q: 'Sebuah dapur menghasilkan 80 porsi dengan 8 jam kerja. Berapa produktivitasnya?', a: '10 porsi per jam kerja.' },
      { q: 'Mengapa pencegahan cacat lebih murah daripada perbaikan?', a: 'Perbaikan memerlukan biaya tambahan (rework, komplain, kehilangan pelanggan).' },
    ],
    kuis: [
      { q: 'Produktivitas dihitung dengan rumus…', options: ['Input ÷ output', 'Output ÷ input', 'Harga × jumlah', 'Biaya ÷ laba'], answer: 1, explain: 'Produktivitas = output per satuan input.' },
      { q: 'Rantai pasok mencakup…', options: ['Hanya pemasok', 'Pemasok, proses, dan distribusi ke pelanggan', 'Hanya gudang', 'Hanya kurir'], answer: 1, explain: 'Rantai pasok adalah alur dari pemasok hingga pelanggan.' },
      { q: 'MVP dalam pengembangan produk berarti…', options: ['Produk termahal', 'Versi produk paling sederhana untuk uji pasar', 'Produk massal', 'Produk tanpa kualitas'], answer: 1, explain: 'Minimum Viable Product: versi minimal yang layak diuji.' },
    ],
    simulasi: {
      title: 'Simulasi: Efisiensi Proses Produksi',
      scenario: 'Produksi keripikmu sering terlambat saat pesanan ramai.',
      steps: [
        'Tulis urutan proses produksi saat ini.',
        'Identifikasi langkah paling lambat (bottleneck).',
        'Usulkan satu perbaikan (alat, pembagian tugas, jadwal).',
        'Ukur kembali produktivitas setelah perbaikan.',
      ],
    },
  },
  {
    no: 10,
    title: 'Manajemen Sumber Daya Manusia',
    ringkasan:
      'MSDM mengelola manusia sebagai aset: rekrutmen, pengembangan, motivasi, kompensasi, dan hubungan kerja.',
    poin: [
      'Rekrutmen tepat menghemat biaya kesalahan perekrutan.',
      'Pelatihan meningkatkan keterampilan dan loyalitas.',
      'Motivasi: teori hierarki kebutuhan dan teori dua faktor.',
      'Budaya kerja yang baik menurunkan perputaran karyawan.',
    ],
    studiKasus: {
      title: 'Studi Kasus LearnyBee: Peran & Kebutuhan Tim',
      text: 'Struktur 5 manajer LearnyBee (CEO, Finance, Marketing, HRD, Ops) dibentuk berdasarkan kebutuhan fungsi bisnis. HRD memastikan setiap orang memahami perannya dan berkembang — pelajaran bahwa merekrut orang tepat untuk peran tepat adalah investasi, bukan biaya.',
    },
    pelajar: [
      'Pahami teori motivasi Maslow dan Herzberg dengan contoh.',
      'Latih komunikasi dan kerja sama lewat proyek kelompok.',
      'Mahasiswa: pelajari siklus SDM: rekrut–kembangkan–pertahankan.',
    ],
    terapkan: [
      'Meski baru satu karyawan (atau keluarga), tuliskan peran dan tanggung jawabnya.',
      'Beri pelatihan singkat rutin untuk menjaga kualitas.',
      'Ciptakan budaya kerja yang menghargai usaha dan kejujuran.',
    ],
    latihan: [
      { q: 'Bandingkan teori Maslow dan Herzberg secara singkat.', a: 'Maslow: hierarki kebutuhan (fisiologis → aktualisasi). Herzberg: faktor higiene (gaji, kondisi) dan motivator (pengakuan, pengembangan).' },
      { q: 'Bagaimana cara mempertahankan karyawan UMKM?', a: 'Gaji adil, lingkungan kerja nyaman, apresiasi, dan kesempatan belajar.' },
    ],
    kuis: [
      { q: 'Faktor motivator menurut Herzberg adalah…', options: ['Gaji dan keamanan kerja', 'Pengakuan dan pengembangan', 'Kondisi kantor saja', 'Kebijakan perusahaan'], answer: 1, explain: 'Motivator: pekerjaan itu sendiri, pengakuan, pertumbuhan.' },
      { q: 'Tujuan rekrutmen adalah…', options: ['Mengisi kekosongan secepatnya', 'Mendapatkan orang yang tepat untuk peran yang tepat', 'Menambah jumlah karyawan', 'Mengurangi biaya gaji'], answer: 1, explain: 'Kecocokan orang–peran adalah kunci.' },
      { q: 'Pelatihan karyawan berdampak pada…', options: ['Meningkatkan kinerja dan loyalitas', 'Menurunkan produktivitas', 'Menambah konflik', 'Memperlambat operasi'], answer: 0, explain: 'Pelatihan meningkatkan kompetensi dan komitmen.' },
    ],
    simulasi: {
      title: 'Simulasi: Rancang Peran Pertama',
      scenario: 'Usahamu tumbuh dan kamu butuh satu karyawan pertama.',
      steps: [
        'Tulis tugas harian yang paling menyita waktumu.',
        'Definisikan peran, kualifikasi, dan kisaran kompensasi.',
        'Buat 5 pertanyaan wawancara untuk menguji kecocokan.',
        'Rancang minggu pertama onboarding.',
      ],
    },
  },
  {
    no: 11,
    title: 'Etika Bisnis, CSR, ESG & Keberlanjutan',
    ringkasan:
      'Bisnis berkelanjutan memperhitungkan dampak sosial dan lingkungan, bukan hanya laba. Etika, tanggung jawab sosial (CSR), dan praktik ESG menjadi keunggulan jangka panjang.',
    poin: [
      'Etika bisnis: kejujuran, adil, menepati janji, tanpa praktik korupsi.',
      'CSR: kontribusi perusahaan pada masyarakat dan lingkungan.',
      'ESG: Environmental, Social, Governance — kerangka investasi berkelanjutan.',
      'Konsumen modern memilih merek yang bertanggung jawab.',
    ],
    studiKasus: {
      title: 'Studi Kasus LearnyBee: Kejujuran sebagai Prinsip Produk',
      text: 'LearnyBee menerapkan prinsip "jujur pada pengguna": fitur AI yang belum aktif dinyatakan terbuka, data pengguna diisolasi per akun, dan materi ilustratif diberi label. Etika produk bukan sekadar kepatuhan — membangun kepercayaan yang membuat pengguna bertahan.',
    },
    pelajar: [
      'Kenali dilema etika bisnis lewat studi kasus sederhana.',
      'Pahami mengapa keberlanjutan penting bagi masa depan.',
      'Mahasiswa: pelajari kerangka ESG dan pelaporan keberlanjutan dasar.',
    ],
    terapkan: [
      'Jujur pada pelanggan: label komposisi, tanggal kadaluarsa, dan harga wajar.',
      'Kurangi limbah: kemasan yang lebih ramah lingkungan.',
      'Terlibat di kegiatan sosial sekitar (donasi produk, pelatihan gratis).',
    ],
    latihan: [
      { q: 'Berikan contoh dilema etika pada UMKM dan penyelesaiannya.', a: 'Contoh: menaikkan harga saat kelangkaan. Penyelesaian etis: kenaikan wajar dengan penjelasan terbuka, bukan eksploitasi.' },
      { q: 'Apa manfaat CSR bagi UMKM?', a: 'Citra baik, loyalitas pelanggan, dan hubungan harmonis dengan masyarakat sekitar.' },
    ],
    kuis: [
      { q: 'ESG adalah singkatan dari…', options: ['Economy, Sales, Growth', 'Environmental, Social, Governance', 'Ethics, Strategy, Goal', 'Energy, Supply, Green'], answer: 1, explain: 'ESG: Lingkungan, Sosial, Tata Kelola.' },
      { q: 'Prinsip etika bisnis yang paling mendasar adalah…', options: ['Keuntungan maksimal', 'Kejujuran dan keadilan', 'Persaingan bebas', 'Pertumbuhan cepat'], answer: 1, explain: 'Kejujuran dan keadilan adalah fondasi etika.' },
      { q: 'Konsumen modern cenderung memilih merek yang…', options: ['Termurah saja', 'Bertanggung jawab sosial dan lingkungan', 'Paling ramai', 'Paling lama'], answer: 1, explain: 'Kesadaran konsumen terhadap keberlanjutan meningkat.' },
    ],
    simulasi: {
      title: 'Simulasi: Rencana Keberlanjutan Sederhana',
      scenario: 'Usahamu menghasilkan limbah kemasan plastik setiap hari.',
      steps: [
        'Hitung perkiraan limbah kemasan per minggu.',
        'Tentukan 2 alternatif kemasan yang lebih ramah lingkungan.',
        'Hitung dampak biayanya memakai Kalkulator HPP.',
        'Susun rencana bertahap dan komunikasikan ke pelanggan.',
      ],
    },
  },
];

export function findChapter(no: number): AcademyChapter | undefined {
  return ACADEMY.find((c) => c.no === no);
}
