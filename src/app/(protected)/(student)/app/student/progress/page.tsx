import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { UTBK_SUBTESTS } from '@/lib/data/curriculum';
import { Card, Notice, Badge, Stat, Progress } from '@/components/ui';
import { RadarChart, Sparkline } from '@/components/Charts';
import type { Profile } from '@/types';

export const metadata = { title: 'Perkembangan UTBK' };

// Pemetaan topik latihan → subtes UTBK
const TOPIC_MAP: Record<string, string> = {
  'Penalaran Umum': 'Penalaran Umum',
  'penalaran-umum-strategi': 'Penalaran Umum',
  'Pemahaman Bacaan & Menulis': 'Pemahaman Bacaan & Menulis',
  'Pengetahuan Kuantitatif': 'Pengetahuan Kuantitatif',
  Matematika: 'Pengetahuan Kuantitatif',
  'Literasi Bahasa Indonesia': 'Literasi Bahasa Indonesia',
  'Bahasa Indonesia': 'Literasi Bahasa Indonesia',
  'Literasi Bahasa Inggris': 'Literasi Bahasa Inggris',
  'Bahasa Inggris': 'Literasi Bahasa Inggris',
  'Penalaran Matematika': 'Penalaran Matematika',
  Ekonomi: 'Penalaran Umum',
  Akuntansi: 'Pengetahuan Kuantitatif',
};

