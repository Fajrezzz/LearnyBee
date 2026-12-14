import type { Metadata } from 'next';
import { Notice } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Kebijakan Privasi — LearnyBee',
  description: 'Bagaimana LearnyBee mengumpulkan, menggunakan, dan melindungi data pengguna.',
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <span className="chip">Privasi</span>
      <h1 className="mt-4 font-serif text-4xl font-bold">Kebijakan Privasi</h1>
      <p className="muted mt-3">Terakhir diperbarui: Desember 2026</p>

      <div className="mt-6">
        <Notice>
          ℹ️ Dokumen ini disusun untuk kebutuhan <strong>tugas akademik</strong> dan mencerminkan praktik nyata aplikasi
          LearnyBee saat ini.
        </Notice>
      </div>

      <div className="mt-8 space-y-8">
        <section>
          <h2 className="font-serif text-2xl font-bold">1. Data yang Kami Kumpulkan</h2>
          <ul className="muted mt-3 list-disc space-y-2 pl-5">
            <li><strong>Data akun:</strong> nama lengkap, email, dan kata sandi (tersimpan terenkripsi).</li>
            <li><strong>Data aktivitas:</strong> progres belajar, hasil quiz, catatan pembukuan UMKM, jadwal, dan sesi belajar.</li>
            <li><strong>Data kontak:</strong> nama, email, dan isi pesan yang kamu kirim melalui formulir kontak.</li>
            <li><strong>Preferensi:</strong> bahasa antarmuka, mode program, dan target belajar.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold">2. Penggunaan Data</h2>
          <ul className="muted mt-3 list-disc space-y-2 pl-5">
            <li>Menyediakan dan mempersonalisasi layanan (progres, streak, rekomendasi belajar).</li>
            <li>Menampilkan analisis perkembangan berdasarkan aktivitas belajarmu.</li>
            <li>Menanggapi pesan yang kamu kirim melalui halaman Kontak.</li>
          </ul>
          <p className="muted mt-3">Kami TIDAK menjual, menyewakan, atau membagikan data pengguna kepada pihak ketiga untuk tujuan pemasaran.</p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold">3. Keamanan & Isolasi Data</h2>
          <p className="muted mt-3 leading-relaxed">
            Setiap akun hanya dapat mengakses datanya sendiri melalui mekanisme Row Level Security (RLS) di tingkat
            database. Akses antar-pengguna tidak dimungkinkan. Kata sandi disimpan dalam bentuk terenkripsi oleh penyedia
            autentikasi dan tidak dapat dibaca oleh tim LearnyBee.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold">4. Layanan Pihak Ketiga</h2>
          <p className="muted mt-3 leading-relaxed">
            LearnyBee berjalan di atas infrastruktur Supabase (database & autentikasi) dan Vercel (hosting). Fitur AI
            menggunakan penyedia layanan AI melalui backend kami — permintaan AI tidak menyertakan data pribadi selain teks
            yang kamu kirimkan untuk diproses (misalnya materi yang dirangkum).
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold">5. Hak Pengguna</h2>
          <ul className="muted mt-3 list-disc space-y-2 pl-5">
            <li>Mengakses dan memperbarui datamu melalui halaman Pengaturan.</li>
            <li>Menghapus akun beserta seluruh datanya secara permanen melalui Pengaturan → Hapus Akun.</li>
            <li>Menghubungi kami melalui halaman Kontak untuk pertanyaan terkait privasi.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold">6. Data Anak-anak</h2>
          <p className="muted mt-3 leading-relaxed">
            LearnyBee ditujukan untuk pelajar termasuk usia sekolah. Penggunaan oleh anak di bawah umur sebaiknya berada
            dalam pengawasan orang tua atau wali.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold">7. Perubahan Kebijakan</h2>
          <p className="muted mt-3 leading-relaxed">
            Kebijakan ini dapat diperbarui sewaktu-waktu. Perubahan material akan diinformasikan melalui aplikasi.
          </p>
        </section>
      </div>
    </div>
  );
}
