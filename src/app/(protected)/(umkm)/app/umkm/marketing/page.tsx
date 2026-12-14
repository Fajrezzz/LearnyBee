'use client';

import { useState } from 'react';
import { Card, Badge } from '@/components/ui';
import { cn } from '@/lib/utils';

const ARTICLES = [
  {
    title: 'Strategi Media Sosial untuk UMKM',
    minutes: 6,
    intro: 'Media sosial adalah etalase gratis untuk usaha kecil — jika dipakai dengan strategi, bukan sekadar ikut-ikutan.',
    sections: [
      {
        h: 'Pilih 1–2 platform dulu',
        p: 'Jangan menyebar di semua platform. Jualan makanan untuk anak muda? Mulai di TikTok dan Instagram. Jasa untuk pekerja kantoran? Coba LinkedIn dan WhatsApp Business. Konsisten di satu platform lebih baik daripada setengah hati di lima.',
      },
      {
        h: 'Terapkan aturan konten 80/20',
        p: '80% konten memberi manfaat (tips, edukasi, cerita di balik usaha), 20% promosi langsung. Akun yang hanya jualan akan di-skip; akun yang bermanfaat diikuti — dan dari situlah pembeli datang.',
      },
      {
        h: 'Jadwal dan konsistensi',
        p: 'Tetapkan ritme realistis: misal 3 konten per minggu. Gunakan kalender konten sederhana di Google Sheets. Konsistensi mengalahkan konten viral sesaat.',
      },
      {
        h: 'Ukur yang penting',
        p: 'Bukan jumlah likes yang menentukan untung, melainkan jumlah pesan masuk dan pembelian. Catat sumber setiap penjualan di Pembukuan LearnyBee untuk tahu kanal mana yang paling menghasilkan.',
      },
    ],
  },
  {
    title: 'Membangun Brand yang Mudah Diingat',
    minutes: 5,
    intro: 'Brand bukan sekadar logo — brand adalah janji dan kesan yang melekat di ingatan pelanggan.',
    sections: [
      {
        h: 'Tentukan posisi sederhana',
        p: 'Lengkapi kalimat ini: "Untuk [siapa], produk kami adalah [kategori] yang [keunggulan utama]." Contoh: "Untuk mahasiswa, Es Kopi Kami adalah kopi botol dengan harga terjangkau yang siap diantar ke kampus."',
      },
      {
        h: 'Konsisten di semua titik',
        p: 'Nama, warna, gaya bahasa, dan kemasan harus terasa satu keluarga. Pembeli mengingat hal yang konsisten, bukan yang sering berganti.',
      },
      {
        h: 'Ceritakan asal-usul usahamu',
        p: 'UMKM punya keunggulan yang tidak dimiliki korporasi: cerita manusia. Kenapa kamu memulai? Cerita autentik membangun kepercayaan.',
      },
      {
        h: 'Kumpulkan bukti sosial',
        p: 'Minta ulasan dan foto dari pelanggan (dengan izin), lalu tampilkan. Testimoni nyata lebih kuat daripada iklan.',
      },
    ],
  },
  {
    title: 'Konten yang Menarik Pelanggan',
    minutes: 6,
    intro: 'Konten yang baik membuat orang berhenti scrolling — lalu mengingat produkmu saat mereka butuh.',
    sections: [
      {
        h: 'Gunakan formula Hook–Isi–Ajakan',
        p: 'Baris pertama harus bikin penasaran ("Rahasia keripik kami tetap renyah 2 minggu"), isi memberi manfaat, dan penutup mengajak tindakan ("Coba varian baru minggu ini").',
      },
      {
        h: 'Foto yang cukup dengan HP',
        p: 'Cahaya alami di dekat jendela, latar bersih, dan satu titik fokus. Hindari flash langsung dan latar berantakan.',
      },
      {
        h: 'Manfaatkan format video pendek',
        p: 'Proses produksi, "behind the scene", dan reaksi pelanggan adalah konten video pendek berperforma tinggi yang murah diproduksi.',
      },
      {
        h: 'Daur ulang konten',
        p: 'Satu ide bisa menjadi carousel, video, dan story. Tidak perlu ide baru setiap hari.',
      },
    ],
  },
  {
    title: 'Promosi Hemat Budget',
    minutes: 5,
    intro: 'Promosi tidak harus mahal. Kuncinya kreativitas dan ketepatan sasaran.',
    sections: [
      {
        h: 'Promo berbasis momen',
        p: 'Minggu gajian, awal semester, hari raya — momen ketika orang memang ingin membeli. Promo di saat sepi hanya memangkas margin.',
      },
      {
        h: 'Bundling dan paket',
        p: 'Gabungkan produk laris dengan produk baru. Nilai transaksi naik tanpa terasa "dijual".',
      },
      {
        h: 'Kolaborasi mikro',
        p: 'Tukar promosi dengan usaha tetangga yang punya pelanggan mirip (kopi + kue). Gratis dan saling menguntungkan.',
      },
      {
        h: 'Program referral sederhana',
        p: '"Ajak 1 teman, dapat diskon 10%." Word of mouth adalah kanal termurah untuk UMKM.',
      },
    ],
  },
  {
    title: 'Meningkatkan Penjualan Online',
    minutes: 6,
    intro: 'Toko online yang rapi dan cepat merespons menang lebih banyak penjualan.',
    sections: [
      {
        h: 'Lengkapi katalog',
        p: 'Deskripsi jelas (ukuran, bahan, masa simpan), foto dari beberapa sudut, dan harga yang transparan. Pertanyaan berulang = peluang penjualan hilang.',
      },
      {
        h: 'Respons cepat',
        p: 'Riset marketplace konsisten menunjukkan kecepatan balasan berkorelasi dengan konversi. Siapkan template jawaban untuk pertanyaan umum.',
      },
      {
        h: 'Permudah pembayaran',
        p: 'Sediakan transfer, QRIS, dan COD jika memungkinkan. Setiap hambatan pembayaran mengurangi konversi.',
      },
      {
        h: 'Rawat pelanggan lama',
        p: 'Mendapatkan pelanggan baru jauh lebih mahal daripada mempertahankan yang lama. Kirim kabar produk baru ke pelanggan setia, dan catat transaksinya di Pembukuan.',
      },
    ],
  },
  {
    title: 'Pengembangan Usaha Berkelanjutan',
    minutes: 5,
    intro: 'Tumbuh bukan berarti buru-buru besar — tumbuh berarti semakin sehat.',
    sections: [
      {
        h: 'Baca angka, bukan perasaan',
        p: 'Lihat keuntungan bersih tiap bulan lewat pembukuan. "Sepertinya ramai" tidak sama dengan untung. Pastikan setiap keputusan ekspansi berbasis angka.',
      },
      {
        h: 'Standarkan yang berhasil',
        p: 'Tulis resep, alur produksi, dan layanan pelanggan dalam SOP sederhana sebelum merekrut bantuan.',
      },
      {
        h: 'Sisihkan dana pengembangan',
        p: 'Misal 10% keuntungan untuk peralatan atau marketing berikutnya. Tumbuh dari keuntungan lebih aman daripada utang.',
      },
      {
        h: 'Terus belajar',
        p: 'Ikuti kelas singkat, webinar gratis, dan Business Academy LearnyBee. Wawasan baru adalah investasi termurah.',
      },
    ],
  },
];