export default async function ProgressPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const [profRes, quizRes, tryoutRes] = await Promise.all([
    supabase.from('lb_profiles').select('*').eq('id', user.id).maybeSingle(),
    supabase.from('lb_quiz_results').select('*').eq('user_id', user.id).order('created_at', { ascending: true }),
    supabase.from('lb_tryout_attempts').select('*').eq('user_id', user.id).order('created_at', { ascending: true }),
  ]);
  const profile = profRes.data as Profile | null;
  const quizzes = quizRes.data ?? [];
  const tryouts = tryoutRes.data ?? [];

  const latihan = [...quizzes.map((q) => ({ topic: q.topic, score: q.score, correct: q.correct, total: q.correct + q.wrong + q.empty, seconds: q.seconds })), ...tryouts.map((x) => ({ topic: x.topic, score: x.score, correct: x.correct, total: x.correct + x.wrong + x.empty, seconds: x.seconds }))];

  // === Latihan dulu (belum cukup data) ===
  if (latihan.length < 3) {
    return (
      <div className="mx-auto max-w-2xl">
        <span className="chip">Perkembangan UTBK</span>
        <h1 className="mt-3 font-serif text-3xl font-bold">Analisis perkembanganmu</h1>
        <Card className="mt-6 text-center">
          <p className="font-serif text-6xl">🌱</p>
          <h2 className="mt-4 font-serif text-2xl font-bold">Ayo latihan dulu!</h2>
          <p className="muted mx-auto mt-2 max-w-md">
            Setelah kamu mengerjakan minimal 3 latihan (quiz atau try out), LearnyBee akan menampilkan grafik perkembangan,
            analisis kekuatan & kelemahan, serta saran belajar khusus untukmu.
          </p>
          <p className="mt-4 text-sm font-semibold text-purple">
            Progress saat ini: {latihan.length}/3 latihan
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/app/student/quiz" className="btn-primary">
              Kerjakan Quiz
            </Link>
            <Link href="/app/student/tryout" className="btn-secondary">
              Mulai Try Out
            </Link>
          </div>
        </Card>
      </div>
    );
  }

  // === Analisis penuh ===
  const bySubtest: Record<string, { correct: number; total: number }> = {};
  UTBK_SUBTESTS.forEach((s) => (bySubtest[s] = { correct: 0, total: 0 }));
  for (const l of latihan) {
    const mapped = TOPIC_MAP[l.topic] ?? 'Penalaran Umum';
    bySubtest[mapped].correct += l.correct;
    bySubtest[mapped].total += l.total;
  }
  const axes = UTBK_SUBTESTS.map((s) => ({
    label: s.split(' ').slice(0, 2).join(' '),
    value: bySubtest[s].total > 0 ? Math.round((bySubtest[s].correct / bySubtest[s].total) * 100) : 0,
    full: s,
    total: bySubtest[s].total,
  }));

  const withData = axes.filter((a) => a.total > 0);
  const strongest = withData.length ? [...withData].sort((a, b) => b.value - a.value)[0] : null;
  const weakest = withData.length ? [...withData].sort((a, b) => a.value - b.value)[0] : null;
  const overall = withData.length ? Math.round(withData.reduce((s, a) => s + a.value, 0) / withData.length) : 0;
  const avgTime = Math.round(latihan.reduce((s, l) => s + l.seconds, 0) / latihan.length);
  const scoreTrend = latihan.map((l) => l.score);
  const target = profile?.utbk_target ?? 80;

  return (
    <div className="mx-auto max-w-4xl">
      <span className="chip">Perkembangan UTBK</span>
      <h1 className="mt-3 font-serif text-3xl font-bold">Analisis perkembanganmu</h1>
      <p className="muted mt-2">Berdasarkan {latihan.length} latihan yang sudah kamu kerjakan.</p>

      <div className="mt-6">
        <Notice tone="info">
          ⚠️ Hasil analisis ini berbasis performa latihanmu di LearnyBee —{' '}
          <strong>bukan prediksi nilai UTBK sebenarnya</strong>. Gunakan sebagai bahan evaluasi belajar.
        </Notice>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Rata-rata skor" value={`${overall}%`} hint="Akurasi jawaban benar" />
        <Stat label="Total latihan" value={`${latihan.length}`} hint="Quiz + Try Out" />
        <Stat label="Rata-rata waktu" value={`${Math.floor(avgTime / 60)}m ${avgTime % 60}s`} hint="Per latihan" />
        <Stat label="Target skor UTBK" value={`${target}`} hint={`Kamu bisa ubah di Pengaturan → ${'Profil'}`} />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="font-serif text-xl font-bold">Grafik Skor</h2>
          <div className="mt-4">
            <Sparkline values={scoreTrend} />
          </div>
          <p className="muted mt-2 text-xs">Tren skor {latihan.length} latihan terakhir (urut lama → baru).</p>
        </Card>

        <Card>
          <h2 className="font-serif text-xl font-bold">Radar 6 Subtes UTBK</h2>
          <div className="mt-3">
            <RadarChart axes={axes} label="Akurasi per subtes (%)" />
          </div>
        </Card>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="font-serif text-xl font-bold">💪 Kekuatan & Kelemahan</h2>
          {strongest && weakest ? (
            <div className="mt-4 space-y-3">
              <div className="rounded-2xl bg-green-50 p-4">
                <p className="text-sm font-bold text-green-700">Kekuatanmu</p>
                <p className="mt-1">
                  <strong>{strongest.full}</strong> — akurasi {strongest.value}%
                </p>
              </div>
              <div className="rounded-2xl bg-orange-50 p-4">
                <p className="text-sm font-bold text-orange-700">Perlu dilatih</p>
                <p className="mt-1">
                  <strong>{weakest.full}</strong> — akurasi {weakest.value}%
                </p>
              </div>
            </div>
          ) : (
            <p className="muted mt-3">Belum cukup data subtes untuk analisis.</p>
          )}
          <div className="mt-4 space-y-2">
            {axes.map((a) => (
              <div key={a.full}>
                <Progress value={a.value} max={100} label={`${a.full}: ${a.value}% (${a.total} soal)`} />
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="font-serif text-xl font-bold">🎯 Saran Belajar</h2>
          <ul className="mt-4 space-y-3">
            {weakest && (
              <li className="rounded-2xl bg-lavender-soft p-4 text-sm">
                <strong>Fokus latihan {weakest.full}.</strong> Kerjakan minimal 1 quiz bertopik ini setiap hari dan baca
                pembahasannya sampai paham.
              </li>
            )}
            <li className="rounded-2xl bg-lavender-soft p-4 text-sm">
              <strong>Atur ritme.</strong> Rata-rata waktumu {Math.floor(avgTime / 60)} menit per latihan. Latih dengan timer
              supaya terbiasa dengan tekanan waktu ujian.
            </li>
            <li className="rounded-2xl bg-lavender-soft p-4 text-sm">
              <strong>Targetmu {target}.</strong> Dengan akurasi rata-rata {overall}%, tingkatkan lewat latihan soal yang
              membahas kelemahanmu dulu.
            </li>
            <li className="rounded-2xl bg-lavender-soft p-4 text-sm">
              <strong>Gunakan Tutor Bee</strong> untuk membahas soal yang salah sampai tahu mengapa jawabanmu keliru.
            </li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/app/student/quiz" className="btn-primary !py-2.5 text-xs">
              Latihan Sekarang
            </Link>
            <Link href="/app/student/tutor" className="btn-secondary !py-2.5 text-xs">
              Tanya Tutor Bee
            </Link>
          </div>
          <Badge tone="honey">Target mingguan: {profile?.target_weekly ?? 3}x belajar</Badge>
        </Card>
      </div>
    </div>
  );
}
