import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { findLesson } from '@/lib/data/curriculum';
import { Badge, Card, Notice } from '@/components/ui';
import { Icon } from '@/components/Icon';
import type { Locale } from '@/types';
import { LessonInteractive } from './LessonInteractive';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const lesson = findLesson(params.id);
  return { title: lesson ? lesson.title : 'Pelajaran' };
}

export default async function LessonPage({ params }: { params: { id: string } }) {
  const lesson = findLesson(params.id);
  if (!lesson) notFound();

  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');
  const [{ data: prof }, { data: progress }] = await Promise.all([
    supabase.from('lb_profiles').select('language').eq('id', user.id).maybeSingle(),
    supabase.from('lb_lesson_progress').select('*').eq('user_id', user.id).eq('lesson_id', lesson.id).maybeSingle(),
  ]);
  const locale = ((prof?.language as Locale) ?? 'id') as Locale;

  return (
    <div className="mx-auto max-w-4xl">
      {/* Breadcrumb & kembali */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm">
        <Link href="/app/student" className="font-semibold text-purple hover:underline">
          Dashboard
        </Link>
        <Icon name="chevron" size={13} className="rotate-180 text-body/40" />
        <Link href="/app/student/learn" className="font-semibold text-purple hover:underline">
          Belajar
        </Link>
        <Icon name="chevron" size={13} className="rotate-180 text-body/40" />
        <span className="font-semibold text-body/70">{lesson.level} · {lesson.subject}</span>
        <Icon name="chevron" size={13} className="rotate-180 text-body/40" />
        <span className="font-semibold">{lesson.title}</span>
      </nav>

      <div className="mt-4">
        <Link href="/app/student/learn" className="btn-secondary inline-flex !py-2 text-xs">
          <Icon name="chevron" size={14} /> {locale === 'id' ? 'Kembali' : 'Back'}
        </Link>
      </div>

      <header className="mt-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="purple">{lesson.level}</Badge>
          <Badge tone="honey">{lesson.subject}</Badge>
          {progress?.completed && <Badge tone="honey">✅ Selesai</Badge>}
        </div>
        <h1 className="mt-3 font-serif text-3xl font-bold md:text-4xl">{lesson.title}</h1>
        <p className="muted mt-3">{lesson.summary}</p>
      </header>

      {/* Video */}
      <Card className="mt-8">
        <h2 className="font-serif text-xl font-bold">🎥 Video Pembelajaran</h2>
        <div className="mt-4 overflow-hidden rounded-2xl bg-lavender-soft">
          <iframe
            src={lesson.videoUrl}
            title={`Video ${lesson.title}`}
            className="aspect-video w-full"
            allow="accelerometer; clipboard-write; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        </div>
        <Notice>
          ℹ️ {lesson.videoNote} Tautan video bersifat placeholder dan tidak mengarah ke video nyata.
        </Notice>
      </Card>

      {/* Ringkasan */}
      <Card className="mt-6">
        <h2 className="font-serif text-xl font-bold">Ringkasan Materi</h2>
        <ul className="mt-4 space-y-2.5">
          {lesson.summaryPoints.map((p, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-honey text-[10px] font-bold text-purple-dark">
                {i + 1}
              </span>
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </Card>

      {/* Penjelasan */}
      <Card className="mt-6">
        <h2 className="font-serif text-xl font-bold">📖 Pembahasan Langkah demi Langkah</h2>
        <div className="mt-4 space-y-3">
          {lesson.explanation.map((e, i) => (
            <p key={i} className="rounded-2xl bg-lavender-soft p-4 text-[15px] leading-relaxed">
              {e}
            </p>
          ))}
        </div>
      </Card>

      {/* Istilah penting */}
      <Card className="mt-6">
        <h2 className="font-serif text-xl font-bold">Istilah Penting</h2>
        <dl className="mt-4 grid gap-3 sm:grid-cols-2">
          {lesson.terms.map((x) => (
            <div key={x.term} className="rounded-2xl border border-purple/10 p-4">
              <dt className="font-bold text-purple-dark">{x.term}</dt>
              <dd className="muted mt-1 text-sm">{x.def}</dd>
            </div>
          ))}
        </dl>
      </Card>

      {/* Latihan soal */}
      <Card className="mt-6">
        <h2 className="font-serif text-xl font-bold">✍️ Latihan Soal</h2>
        <div className="mt-4 space-y-4">
          {lesson.exercises.map((ex, i) => (
            <details key={i} className="group rounded-2xl border border-purple/15 p-4">
              <summary className="cursor-pointer font-semibold marker:text-purple">
                {i + 1}. {ex.q}
              </summary>
              <div className="mt-3 space-y-2 border-t border-purple/10 pt-3">
                <p className="muted text-sm">💡 {ex.hint}</p>
                <p className="text-sm">
                  <strong className="text-purple-dark">Kunci:</strong> {ex.a}
                </p>
              </div>
            </details>
          ))}
        </div>
      </Card>

      {/* Kuis kecil + Tanya Bee + tandai selesai (interaktif) */}
      <LessonInteractive locale={locale} lessonId={lesson.id} quiz={lesson.quiz} beeQa={lesson.beeQa} initialDone={!!progress?.completed} />

      {/* Konten terkait */}
      <div className="mt-10 rounded-3xl bg-purple-dark p-8 text-white">
        <h2 className="font-serif text-2xl font-bold">Lanjutkan perjalanan belajarmu</h2>
        <p className="mt-2 text-white/80">Coba quiz seru untuk menguji pemahamanmu, atau rangkum materi lain dengan Ringkas Materi.</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/app/student/quiz" className="rounded-full bg-honey px-6 py-3 text-sm font-bold text-purple-dark">
            {locale === 'id' ? 'Mulai' : 'Start'} {locale === 'id' ? 'Quiz Seru' : 'Fun Quiz'}
          </Link>
          <Link href="/app/student/summary" className="rounded-full border-2 border-white/30 px-6 py-3 text-sm font-bold text-white">
            Ringkas Materi
          </Link>
        </div>
      </div>
    </div>
  );
}
