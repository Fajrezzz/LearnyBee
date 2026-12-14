import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { ACADEMY, findChapter } from '@/lib/data/academy';
import { Card, Badge, Notice } from '@/components/ui';
import { Icon } from '@/components/Icon';
import { AcademyQuiz } from './AcademyQuiz';

export const dynamic = 'force-dynamic';

export function generateStaticParams() {
  return ACADEMY.map((c) => ({ no: String(c.no) }));
}

export async function generateMetadata({ params }: { params: { no: string } }) {
  const ch = findChapter(Number(params.no));
  return { title: ch ? `Bab ${ch.no} — ${ch.title}` : 'Business Academy' };
}

export default async function AcademyChapterPage({ params }: { params: { no: string } }) {
  const ch = findChapter(Number(params.no));
  if (!ch) notFound();

  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');
  const { data: prog } = await supabase
    .from('lb_academy_progress')
    .select('quiz_score')
    .eq('user_id', user.id)
    .eq('chapter', ch.no)
    .maybeSingle();

  return (
    <div className="mx-auto max-w-3xl">
      <nav aria-label="Breadcrumb" className="text-sm">
        <Link href="/app/academy" className="font-semibold text-purple hover:underline">
          ← Business Academy
        </Link>
      </nav>

      <header className="mt-5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="purple">Bab {ch.no}</Badge>
          <Badge tone="honey">📘 RPS — Rencana Pembelajaran Semester</Badge>
          {prog?.quiz_score !== undefined && <Badge tone="green">✅ Kuis selesai: {prog.quiz_score}</Badge>}
        </div>
        <h1 className="mt-3 font-serif text-3xl font-bold">{ch.title}</h1>
        <p className="muted mt-2">{ch.ringkasan}</p>
      </header>

      <Card className="mt-6">
        <h2 className="font-serif text-xl font-bold">Poin Utama</h2>
        <ul className="mt-4 space-y-2.5">
          {ch.poin.map((p, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-honey text-[10px] font-bold text-purple-dark">{i + 1}</span>
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </Card>

      <Card className="mt-6 border-l-4 border-l-purple">
        <Badge tone="lavender">🎓 Studi Kasus</Badge>
        <h2 className="mt-2 font-serif text-xl font-bold">{ch.studiKasus.title}</h2>
        <p className="mt-3 leading-relaxed">{ch.studiKasus.text}</p>
      </Card>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <Card>
          <Badge tone="purple">Belajar untuk Pelajar/Mahasiswa</Badge>
          <ul className="mt-4 space-y-2.5 text-sm">
            {ch.pelajar.map((x, i) => (
              <li key={i} className="flex items-start gap-2">
                <Icon name="book" size={16} className="mt-0.5 text-purple" /> {x}
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <Badge tone="honey">Terapkan di Usahamu</Badge>
          <ul className="mt-4 space-y-2.5 text-sm">
            {ch.terapkan.map((x, i) => (
              <li key={i} className="flex items-start gap-2">
                <Icon name="store" size={16} className="mt-0.5 text-honey-deep" /> {x}
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card className="mt-6">
        <h2 className="font-serif text-xl font-bold">✍️ Latihan</h2>
        <div className="mt-4 space-y-3">
          {ch.latihan.map((x, i) => (
            <details key={i} className="group rounded-2xl border border-purple/15 p-4">
              <summary className="cursor-pointer font-semibold marker:text-purple">
                {i + 1}. {x.q}
              </summary>
              <p className="muted mt-3 border-t border-purple/10 pt-3 text-sm">{x.a}</p>
            </details>
          ))}
        </div>
      </Card>

      <Card className="mt-6">
        <h2 className="font-serif text-xl font-bold">🎮 Simulasi</h2>
        <div className="mt-4 rounded-2xl bg-lavender-soft p-5">
          <h3 className="font-bold text-purple-dark">{ch.simulasi.title}</h3>
          <p className="muted mt-2 text-sm">{ch.simulasi.scenario}</p>
          <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm">
            {ch.simulasi.steps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
        </div>
      </Card>

      <AcademyQuiz chapterNo={ch.no} questions={ch.kuis} initialScore={prog?.quiz_score ?? null} />

      <div className="mt-10 flex justify-between">
        {ch.no > 1 ? (
          <Link href={`/app/academy/${ch.no - 1}`} className="btn-secondary">
            ← Bab {ch.no - 1}
          </Link>
        ) : (
          <span />
        )}
        {ch.no < ACADEMY.length ? (
          <Link href={`/app/academy/${ch.no + 1}`} className="btn-primary">
            Bab {ch.no + 1} →
          </Link>
        ) : (
          <Link href="/app/academy" className="btn-primary">
            🎉 Selesai — Kembali ke daftar
          </Link>
        )}
      </div>

      <div className="mt-8">
        <Notice>📘 Materi Business Academy disusun mengikuti struktur RPS (Rencana Pembelajaran Semester) untuk tugas akademik.</Notice>
      </div>
    </div>
  );
}
