import Link from 'next/link';
import type { Metadata } from 'next';
import { Card, Badge, Progress } from '@/components/ui';
import { ACADEMY } from '@/lib/data/academy';

export const metadata: Metadata = { title: 'Preview Business Academy — Contoh Tampilan' };

export default function AcademyPreview() {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Badge tone="purple">📚 Business Academy</Badge>
          <h1 className="mt-3 font-serif text-3xl font-bold">Belajar bisnis dari dasar sampai praktik</h1>
        </div>
        <Badge tone="honey">Contoh Tampilan</Badge>
      </div>
      <p className="muted mt-3 max-w-2xl">
        11 bab kurikulum bisnis (label RPS) dengan studi kasus LearnyBee, materi untuk Pelajar/Mahasiswa, penerapan UMKM,
        latihan, kuis, dan simulasi.
      </p>

      <div className="mt-6">
        <Progress value={3} max={11} label="Progres akademi (contoh): 3 dari 11 bab" />
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {ACADEMY.map((ch) => (
          <Card key={ch.no} className="flex flex-col">
            <div className="flex items-start justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-purple font-serif text-lg font-bold text-white">
                {ch.no}
              </span>
              {ch.no <= 3 ? <Badge tone="green">✅ Kuis 8{ch.no}</Badge> : <Badge tone="outline">RPS</Badge>}
            </div>
            <h2 className="mt-3 font-serif text-lg font-bold">{ch.title}</h2>
            <p className="muted mt-2 flex-1 text-sm line-clamp-3">{ch.ringkasan}</p>
          </Card>
        ))}
      </div>

      <Card className="mt-8">
        <Badge tone="lavender">🎓 Contoh isi bab</Badge>
        <h2 className="mt-2 font-serif text-xl font-bold">Bab 1 — {ACADEMY[0].title}</h2>
        <p className="muted mt-2">{ACADEMY[0].ringkasan}</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-lavender-soft p-4">
            <p className="text-sm font-bold text-purple-dark">Studi Kasus LearnyBee</p>
            <p className="muted mt-1 text-sm">{ACADEMY[0].studiKasus.title}</p>
          </div>
          <div className="rounded-2xl bg-honey/25 p-4">
            <p className="text-sm font-bold text-purple-dark">Simulasi</p>
            <p className="muted mt-1 text-sm">{ACADEMY[0].simulasi.title}</p>
          </div>
        </div>
      </Card>

      <div className="mt-8 text-center">
        <Link href="/register" className="btn-primary">
          Buka semua bab — Daftar gratis
        </Link>
      </div>
    </div>
  );
}
