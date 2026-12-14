import type { Metadata } from 'next';
import { Card, Badge, Notice } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Tentang Kami — Company Profile',
  description: 'Profil perusahaan LearnyBee: visi, misi, nilai, produk, model bisnis, target, struktur organisasi, dan dampak.',
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="font-serif text-2xl font-bold">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export default function CompanyProfilePage() {
  return (
    <div className="mx-auto max-w-3xl">
      <span className="chip">Tentang Kami</span>
      <h1 className="mt-4 font-serif text-4xl font-bold">Company Profile LearnyBee</h1>
      <p className="muted mt-3">
        LearnyBee — <em>From learning to doing.</em> — adalah platform edukasi dan bisnis untuk pelajar SD, SMP, SMA,
        mahasiswa, dan pelaku UMKM.
      </p>

      <div className="mt-6">
        <Notice>
          ℹ️ Sebagian informasi pada halaman ini bersifat <strong>ilustrasi untuk tugas akademik</strong> dan ditandai secara
          jujur. LearnyBee adalah proyek tugas akademik, bukan entitas bisnis terdaftar.
        </Notice>
      </div>

      <Section title="Visi">
        <Card>
          <p className="text-lg leading-relaxed">
            Menjadi platform belajar dan berusaha yang mudah diakses semua orang, sehingga setiap pelajar dan pelaku UMKM
            dapat bertransformasi dari <strong>belajar menjadi berkarya</strong>.
          </p>
        </Card>
      </Section>

      <Section title="Misi">
        <Card>
          <ol className="list-decimal space-y-2.5 pl-5">
            <li>Menyediakan materi belajar interaktif yang relevan untuk semua jenjang pendidikan.</li>
            <li>Membantu pelajar mempersiapkan diri menghadapi ujian dan UTBK dengan alat belajar yang terukur.</li>
            <li>Memberdayakan UMKM melalui pembukuan, kalkulator usaha, ide bisnis, dan edukasi pemasaran.</li>
            <li>Menghadirkan teknologi AI yang jujur dan bertanggung jawab untuk mendukung pembelajaran.</li>
          </ol>
        </Card>
      </Section>

      <Section title="Nilai Perusahaan">
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            ['🤝 Amanah', 'Menjaga kepercayaan pengguna dengan data yang aman dan informasi yang jujur.'],
            ['💡 Inovatif', 'Terus mengembangkan cara belajar dan berusaha yang lebih baik.'],
            ['📚 Edukatif', 'Setiap fitur dirancang untuk mendidik, bukan sekadar menghibur.'],
            ['🌱 Berkelanjutan', 'Membangun dampak jangka panjang bagi pengguna dan masyarakat.'],
          ].map(([title, desc]) => (
            <Card key={title}>
              <h3 className="font-bold text-purple-dark">{title}</h3>
              <p className="muted mt-2 text-sm">{desc}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section title="Produk & Layanan">
        <div className="space-y-3">
          {[
            ['Materi Belajar Interaktif', 'Materi pelajaran SD–Mahasiswa dengan video, ringkasan, latihan, dan kuis.'],
            ['Quiz Seru & Try Out', 'Latihan soal berbasis AI dan paket try out dengan pembahasan lengkap.'],
            ['Alat Belajar Pelajar', 'Ringkas Materi, Study Planner, Focus Timer, Tutor Bee, dan game edukatif.'],
            ['Alat UMKM', 'Pembukuan digital, Kalkulator HPP, Ide Bisnis, dan Tips Pemasaran.'],
            ['Business Academy', '11 bab kurikulum bisnis dengan studi kasus dan simulasi.'],
          ].map(([title, desc]) => (
            <div key={title} className="flex items-start gap-3 rounded-2xl border border-purple/15 p-4">
              <span className="text-purple">✦</span>
              <div>
                <h3 className="font-bold">{title}</h3>
                <p className="muted mt-1 text-sm">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Model Bisnis">
        <Card>
          <p>
            LearnyBee dirancang dengan model <strong>freemium</strong>: fitur dasar dapat diakses gratis, sementara fitur
            lanjutan (misalnya analisis mendalam dan konten premium) dirancang untuk paket berbayar di masa depan.
          </p>
          <p className="muted mt-3 text-sm">
            ⚠️ <strong>Ilustrasi tugas akademik:</strong> mekanisme pembayaran dan monetisasi belum diimplementasikan pada
            versi ini. Tidak ada transaksi pembelian di dalam aplikasi.
          </p>
        </Card>
      </Section>

      <Section title="Target Pasar">
        <div className="flex flex-wrap gap-2">
          {['Pelajar SD', 'Pelajar SMP', 'Pelajar SMA', 'Persiapan UTBK', 'Mahasiswa', 'Pelaku UMKM'].map((x) => (
            <Badge key={x} tone="lavender">
              {x}
            </Badge>
          ))}
        </div>
      </Section>

      <Section title="Struktur Organisasi">
        <Card>
          <p className="muted text-sm">Susunan tim inti LearnyBee (urutan sesuai penugasan):</p>
          <div className="mt-4 space-y-2">
            {[
              ['Salsabilla Nesha Arifin', 'Chief Executive Officer (CEO & Founder)'],
              ['Aurelia Kayla Areefa', 'Finance Manager'],
              ['Azura Nasywa Utami', 'Marketing Manager'],
              ['Kayla Aisha Fika Rakhsanda', 'Human Resources Manager'],
              ['Dimas Habibi Maulana', 'Operations Manager'],
            ].map(([name, role], i) => (
              <div key={name} className="flex items-center gap-3 rounded-2xl bg-lavender-soft p-3.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-purple text-sm font-bold text-white">{i + 1}</span>
                <div>
                  <p className="font-bold">{name}</p>
                  <p className="muted text-xs">{role}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="muted mt-4 text-xs">
            Susunan organisasi bersifat <strong>ilustrasi tugas akademik</strong>.{' '}
            <a href="/founders" className="font-bold text-purple underline">
              Lihat Profil Pendiri lengkap →
            </a>
          </p>
        </Card>
      </Section>

      <Section title="Dampak yang Diharapkan">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            ['🎓', 'Pelajar lebih percaya diri menghadapi ujian dan perkuliahan.'],
            ['💼', 'UMKM lebih teratur mengelola keuangan dan strategi usaha.'],
            ['🌏', 'Akses pendidikan berkualitas yang lebih merata.'],
          ].map(([emoji, text]) => (
            <Card key={text}>
              <span className="text-3xl">{emoji}</span>
              <p className="mt-2 text-sm">{text}</p>
            </Card>
          ))}
        </div>
      </Section>
    </div>
  );
}
