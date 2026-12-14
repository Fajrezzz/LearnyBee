import type { QuizQuestion } from '@/types';

// Paket Try Out resmi LearnyBee — 10 soal ORIGINAL (ditulis untuk LearnyBee),
// subtes Penalaran Umum. Soal yang sama tersedia sebagai PDF unduhan di
// public/downloads/tryout-penalaran-umum.pdf (dibuat oleh scripts/make-tryout-pdf.mjs).

export type TryoutPackage = {
  id: string;
  title: string;
  topic: string;
  durationMinutes: number;
  instructions: string[];
  questions: QuizQuestion[];
};

export const TRYOUT_PACKAGES: TryoutPackage[] = [
  {
    id: 'penalaran-umum-1',
    title: 'Try Out #1 — Penalaran Umum',
    topic: 'Penalaran Umum',
    durationMinutes: 15,
    instructions: [
      'Paket berisi 10 soal pilihan ganda dengan satu jawaban benar.',
      'Waktu pengerjaan 15 menit. Timer berjalan otomatis setelah kamu memulai.',
      'Soal boleh dilewati dan dikunjungi kembali selama waktu masih tersedia.',
      'Setiap jawaban benar bernilai 10 poin. Jawaban kosong tidak dihukum negatif.',
      'Setelah disubmit, kamu akan melihat hasil (benar/salah/kosong) dan pembahasan lengkap.',
      'File PDF soal yang sama dapat diunduh di halaman Try Out untuk latihan luring.',
    ],
    questions: [
      {
        q: 'Semua anggota klub membaca. Bima anggota klub. Kesimpulan yang pasti adalah…',
        options: ['Bima tidak membaca', 'Bima membaca', 'Bima bukan anggota klub', 'Klub itu tidak membaca'],
        answer: 1,
        explain: 'Silogisme: Bima anggota klub dan semua anggota klub membaca, maka Bima membaca.',
      },
      {
        q: 'Perhatikan pola: 3, 6, 12, 24, … Angka berikutnya adalah…',
        options: ['30', '36', '42', '48'],
        answer: 3,
        explain: 'Setiap angka dikalikan 2: 24 × 2 = 48.',
      },
      {
        q: 'Kota X memasang rambu baru dan angka pelanggaran lalu lintas turun. Kesimpulan paling tepat adalah…',
        options: ['Rambu pasti penyebab satu-satunya', 'Rambu kemungkinan berpengaruh; faktor lain juga perlu diperiksa', 'Pelanggaran tidak akan pernah naik lagi', 'Rambu tidak berpengaruh apa pun'],
        answer: 1,
        explain: 'Korelasi bukan kausalitas; kesimpulan ilmiah harus hati-hati.',
      },
      {
        q: 'Jika 5 orang menyelesaikan pekerjaan dalam 8 hari, berapa hari 10 orang dengan kecepatan sama?',
        options: ['2 hari', '4 hari', '10 hari', '16 hari'],
        answer: 1,
        explain: 'Banyak orang berbanding terbalik dengan waktu: 5 × 8 = 10 × 4, jadi 4 hari.',
      },
      {
        q: 'Kata yang TIDAK baku adalah…',
        options: ['praktis', 'aktual', 'praktek', 'resmi'],
        answer: 2,
        explain: 'Bentuk bakunya adalah "praktik".',
      },
      {
        q: 'Harga naik 20% dari Rp50.000. Harga baru adalah…',
        options: ['Rp55.000', 'Rp60.000', 'Rp65.000', 'Rp70.000'],
        answer: 1,
        explain: '20% × 50.000 = 10.000, jadi 60.000.',
      },
      {
        q: 'Perhatikan pernyataan: "Jika hujan, jalan basah." Jalan tidak basah. Kesimpulan logisnya…',
        options: ['Pasti hujan', 'Pasti tidak hujan', 'Mungkin hujan', 'Tidak dapat disimpulkan'],
        answer: 1,
        explain: 'Modus tollens: tidak basah → tidak hujan.',
      },
      {
        q: 'Sebuah toko memberi diskon 10% lalu 10% lagi. Total diskon sebenarnya adalah…',
        options: ['10%', '19%', '20%', '21%'],
        answer: 1,
        explain: 'Harga akhir = 0,9 × 0,9 = 0,81 → diskon 19%.',
      },
      {
        q: 'Urutan yang paling logis dari proses berpikir kritis adalah…',
        options: ['Menyimpulkan → mengumpulkan data → bertanya', 'Bertanya → mengumpulkan data → menganalisis → menyimpulkan', 'Menyimpulkan → bertanya → menganalisis', 'Menganalisis → menyimpulkan → bertanya'],
        answer: 1,
        explain: 'Berpikir kritis dimulai dari pertanyaan, data, analisis, baru kesimpulan.',
      },
      {
        q: 'Diagram menunjukkan produksi: Januari 100, Februari 120, Maret 90. Rata-rata produksi adalah…',
        options: ['100', '103,3', '105', '110'],
        answer: 1,
        explain: '(100 + 120 + 90) ÷ 3 = 310 ÷ 3 ≈ 103,3.',
      },
    ],
  },
];

export function findTryout(id: string): TryoutPackage | undefined {
  return TRYOUT_PACKAGES.find((p) => p.id === id);
}
