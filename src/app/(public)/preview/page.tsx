import Link from 'next/link';
import type { Metadata } from 'next';
import { Card, Badge } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Preview Fitur — Contoh Tampilan LearnyBee',
  description: 'Lihat contoh tampilan fitur LearnyBee untuk Pelajar, UMKM, Business Academy, dan Company Profile.',
};

const ITEMS = [
  {
    href: '/preview/student',
    title: 'Dashboard Pelajar',
    desc: 'Greeting, progres belajar, streak, riwayat skor, kalender aktivitas, dan target mingguan.',
    emoji: '🎓',
  },
  {
    href: '/preview/umkm',
    title: 'Dashboard UMKM',
    desc: 'Ringkasan pemasukan, pengeluaran, keuntungan, grafik bulanan, dan akses cepat alat usaha.',
    emoji: '💼',
  },
  {
    href: '/preview/business-academy',
    title: 'Business Academy',
    desc: '11 bab kurikulum bisnis dengan studi kasus, latihan, kuis, dan simulasi.',
    emoji: '📚',
  },
  {
    href: '/preview/company-profile',
    title: 'Company Profile',
    desc: 'Visi, misi, nilai, produk, model bisnis, target pasar, dan struktur organisasi LearnyBee.',
    emoji: '🏢',
  },
];

export default function PreviewIndex() {
  return (
    <div className="mx-auto max-w-4xl">
      <span className="chip">Preview</span>
      <h1 className="mt-4 font-serif text-4xl font-bold">Contoh Tampilan LearnyBee</h1>
      <p className="muted mt-3 max-w-2xl">
        Belum yakin untuk mendaftar? Lihat dulu seperti apa tampilan fitur kami. Semua data di halaman preview adalah{' '}
        <strong>ilustrasi</strong>.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {ITEMS.map((it) => (
          <Link key={it.href} href={it.href} className="card transition-all hover:-translate-y-1 hover:shadow-card">
            <span className="text-4xl">{it.emoji}</span>
            <h2 className="mt-3 font-serif text-xl font-bold">{it.title}</h2>
            <p className="muted mt-2 text-sm">{it.desc}</p>
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-purple">
              Lihat contoh →
            </span>
          </Link>
        ))}
      </div>

      <div className="mt-8">
        <Badge tone="honey">Semua contoh ditandai label "Contoh Tampilan"</Badge>
      </div>
    </div>
  );
}
