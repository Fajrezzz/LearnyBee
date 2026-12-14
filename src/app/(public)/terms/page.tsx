import type { Metadata } from 'next';
import { Notice } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Syarat Penggunaan — LearnyBee',
  description: 'Ketentuan penggunaan platform LearnyBee.',
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <span className="chip">Syarat Penggunaan</span>
      <h1 className="mt-4 font-serif text-4xl font-bold">Syarat & Ketentuan Penggunaan</h1>
      <p className="muted mt-3">Terakhir diperbarui: Desember 2026</p>

      <div className="mt-6">
        <Notice>
          ℹ️ Dokumen ini disusun untuk kebutuhan <strong>tugas akademik</strong>.
        </Notice>
      </div>

      <div className="mt-8 space-y-8">
        <section>
          <h2 className="font-serif text-2xl font-bold">1. Penerimaan Ketentuan</h2>
          <p className="muted mt-3 leading-relaxed">
            Dengan mengakses dan menggunakan LearnyBee, kamu menyetujui syarat penggunaan ini. Jika tidak setuju, mohon
            tidak menggunakan platform ini.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold">2. Akun Pengguna</h2>
          <ul className="muted mt-3 list-disc space-y-2 pl-5">
            <li>Kamu bertanggung jawab atas keamanan kata sandi dan aktivitas di akunmu.</li>
            <li>Informasi pendaftaran harus benar. Dilarang memakai identitas orang lain.</li>
            <li>Segera hubungi kami jika mencurigai akunmu disalahgunakan.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold">3. Penggunaan yang Diperbolehkan</h2>
          <ul className="muted mt-3 list-disc space-y-2 pl-5">
            <li>Memakai platform untuk tujuan belajar dan mengelola usaha secara wajar.</li>
            <li>Mengunduh materi resmi (seperti paket PDF Try Out) untuk keperluan belajar pribadi.</li>
          </ul>
          <p className="muted mt-3">Dilarang: menyalahgunakan sistem, mencoba mengakses data pengguna lain, atau memakai platform untuk aktivitas ilegal.</p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold">4. Konten & Kekayaan Intelektual</h2>
          <p className="muted mt-3 leading-relaxed">
            Konten yang disediakan LearnyBee (materi, soal, artikel, desain, kode) dilindungi hak cipta. Konten yang kamu
            unggah (misalnya materi untuk diringkas) tetap menjadi milikmu; kamu memberi izin kepada LearnyBee untuk
            memprosesnya demi menyediakan layanan yang diminta.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold">5. Batasan Tanggung Jawab</h2>
          <ul className="muted mt-3 list-disc space-y-2 pl-5">
            <li>
              Materi edukasi, saran bisnis, angka modal/margin, dan hasil AI bersifat <strong>informasi umum dan ilustrasi</strong> —
              bukan jaminan hasil belajar maupun keuntungan usaha.
            </li>
            <li>Hasil analisis Perkembangan UTBK bukan prediksi nilai UTBK sebenarnya.</li>
            <li>LearnyBee disediakan sebagaimana adanya untuk keperluan tugas akademik.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold">6. Perubahan Ketentuan</h2>
          <p className="muted mt-3 leading-relaxed">
            Ketentuan dapat diperbarui sewaktu-waktu. Penggunaan berkelanjutan setelah perubahan berarti persetujuan atas
            ketentuan terbaru.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold">7. Kontak</h2>
          <p className="muted mt-3 leading-relaxed">
            Pertanyaan mengenai ketentuan ini dapat dikirimkan melalui halaman{' '}
            <a href="/contact" className="font-bold text-purple underline">
              Kontak
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
