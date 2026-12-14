import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'FAQ — Pertanyaan Umum',
  description: 'Jawaban atas pertanyaan yang sering diajukan tentang platform LearnyBee.',
};

const FAQS = [
  {
    q: 'Apa itu LearnyBee?',
    a: 'LearnyBee adalah platform belajar dan berusaha untuk pelajar SD, SMP, SMA, mahasiswa, dan pelaku UMKM. Tersedia materi interaktif, quiz, try out, alat belajar, pembukuan UMKM, ide bisnis, dan Business Academy — semuanya dalam satu platform.',
  },
  {
    q: 'Apakah LearnyBee gratis?',
    a: 'Fitur dasar LearnyBee dapat digunakan gratis dengan mendaftar akun. Pada masa depan dirancang paket berbayar untuk fitur lanjutan, namun saat ini seluruh fitur dapat diakses tanpa biaya dan tanpa pembelian dalam aplikasi.',
  },
  {
    q: 'Bagaimana cara mendaftar?',
    a: 'Klik tombol "Daftar" di bagian atas halaman, isi nama lengkap, email, dan kata sandi. Setelah berhasil, kamu akan diminta memilih program: Pelajar & Mahasiswa atau Pelaku UMKM.',
  },
  {
    q: 'Apa bedanya mode Pelajar & Pelaku UMKM?',
    a: 'Mode Pelajar & Mahasiswa berisi alat belajar (materi, quiz, try out, planner, dll.), sedangkan mode Pelaku UMKM berisi alat usaha (pembukuan, kalkulator HPP, ide bisnis, tips pemasaran). Kamu bisa mengganti mode kapan saja melalui Pengaturan.',
  },
  {
    q: 'Apakah data saya aman?',
    a: 'Ya. Setiap akun hanya dapat mengakses datanya sendiri (isolasi data per pengguna di tingkat database dengan Row Level Security). Kami tidak menjual data pengguna. Selengkapnya baca halaman Kebijakan Privasi.',
  },
  {
    q: 'Apakah tersedia fitur AI?',
    a: 'Ya, LearnyBee menyediakan Ringkas Materi dan Tutor Bee yang memakai teknologi AI sungguhan. Jika layanan AI belum dikonfigurasi, sistem akan memberitahu secara jujur — kami tidak pernah menampilkan hasil AI palsu.',
  },
  {
    q: 'Bahasa apa saja yang didukung?',
    a: 'LearnyBee mendukung 6 bahasa: Indonesia, English, 日本語 (Jepang), العربية (Arab, tata letak kanan-ke-kiri), Bahasa Melayu, dan 한국어 (Korea). Ganti bahasa melalui pemilih bahasa di navigasi.',
  },
  {
    q: 'Bagaimana cara menghubungi tim LearnyBee?',
    a: 'Gunakan halaman Kontak untuk mengirim pesan langsung ke tim kami. Pertanyaanmu akan tersimpan dan akan kami tindak lanjuti.',
  },
];

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <span className="chip">FAQ</span>
      <h1 className="mt-4 font-serif text-4xl font-bold">Pertanyaan Umum</h1>
      <p className="muted mt-3">Belum menemukan jawabannya? Kunjungi halaman Kontak untuk bertanya langsung.</p>

      <div className="mt-8 space-y-3">
        {FAQS.map((f, i) => (
          <details key={i} className="group rounded-2xl border-2 border-purple/10 bg-white p-5">
            <summary className="cursor-pointer font-semibold marker:text-purple">
              {i + 1}. {f.q}
            </summary>
            <p className="muted mt-3 border-t border-purple/10 pt-3 leading-relaxed">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
