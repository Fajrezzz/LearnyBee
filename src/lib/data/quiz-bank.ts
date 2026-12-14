import type { QuizQuestion } from '@/types';

// Bank soal resmi LearnyBee (ditulis tim konten, BUKAN dihasilkan AI).
// Dipakai sebagai alternatif yang dilabeli jujur saat API AI belum dikonfigurasi.

export type BankQuestion = QuizQuestion & {
  topic: string;
  difficulty: 'Mudah' | 'Sedang' | 'Sulit';
};

export const QUIZ_BANK: BankQuestion[] = [
  // Matematika
  { topic: 'Matematika', difficulty: 'Mudah', q: 'Hasil dari 12 + 8 adalah…', options: ['18', '19', '20', '21'], answer: 2, explain: '12 + 8 = 20.' },
  { topic: 'Matematika', difficulty: 'Mudah', q: 'Hasil dari 15 − 7 adalah…', options: ['7', '8', '9', '10'], answer: 1, explain: '15 − 7 = 8.' },
  { topic: 'Matematika', difficulty: 'Sedang', q: 'Nilai x yang memenuhi 2x + 6 = 18 adalah…', options: ['4', '5', '6', '7'], answer: 2, explain: '2x = 12, jadi x = 6.' },
  { topic: 'Matematika', difficulty: 'Sedang', q: 'Luas persegi dengan sisi 12 cm adalah…', options: ['24 cm²', '48 cm²', '121 cm²', '144 cm²'], answer: 3, explain: 'L = s × s = 12 × 12 = 144 cm².' },
  { topic: 'Matematika', difficulty: 'Sulit', q: 'Jika 3x − 4 = 2x + 9, maka nilai x adalah…', options: ['11', '12', '13', '14'], answer: 2, explain: '3x − 2x = 9 + 4 → x = 13.' },
  { topic: 'Matematika', difficulty: 'Sulit', q: 'Sebuah bilangan jika dikalikan 4 lalu dikurangi 12 hasilnya 28. Bilangan itu adalah…', options: ['8', '9', '10', '11'], answer: 2, explain: '4x − 12 = 28 → 4x = 40 → x = 10.' },

  // IPA
  { topic: 'IPA', difficulty: 'Mudah', q: 'Planet terdekat dengan Matahari adalah…', options: ['Venus', 'Merkurius', 'Bumi', 'Mars'], answer: 1, explain: 'Merkurius adalah planet pertama dari Matahari.' },
  { topic: 'IPA', difficulty: 'Mudah', q: 'Organ tubuh yang berfungsi memompa darah adalah…', options: ['Paru-paru', 'Hati', 'Jantung', 'Ginjal'], answer: 2, explain: 'Jantung memompa darah ke seluruh tubuh.' },
  { topic: 'IPA', difficulty: 'Sedang', q: 'Perubahan wujud air menjadi uap disebut…', options: ['Menguap', 'Membeku', 'Mencair', 'Mengembun'], answer: 0, explain: 'Menguap adalah perubahan cair menjadi gas.' },
  { topic: 'IPA', difficulty: 'Sedang', q: 'Fotosintesis terjadi pada bagian tumbuhan yang disebut…', options: ['Akar', 'Batang', 'Daun', 'Bunga'], answer: 2, explain: 'Daun mengandung klorofil untuk fotosintesis.' },
  { topic: 'IPA', difficulty: 'Sulit', q: 'Hukum Newton yang menyatakan F = m·a adalah hukum…', options: ['Hukum I', 'Hukum II', 'Hukum III', 'Hukum gravitasi'], answer: 1, explain: 'Hukum II Newton: gaya = massa × percepatan.' },

  // Bahasa Indonesia
  { topic: 'Bahasa Indonesia', difficulty: 'Mudah', q: 'Lawan kata dari "tinggi" adalah…', options: ['Panjang', 'Rendah', 'Lebar', 'Dalam'], answer: 1, explain: 'Lawan kata tinggi adalah rendah.' },
  { topic: 'Bahasa Indonesia', difficulty: 'Mudah', q: 'Kalimat yang menggunakan ejaan yang tepat adalah…', options: ['saya pergi kepasar', 'Saya pergi ke pasar', 'Saya pergi Ke Pasar', 'saya Pergi ke pasar'], answer: 1, explain: 'Awal kalimat kapital, ada spasi yang benar.' },
  { topic: 'Bahasa Indonesia', difficulty: 'Sedang', q: 'Ide pokok paragraf biasanya terdapat pada…', options: ['Kalimat penjelas', 'Kalimat utama', 'Judul saja', 'Kalimat terakhir selalu'], answer: 1, explain: 'Ide pokok ada pada kalimat utama.' },
  { topic: 'Bahasa Indonesia', difficulty: 'Sulit', q: 'Gaya bahasa "Matanya seperti bintang" termasuk majas…', options: ['Hiperbola', 'Simile', 'Metafora', 'Personifikasi'], answer: 1, explain: 'Simile memakai kata pembanding "seperti".' },

  // Bahasa Inggris
  { topic: 'Bahasa Inggris', difficulty: 'Mudah', q: 'The plural form of "child" is…', options: ['childs', 'children', 'childes', 'childrens'], answer: 1, explain: '"Child" berbentuk jamak tidak beraturan menjadi "children".' },
  { topic: 'Bahasa Inggris', difficulty: 'Sedang', q: 'Choose the correct sentence:', options: ['She go to school every day.', 'She goes to school every day.', 'She going to school every day.', 'She gone to school every day.'], answer: 1, explain: 'Simple present untuk she memakai "goes".' },
  { topic: 'Bahasa Inggris', difficulty: 'Sulit', q: '"If I had studied, I would have passed." This is an example of…', options: ['First conditional', 'Second conditional', 'Third conditional', 'Zero conditional'], answer: 2, explain: 'Third conditional: If + past perfect, would have + V3.' },

  // Penalaran / UTBK
  { topic: 'Penalaran Umum', difficulty: 'Sedang', q: 'Semua siswa rajin membaca. Rani adalah siswa. Kesimpulan yang tepat adalah…', options: ['Rani malas membaca', 'Rani rajin membaca', 'Rani bukan siswa', 'Tidak ada kesimpulan'], answer: 1, explain: 'Silogisme: Rani termasuk siswa, sehingga rajin membaca.' },
  { topic: 'Penalaran Umum', difficulty: 'Sulit', q: 'Harga cabai naik, penjualan cabai turun. Hubungan ini disebut…', options: ['Korelasi positif', 'Korelasi negatif', 'Hubungan sebab-akibat pasti', 'Tidak berhubungan'], answer: 1, explain: 'Dua variabel bergerak berlawanan arah = korelasi negatif.' },
  { topic: 'Penalaran Umum', difficulty: 'Sulit', q: 'Angka kecelakaan turun setelah pemasangan CCTV. Kesimpulan paling hati-hati adalah…', options: ['CCTV pasti penyebabnya', 'Kemungkinan CCTV berpengaruh, perlu diteliti faktor lain', 'Kecelakaan tidak mungkin naik lagi', 'CCTV tidak berpengaruh'], answer: 1, explain: 'Korelasi bukan bukti kausalitas; perlu penelitian lebih lanjut.' },

  // Ekonomi & Akuntansi
  { topic: 'Ekonomi', difficulty: 'Mudah', q: 'Jumlah barang yang bersedia dibeli konsumen pada harga tertentu disebut…', options: ['Penawaran', 'Permintaan', 'Produksi', 'Distribusi'], answer: 1, explain: 'Itulah definisi permintaan.' },
  { topic: 'Ekonomi', difficulty: 'Sedang', q: 'Harga keseimbangan terjadi saat…', options: ['Permintaan > penawaran', 'Penawaran > permintaan', 'Permintaan = penawaran', 'Harga diatur pemerintah'], answer: 2, explain: 'Titik potong kurva permintaan dan penawaran.' },
  { topic: 'Akuntansi', difficulty: 'Mudah', q: 'Persamaan dasar akuntansi adalah…', options: ['Aset = Liabilitas + Ekuitas', 'Aset = Pendapatan − Beban', 'Modal = Aset + Liabilitas', 'Kas = Utang + Laba'], answer: 0, explain: 'Rumus dasarnya Aset = Liabilitas + Ekuitas.' },
  { topic: 'Akuntansi', difficulty: 'Sedang', q: 'Perusahaan membeli peralatan tunai. Yang terjadi adalah…', options: ['Aset naik dan aset turun', 'Aset naik, liabilitas naik', 'Ekuitas naik', 'Total aset bertambah'], answer: 0, explain: 'Peralatan naik, kas turun — total aset tetap.' },
];

export function pickBankQuestions(topic: string, difficulty: string, count: number): BankQuestion[] {
  const topicKey = topic.toLowerCase();
  let pool = QUIZ_BANK.filter((q) => {
    const topicMatch = !topicKey || q.topic.toLowerCase().includes(topicKey) || topicKey.includes(q.topic.toLowerCase());
    const diffMatch = difficulty === 'Semua' || q.difficulty === difficulty;
    return topicMatch && diffMatch;
  });
  if (pool.length < count) {
    const extra = QUIZ_BANK.filter((q) => !pool.includes(q) && (difficulty === 'Semua' || q.difficulty === difficulty));
    pool = [...pool, ...extra];
  }
  if (pool.length < count) pool = [...pool, ...QUIZ_BANK.filter((q) => !pool.includes(q))];
  // Acak deterministik sederhana (Fisher-Yates)
  const arr = [...pool];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.slice(0, count);
}
