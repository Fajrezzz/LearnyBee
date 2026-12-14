// LearnyBee — generator PDF paket Try Out #1 (Penalaran Umum).
// 10 soal ORISINAL — identik dengan soal di aplikasi (src/lib/data/tryout.ts).
// Jalankan: node scripts/make-tryout-pdf.mjs → public/downloads/tryout-penalaran-umum.pdf

import { jsPDF } from 'jspdf';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = join(__dirname, '..', 'public', 'downloads');
mkdirSync(outDir, { recursive: true });

const questions = [
  {
    q: 'Semua anggota klub membaca. Bima anggota klub. Kesimpulan yang pasti adalah…',
    options: ['A. Bima tidak membaca', 'B. Bima membaca', 'C. Bima bukan anggota klub', 'D. Klub itu tidak membaca'],
  },
  {
    q: 'Perhatikan pola: 3, 6, 12, 24, … Angka berikutnya adalah…',
    options: ['A. 30', 'B. 36', 'C. 42', 'D. 48'],
  },
  {
    q: 'Kota X memasang rambu baru dan angka pelanggaran lalu lintas turun. Kesimpulan paling tepat adalah…',
    options: [
      'A. Rambu pasti penyebab satu-satunya',
      'B. Rambu kemungkinan berpengaruh; faktor lain juga perlu diperiksa',
      'C. Pelanggaran tidak akan pernah naik lagi',
      'D. Rambu tidak berpengaruh apa pun',
    ],
  },
  {
    q: 'Jika 5 orang menyelesaikan pekerjaan dalam 8 hari, berapa hari 10 orang dengan kecepatan sama?',
    options: ['A. 2 hari', 'B. 4 hari', 'C. 10 hari', 'D. 16 hari'],
  },
  {
    q: 'Kata yang TIDAK baku adalah…',
    options: ['A. praktis', 'B. aktual', 'C. praktek', 'D. resmi'],
  },
  {
    q: 'Harga naik 20% dari Rp50.000. Harga baru adalah…',
    options: ['A. Rp55.000', 'B. Rp60.000', 'C. Rp65.000', 'D. Rp70.000'],
  },
  {
    q: 'Perhatikan pernyataan: "Jika hujan, jalan basah." Jalan tidak basah. Kesimpulan logisnya…',
    options: ['A. Pasti hujan', 'B. Pasti tidak hujan', 'C. Mungkin hujan', 'D. Tidak dapat disimpulkan'],
  },
  {
    q: 'Sebuah toko memberi diskon 10% lalu 10% lagi. Total diskon sebenarnya adalah…',
    options: ['A. 10%', 'B. 19%', 'C. 20%', 'D. 21%'],
  },
  {
    q: 'Urutan yang paling logis dari proses berpikir kritis adalah…',
    options: [
      'A. Menyimpulkan → mengumpulkan data → bertanya',
      'B. Bertanya → mengumpulkan data → menganalisis → menyimpulkan',
      'C. Menyimpulkan → bertanya → menganalisis',
      'D. Menganalisis → menyimpulkan → bertanya',
    ],
  },
  {
    q: 'Diagram menunjukkan produksi: Januari 100, Februari 120, Maret 90. Rata-rata produksi adalah…',
    options: ['A. 100', 'B. 103,3', 'C. 105', 'D. 110'],
  },
];

const doc = new jsPDF({ unit: 'mm', format: 'a4' });
const M = 18;
const W = 210 - M * 2;
let y = M;

const ensure = (h) => {
  if (y + h > 297 - M) {
    doc.addPage();
    y = M;
  }
};

// Sampul / header
doc.setFillColor(139, 92, 199);
doc.rect(0, 0, 210, 34, 'F');
doc.setTextColor(255, 255, 255);
doc.setFont('helvetica', 'bold');
doc.setFontSize(18);
doc.text('LearnyBee — Try Out #1', M, 15);
doc.setFontSize(11);
doc.setFont('helvetica', 'normal');
doc.text('Subtes: Penalaran Umum  •  10 soal  •  Waktu: 15 menit', M, 23);
doc.text('From learning to doing.', M, 29);

y = 44;
doc.setTextColor(80, 70, 95);
doc.setFontSize(9);
doc.setFont('helvetica', 'italic');
doc.text('Soal orisinal LearnyBee — untuk latihan mandiri. Kunci jawaban & pembahasan tersedia di aplikasi.', M, y);
y += 8;

doc.setTextColor(35, 24, 55);
doc.setFont('helvetica', 'bold');
doc.setFontSize(11);
doc.text('Petunjuk:', M, y);
y += 5;
doc.setFont('helvetica', 'normal');
doc.setFontSize(9.5);
for (const line of [
  '1.  Pilih satu jawaban yang paling tepat untuk setiap nomor.',
  '2.  Waktu pengerjaan 15 menit. Kerjakan soal yang mudah terlebih dahulu.',
  '3.  Tidak ada penilaian negatif untuk jawaban kosong.',
  '4.  Periksa kembali jawabanmu sebelum waktu berakhir.',
]) {
  doc.text(line, M, y);
  y += 5;
}
y += 4;

doc.setDrawColor(139, 92, 199);
doc.setLineWidth(0.3);
doc.line(M, y, M + W, y);
y += 8;

questions.forEach((item, i) => {
  ensure(34);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(35, 24, 55);
  const head = doc.splitTextToSize(`${i + 1}. ${item.q}`, W);
  doc.text(head, M, y);
  y += head.length * 5 + 2.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(70, 60, 85);
  for (const opt of item.options) {
    const lines = doc.splitTextToSize(opt, W - 6);
    ensure(lines.length * 4.8 + 1);
    doc.text(lines, M + 6, y);
    y += lines.length * 4.8 + 1.2;
  }
  y += 4;
});

// Footer halaman
const pages = doc.getNumberOfPages();
for (let p = 1; p <= pages; p++) {
  doc.setPage(p);
  doc.setFontSize(8);
  doc.setTextColor(150, 140, 165);
  doc.text(`LearnyBee — learnybee  |  Halaman ${p} dari ${pages}  |  Materi tugas akademik`, M, 297 - 10);
}

const out = join(outDir, 'tryout-penalaran-umum.pdf');
writeFileSync(out, Buffer.from(doc.output('arraybuffer')));
console.log('PDF dibuat:', out);
