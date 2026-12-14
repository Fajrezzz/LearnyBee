import Link from 'next/link';
import type { Metadata } from 'next';
import { Card, Badge, Notice } from '@/components/ui';

export const metadata: Metadata = { title: 'Preview Company Profile — Contoh Tampilan' };

export default function CompanyProfilePreview() {
  return (
    <div className="mx-auto max-w-3xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Badge tone="purple">🏢 Company Profile</Badge>
          <h1 className="mt-3 font-serif text-3xl font-bold">Tentang LearnyBee</h1>
        </div>
        <Badge tone="honey">Contoh Tampilan</Badge>
      </div>

      <p className="muted mt-3">
        LearnyBee — <em>From learning to doing.</em> — platform edukasi & bisnis untuk pelajar dan UMKM.
      </p>

      <div className="mt-6">
        <Notice>ℹ️ Rangkuman singkat. Versi lengkap tersedia di halaman{' '}
          <a href="/company-profile" className="font-bold text-purple underline">Tentang Kami</a>.
        </Notice>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Card>
          <h2 className="font-serif text-lg font-bold">🎯 Visi</h2>
          <p className="muted mt-2 text-sm">
            Menjadi platform belajar dan berusaha yang mudah diakses semua orang — dari belajar menjadi berkarya.
          </p>
        </Card>
        <Card>
          <h2 className="font-serif text-lg font-bold">🚀 Misi</h2>
          <p className="muted mt-2 text-sm">
            Materi interaktif untuk pelajar, alat usaha untuk UMKM, dan teknologi AI yang jujur untuk semua.
          </p>
        </Card>
        <Card>
          <h2 className="font-serif text-lg font-bold">💎 Nilai</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {['Amanah', 'Inovatif', 'Edukatif', 'Berkelanjutan'].map((x) => (
              <Badge key={x} tone="lavender">
                {x}
              </Badge>
            ))}
          </div>
        </Card>
        <Card>
          <h2 className="font-serif text-lg font-bold">👥 Struktur Organisasi</h2>
          <p className="muted mt-2 text-sm">
            CEO & Founder, Finance Manager, Marketing Manager, HR Manager, Operations Manager.
          </p>
          <Link href="/founders" className="mt-2 inline-block text-sm font-bold text-purple underline">
            Lihat profil pendiri →
          </Link>
        </Card>
      </div>

      <div className="mt-8 text-center">
        <Link href="/register" className="btn-primary">
          Bergabung dengan LearnyBee — Daftar gratis
        </Link>
      </div>
    </div>
  );
}
