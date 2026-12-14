import type { Metadata } from 'next';
import { Card, Badge } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Profil Pendiri — LearnyBee',
  description: 'Kenali tim pendiri LearnyBee: lima manajer yang membangun platform edukasi dan bisnis.',
};

const FOUNDERS = [
  {
    file: '1-salsabilla.jpg',
    name: 'Salsabilla Nesha Arifin',
    role: 'Chief Executive Officer (CEO & Founder)',
    bio: 'Memimpin arah visi LearnyBee dan memastikan setiap produk memberi manfaat nyata bagi pelajar dan UMKM.',
  },
  {
    file: '2-aurelia.jpg',
    name: 'Aurelia Kayla Areefa',
    role: 'Finance Manager',
    bio: 'Mengelola perencanaan keuangan dan keberlanjutan operasional LearnyBee.',
  },
  {
    file: '3-azura.jpg',
    name: 'Azura Nasywa Utami',
    role: 'Marketing Manager',
    bio: 'Menyusun strategi komunikasi dan pemasaran agar LearnyBee menjangkau pengguna yang tepat.',
  },
  {
    file: '4-kayla.jpg',
    name: 'Kayla Aisha Fika Rakhsanda',
    role: 'Human Resources Manager',
    bio: 'Mengelola pengembangan tim dan memastikan budaya kerja yang sehat dan kolaboratif.',
  },
  {
    file: '5-dimas.jpg',
    name: 'Dimas Habibi Maulana',
    role: 'Operations Manager',
    bio: 'Menjaga kelancaran operasional harian dan kualitas layanan platform.',
  },
];

export default function FoundersPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <span className="chip">Profil Pendiri</span>
      <h1 className="mt-4 font-serif text-4xl font-bold">Tim di Balik LearnyBee</h1>
      <p className="muted mt-3 max-w-2xl">
        Lima sahabat dengan peran berbeda, satu visi yang sama: <em>From learning to doing.</em>
      </p>

      <div className="mt-10 space-y-8">
        {FOUNDERS.map((f, i) => (
          <Card key={f.name} className="overflow-hidden !p-0">
            <div className={`flex flex-col gap-6 p-7 sm:flex-row ${i % 2 === 1 ? 'sm:flex-row-reverse' : ''}`}>
              <img
                src={`/founders/${f.file}`}
                alt={`Foto ${f.name}`}
                className="h-56 w-full rounded-2xl object-cover sm:h-44 sm:w-44"
              />
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone="purple">{i + 1}</Badge>
                  <Badge tone="honey">{f.role}</Badge>
                </div>
                <h2 className="mt-3 font-serif text-2xl font-bold">{f.name}</h2>
                <p className="muted mt-2 leading-relaxed">{f.bio}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <section className="mt-12">
        <h2 className="font-serif text-2xl font-bold">Bagan Struktur Organisasi</h2>
        <div className="mt-5 rounded-3xl border-2 border-purple/10 bg-lavender-soft/40 p-8">
          {/* CEO */}
          <div className="mx-auto w-fit rounded-2xl bg-purple px-6 py-4 text-center text-white">
            <p className="font-bold">{FOUNDERS[0].name}</p>
            <p className="text-xs text-white/80">CEO & Founder</p>
          </div>
          <div className="mx-auto h-8 w-0.5 bg-purple/30" />
          <div className="h-0.5 bg-purple/30" />
          <div className="mt-0 grid grid-cols-2 gap-4 pt-6 lg:grid-cols-4">
            {FOUNDERS.slice(1).map((f) => (
              <div key={f.name} className="rounded-2xl bg-white p-4 text-center shadow-soft">
                <p className="text-sm font-bold">{f.name}</p>
                <p className="muted mt-1 text-xs">{f.role}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="muted mt-3 text-xs">
          Bagan struktur organisasi bersifat <strong>ilustrasi tugas akademik</strong>.
        </p>
      </section>
    </div>
  );
}