export default function MarketingPage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-3xl">
      <span className="chip">Tips Pemasaran</span>
      <h1 className="mt-3 font-serif text-3xl font-bold">Panduan pemasaran untuk UMKM</h1>
      <p className="muted mt-2">Enam artikel praktis yang bisa langsung diterapkan pada usahamu.</p>

      <div className="mt-8 space-y-4">
        {ARTICLES.map((a, i) => (
          <article key={a.title} className="overflow-hidden rounded-card border-2 border-purple/10 bg-white">
            <button
              type="button"
              onClick={() => setOpen(open === i ? null : i)}
              aria-expanded={open === i}
              className="flex w-full items-center justify-between gap-4 p-6 text-left hover:bg-lavender-soft/50"
            >
              <div>
                <div className="flex items-center gap-2">
                  <Badge tone="honey">{a.minutes} menit baca</Badge>
                </div>
                <h2 className="mt-2 font-serif text-xl font-bold">{a.title}</h2>
                <p className="muted mt-1 text-sm">{a.intro}</p>
              </div>
              <span className={cn('flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-lavender text-purple transition-transform', open === i && 'rotate-45')}>
                +
              </span>
            </button>
            {open === i && (
              <div className="space-y-5 border-t border-purple/10 px-6 pb-7 pt-5">
                {a.sections.map((s) => (
                  <section key={s.h}>
                    <h3 className="font-bold text-purple-dark">{s.h}</h3>
                    <p className="mt-1.5 leading-relaxed">{s.p}</p>
                  </section>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
