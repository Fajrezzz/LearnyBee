import type { Metadata } from 'next';
import { Card, Badge, Notice } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Hak Cipta (HKI) — LearnyBee',
  description: 'Informasi hak kekayaan intelektual platform LearnyBee.',
};

export default function CopyrightPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <span className="chip">Hak Cipta</span>
      <h1 className="mt-4 font-serif text-4xl font-bold">Hak Kekayaan Intelektual (HKI)</h1>
      <p className="muted mt-3">Informasi perlindungan hak cipta atas platform LearnyBee.</p>

      <div className="mt-6">
        <Notice>
          ℹ️ LearnyBee adalah <strong>proyek tugas akademik</strong>. Pernyataan pada halaman ini menjelaskan status hak
          cipta karya secara jujur, tanpa mengklaim sertifikasi yang tidak dimiliki.
        </Notice>
      </div>

      <div className="mt-8 space-y-6">
        <Card>
          <Badge tone="purple">Pernyataan Hak Cipta</Badge>
          <p className="mt-3 leading-relaxed">
            Seluruh konten orisinal dalam platform LearnyBee — mencakup kode sumber aplikasi, desain antarmuka, materi
            pembelajaran, bank soal, paket Try Out, artikel, serta identitas merek (nama &quot;LearnyBee&quot;, logo lebah,
            dan tagline &quot;From learning to doing.&quot;) — merupakan karya tim pengembang LearnyBee dan dilindungi
            undang-undang hak cipta.
          </p>
        </Card>

        <Card>
          <h2 className="font-serif text-xl font-bold">Ruang Lingkup Karya</h2>
          <ul className="muted mt-3 list-disc space-y-2 pl-5">
            <li>Perangkat lunak platform LearnyBee (situs web beserta seluruh fiturnya).</li>
            <li>Materi pembelajaran, soal quiz, dan paket Try Out yang ditulis orisinal untuk LearnyBee.</li>
            <li>Konten Business Academy (11 bab) dan artikel Tips Pemasaran.</li>
            <li>Aset merek: wordmark, maskot lebah, dan elemen desain visual.</li>
          </ul>
        </Card>

        <Card>
          <h2 className="font-serif text-xl font-bold">Penggunaan yang Diperbolehkan</h2>
          <ul className="muted mt-3 list-disc space-y-2 pl-5">
            <li>Pengguna platform boleh memanfaatkan materi untuk keperluan belajar pribadi.</li>
            <li>Paket PDF Try Out boleh diunduh dan dicetak untuk latihan mandiri.</li>
            <li>Dilarang menyalin, mendistribusikan ulang, atau memperdagangkan konten tanpa izin tertulis.</li>
          </ul>
        </Card>

        <Card>
          <h2 className="font-serif text-xl font-bold">Aset Pihak Lain</h2>
          <p className="muted mt-3 leading-relaxed">
            Foto profil pendiri merupakan dokumen pribadi tim yang digunakan dengan izin untuk keperluan presentasi tugas
            akademik. Font Fraunces dan Plus Jakarta Sans berlisensi open-source (SIL Open Font License) — terima kasih
            kepada para perancangnya.
          </p>
        </Card>

        <Card>
          <h2 className="font-serif text-xl font-bold">Status Registrasi</h2>
          <p className="muted mt-3 leading-relaxed">
            ⚠️ <strong>Informasi jujur:</strong> hingga saat ini LearnyBee belum terdaftar secara resmi di Direktorat
            Jenderal Kekayaan Intelektual (DJKI) Kementerian Hukum dan HAM RI. Pernyataan hak cipta ini adalah klaim hak
            moral atas karya orisinal, sesuai prinsip perlindungan otomatis dalam Undang-Undang Hak Cipta, dan dapat
            didaftarkan secara resmi pada tahap selanjutnya.
          </p>
        </Card>

        <Card>
          <h2 className="font-serif text-xl font-bold">Pelaporan Pelanggaran</h2>
          <p className="muted mt-3 leading-relaxed">
            Jika menemukan penggunaan konten LearnyBee yang tidak sah, laporkan melalui halaman{' '}
            <a href="/contact" className="font-bold text-purple underline">
              Kontak
            </a>{' '}
            dengan subjek &quot;Pelaporan Hak Cipta&quot;.
          </p>
        </Card>
      </div>
    </div>
  );
}
