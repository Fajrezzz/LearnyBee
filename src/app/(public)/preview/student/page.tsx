import Link from 'next/link';
import type { Metadata } from 'next';
import { Card, Badge, Progress, Stat } from '@/components/ui';
import { ActivityCalendar, BarChart, Sparkline } from '@/components/Charts';

export const metadata: Metadata = { title: 'Preview Dashboard Pelajar — Contoh Tampilan' };

export default function StudentPreview() {
  const demoScores = [
    { label: 'K1', value: 55 },
    { label: 'K2', value: 62 },
    { label: 'K3', value: 58 },
    { label: 'K4', value: 71 },
    { label: 'K5', value: 76 },
    { label: 'K6', value: 82 },
  ];
  const demoWeek = [
    { label: 'Sen', value: 1 },
    { label: 'Sel', value: 1 },
    { label: 'Rab', value: 0 },
    { label: 'Kam', value: 1 },
    { label: 'Jum', value: 1 },
    { label: 'Sab', value: 1 },
    { label: 'Min', value: 0 },
  ];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Badge tone="purple">🎓 Pelajar & Mahasiswa</Badge>
          <h1 className="mt-3 font-serif text-3xl font-bold">Dashboard Pelajar</h1>
        </div>
        <Badge tone="honey">Contoh Tampilan</Badge>
      </div>

      <div className="card mt-6 overflow-hidden bg-gradient-to-br from-lavender-soft via-white to-honey/20 p-8">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-2xl font-bold">Selamat pagi, Nadia! 👋</h2>
            <p className="muted mt-2 max-w-md">Siap untuk belajar hari ini? Lihat progresmu dan lanjutkan perjalanan belajar di LearnyBee.</p>
            <div className="mt-4 flex gap-3">
              <span className="btn-primary pointer-events-none opacity-80">📖 Mulai Belajar</span>
              <span className="btn-secondary pointer-events-none opacity-80">🎯 Quiz Seru</span>
            </div>
          </div>
          <img src="/brand/bee.webp" alt="Maskot LearnyBee" className="h-32 w-32 rounded-3xl shadow-card" />
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="🔥 Streak belajar" value="5 hari" hint="Terbaik: 12 hari" />
        <Stat label="📚 Materi selesai" value="18" hint="Dari 32 pelajaran" />
        <Stat label="📝 Quiz dikerjakan" value="24" hint="Skor terakhir: 82" />
        <Stat label="⏱️ Fokus terkumpul" value="320 menit" hint="13 sesi fokus" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <h2 className="font-serif text-xl font-bold">Riwayat Skor Quiz</h2>
          <BarChart data={demoScores} max={100} className="mt-4" />
          <div className="mt-3">
            <Sparkline values={demoScores.map((s) => s.value)} />
          </div>
        </Card>
        <Card>
          <h2 className="font-serif text-xl font-bold">Target Mingguan</h2>
          <p className="muted mt-1 text-sm">Target belajar 5x per minggu.</p>
          <Progress value={5} max={5} label="5/5 hari" className="mt-4" />
          <BarChart data={demoWeek} max={1} className="mt-5 !h-24" color="bg-honey-deep" />
        </Card>
        <Card>
          <h2 className="font-serif text-xl font-bold">Kalender Aktivitas</h2>
          <p className="muted mt-1 text-sm">🔥 5 hari beruntun — Jaga streak belajarmu!</p>
          <div className="mt-4">
            <ActivityCalendar days={['2026-12-10', '2026-12-11', '2026-12-12', '2026-12-13', '2026-12-14']} />
          </div>
        </Card>
        <Card>
          <h2 className="font-serif text-xl font-bold">Jadwal Berikutnya</h2>
          <div className="mt-4 rounded-2xl border-2 border-dashed border-purple/25 p-4">
            <p className="font-semibold">Latihan soal Bab 3 — Persamaan Linear</p>
            <p className="muted mt-1 text-sm">Tenggat: 2026-12-16</p>
          </div>
        </Card>
        <Card>
          <h2 className="font-serif text-xl font-bold">Aktivitas Terkini</h2>
          <ul className="muted mt-4 space-y-2.5 text-sm">
            <li>✅ Quiz Matematika SMP — skor 82</li>
            <li>✅ Sesi fokus 25 menit selesai</li>
            <li>✅ Menyelesaikan materi Persamaan Linear</li>
            <li>✅ Try Out Penalaran Umum — skor 70</li>
          </ul>
          <div className="mt-4 flex gap-2">
            <Badge tone="purple">🍯 128 Honey</Badge>
            <Badge tone="honey">⭐ Best streak 12</Badge>
          </div>
        </Card>
      </div>

      <div className="mt-8 text-center">
        <Link href="/register" className="btn-primary">
          Coba dengan data asli — Daftar gratis
        </Link>
      </div>
    </div>
  );
}
