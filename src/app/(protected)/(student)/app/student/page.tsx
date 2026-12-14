import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { streakFromDays, money } from '@/lib/utils';
import { makeT, type Locale } from '@/lib/i18n';
import { Badge, Card, Progress, Stat } from '@/components/ui';
import { Icon } from '@/components/Icon';
import { ActivityCalendar, BarChart, Sparkline } from '@/components/Charts';
import type { Profile } from '@/types';

export const metadata = { title: 'Dashboard Pelajar' };

export default async function StudentDashboard() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const [profRes, daysRes, lessonsRes, quizRes, focusRes, tasksRes, tryoutRes] = await Promise.all([
    supabase.from('lb_profiles').select('*').eq('id', user.id).maybeSingle(),
    supabase.from('lb_activity_days').select('day').eq('user_id', user.id).order('day', { ascending: true }),
    supabase.from('lb_lesson_progress').select('*').eq('user_id', user.id),
    supabase.from('lb_quiz_results').select('*').eq('user_id', user.id).order('created_at', { ascending: false }),
    supabase.from('lb_focus_sessions').select('*').eq('user_id', user.id).eq('completed', true).order('created_at', { ascending: false }),
    supabase.from('lb_tasks').select('*').eq('user_id', user.id).order('due_date', { ascending: true }),
    supabase.from('lb_tryout_attempts').select('*').eq('user_id', user.id).order('created_at', { ascending: false }),
  ]);

  const profile = profRes.data as Profile | null;
  const t = makeT(((profile?.language as Locale) ?? 'id') as Locale);
  const days = (daysRes.data ?? []).map((d) => d.day as string);
  const lessons = lessonsRes.data ?? [];
  const quizzes = quizRes.data ?? [];
  const focus = focusRes.data ?? [];
  const tasks = (tasksRes.data ?? []) as { id: number; title: string; due_date: string | null; done: boolean }[];
  const tryouts = tryoutRes.data ?? [];

  const streak = streakFromDays(days);
  const lessonsDone = lessons.filter((l) => l.completed).length;
  const focusMinutes = focus.reduce((s, f) => s + (f.minutes ?? 0), 0);

  // Aktivitas minggu ini (Sen–Ming)
  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const now = new Date();
  const startOfWeek = new Date(now);
  const dow = (now.getDay() + 6) % 7;
  startOfWeek.setDate(now.getDate() - dow);
  const activeThisWeek = weekDays.map((label, i) => {
    const d = new Date(startOfWeek);
    d.setDate(startOfWeek.getDate() + i);
    const iso = d.toISOString().slice(0, 10);
    return { label, value: days.includes(iso) ? 1 : 0 };
  });
  const weekActiveCount = activeThisWeek.reduce((s, x) => s + x.value, 0);
  const target = profile?.target_weekly ?? 3;

  const nextTask = tasks.find((x) => !x.done && x.due_date) ?? tasks.find((x) => !x.done);

  const hour = new Date().getHours();
  const greeting = hour < 11 ? 'Selamat pagi' : hour < 15 ? 'Selamat siang' : hour < 18 ? 'Selamat sore' : 'Selamat malam';
  const firstName = (profile?.full_name || 'teman').split(' ')[0];

  const scoreHistory = quizzes.slice(0, 8).reverse().map((q, i) => ({ label: `K${i + 1}`, value: q.score }));

  return (
    <div>
      {/* Hero */}
      <div className="card overflow-hidden bg-gradient-to-br from-lavender-soft via-white to-honey/20 p-8">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <span className="chip">{t('Pelajar & Mahasiswa')}</span>
            <h1 className="mt-3 font-serif text-3xl font-bold md:text-4xl">
              {greeting}, {firstName}! 👋
            </h1>
            <p className="muted mt-2 max-w-lg">Siap untuk belajar hari ini? Lihat progresmu dan lanjutkan perjalanan belajar di LearnyBee.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/app/student/learn" className="btn-primary">
                <Icon name="book" size={17} /> {t('Mulai Belajar')}
              </Link>
              <Link href="/app/student/quiz" className="btn-secondary">
                <Icon name="quiz" size={17} /> {t('Quiz Seru')}
              </Link>
            </div>
          </div>
          <img src="/brand/bee.webp" alt="Maskot LearnyBee" className="h-32 w-32 rounded-3xl shadow-card md:h-40 md:w-40" />
        </div>
      </div>

      {/* Stat cards */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="🔥 Streak belajar" value={`${streak} hari`} hint={`Terbaik: ${profile?.best_streak ?? 0} hari`} />
        <Stat label="📚 Materi selesai" value={`${lessonsDone}`} hint="Pelajaran yang sudah kamu tuntaskan" />
        <Stat label="📝 Quiz dikerjakan" value={`${quizzes.length}`} hint={quizzes.length ? `Skor terakhir: ${quizzes[0].score}` : 'Ayo coba quiz pertamamu!'} />
        <Stat label="⏱️ Fokus terkumpul" value={`${focusMinutes} menit`} hint={`${focus.length} sesi fokus selesai`} />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {/* Skor terakhir */}
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl font-bold">Riwayat Skor Quiz</h2>
            <Link href="/app/student/progress" className="text-sm font-bold text-purple hover:underline">
              {t('Lihat')} Perkembangan →
            </Link>
          </div>
          {scoreHistory.length >= 2 ? (
            <>
              <BarChart data={scoreHistory} max={100} className="mt-4" />
              <div className="mt-3">
                <Sparkline values={scoreHistory.map((s) => s.value)} />
              </div>
            </>
          ) : (
            <div className="mt-4 rounded-2xl bg-lavender-soft p-6 text-center">
              <p className="muted">
                {quizzes.length === 0
                  ? 'Belum ada skor. Kerjakan quiz pertamamu untuk melihat grafik perkembangan!'
                  : 'Latihan dulu minimal 2 kali untuk melihat grafik.'}
              </p>
              <Link href="/app/student/quiz" className="btn-primary mt-4 inline-flex">
                {t('Mulai Sekarang')}
              </Link>
            </div>
          )}
        </Card>

        {/* Target mingguan */}
        <Card>
          <h2 className="font-serif text-xl font-bold">Target Mingguan</h2>
          <p className="muted mt-1 text-sm">Target belajar {target}x per minggu.</p>
          <Progress value={weekActiveCount} max={target} label={`${weekActiveCount}/${target} hari`} className="mt-4" />
          <BarChart data={activeThisWeek} max={1} className="mt-5 !h-24" color="bg-honey-deep" />
          <p className="muted mt-3 text-xs">Setiap aktivitas selesai (materi, quiz, game, fokus) dihitung sebagai hari belajar.</p>
        </Card>

        {/* Streak & kalender */}
        <Card>
          <h2 className="font-serif text-xl font-bold">Kalender Aktivitas</h2>
          <p className="muted mt-1 text-sm">
            🔥 {streak} hari beruntun — {t('Jaga streak belajarmu!')}
          </p>
          <div className="mt-4">
            <ActivityCalendar days={days} />
          </div>
        </Card>

        {/* Jadwal berikutnya */}
        <Card>
          <h2 className="font-serif text-xl font-bold">Jadwal Berikutnya</h2>
          {nextTask ? (
            <div className="mt-4 rounded-2xl border-2 border-dashed border-purple/25 p-4">
              <p className="font-semibold">{nextTask.title}</p>
              <p className="muted mt-1 text-sm">
                {nextTask.due_date ? `Tenggat: ${nextTask.due_date}` : 'Tanpa tenggat'}
              </p>
              <Link href="/app/student/planner" className="mt-3 inline-flex text-sm font-bold text-purple hover:underline">
                Buka Study Planner →
              </Link>
            </div>
          ) : (
            <div className="mt-4 text-center">
              <p className="muted text-sm">Belum ada jadwal. Buat rencana belajarmu di Study Planner.</p>
              <Link href="/app/student/planner" className="btn-secondary mt-4 inline-flex">
                Buat Jadwal
              </Link>
            </div>
          )}
        </Card>

        {/* Aktivitas terkini */}
        <Card>
          <h2 className="font-serif text-xl font-bold">Aktivitas Terkini</h2>
          <ul className="mt-4 space-y-3">
            {[
              ...tryouts.slice(0, 2).map((x) => `Try Out ${x.topic} — skor ${x.score}`),
              ...quizzes.slice(0, 3).map((x) => `Quiz ${x.topic} (${x.level}) — skor ${x.score}`),
              ...focus.slice(0, 2).map((x) => `Sesi fokus ${x.minutes} menit selesai`),
              ...lessons.filter((l) => l.completed).slice(-2).map((l) => `Menyelesaikan materi ${l.lesson_id}`),
            ]
              .slice(0, 6)
              .map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <span className="mt-0.5 text-purple">
                    <Icon name="check" size={15} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            {quizzes.length + tryouts.length + focus.length + lessonsDone === 0 && (
              <li className="muted text-sm">Belum ada aktivitas. Mulai dari materi pertamamu!</li>
            )}
          </ul>
          <div className="mt-4 flex flex-wrap gap-2">
            <Badge tone="purple">🍯 {profile?.honey ?? 0} Honey</Badge>
            <Badge tone="honey">⭐ Best streak {profile?.best_streak ?? 0}</Badge>
          </div>
        </Card>
      </div>
    </div>
  );
}
