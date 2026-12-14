import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { SUBJECT_CHAPTERS, LESSONS } from '@/lib/data/curriculum';
import { Badge, Card, Notice } from '@/components/ui';
import { Icon } from '@/components/Icon';

export const metadata = { title: 'Detail Bab' };

export default async function ChapterPage({
  searchParams,
}: {
  searchParams: { subject?: string; id?: string };
}) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const subjectKey = searchParams.subject ?? '';
  const chapterId = searchParams.id ?? '';
  const chapter = (SUBJECT_CHAPTERS[subjectKey] ?? []).find(([id]) => id === chapterId);
  const subjectName = subjectKey.split('/')[1] ?? subjectKey;

  if (!chapter) {
    return (
      <div className="mx-auto max-w-2xl">
        <Notice tone="warn">Bab tidak ditemukan.</Notice>
        <Link href="/app/student/learn" className="btn-secondary mt-4 inline-flex">
          ← Kembali ke Belajar
        </Link>
      </div>
    );
  }
  const [, title, desc] = chapter;

  // Cari pelajaran lengkap yang relevan dengan bab ini
  const related = LESSONS.filter((l) => subjectName.toLowerCase().includes(l.subject.toLowerCase()) || l.subject.toLowerCase().includes(subjectName.toLowerCase().split(' ')[0]));

  return (
    <div className="mx-auto max-w-3xl">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm">
        <Link href="/app/student/learn" className="font-semibold text-purple hover:underline">
          Belajar
        </Link>
        <Icon name="chevron" size={13} className="rotate-180 text-body/40" />
        <span className="font-semibold text-body/70">{subjectName}</span>
        <Icon name="chevron" size={13} className="rotate-180 text-body/40" />
        <span className="font-semibold">{title}</span>
      </nav>

      <header className="mt-6">
        <Badge tone="purple">{subjectKey.replace('/', ' · ')}</Badge>
        <h1 className="mt-3 font-serif text-3xl font-bold">{title}</h1>
        <p className="muted mt-2">{desc}</p>
      </header>

      <Card className="mt-6">
        <h2 className="font-serif text-xl font-bold">Gambaran Bab</h2>
        <p className="mt-3 leading-relaxed">
          Bab ini membahas <strong>{title}</strong> pada mata pelajaran {subjectName}. Kamu akan mempelajari konsep dasar,
          contoh penerapan, dan latihan untuk mengukur pemahamanmu.
        </p>
        <ul className="mt-4 space-y-2">
          <li className="flex items-start gap-2">
            <Icon name="check" size={16} className="mt-0.5 text-purple" /> Memahami konsep inti {title.toLowerCase()}.
          </li>
          <li className="flex items-start gap-2">
            <Icon name="check" size={16} className="mt-0.5 text-purple" /> Mengerjakan contoh soal beserta pembahasannya.
          </li>
          <li className="flex items-start gap-2">
            <Icon name="check" size={16} className="mt-0.5 text-purple" /> Mengukur pemahaman lewat kuis kecil.
          </li>
        </ul>
      </Card>

      {related.length > 0 && (
        <Card className="mt-6">
          <h2 className="font-serif text-xl font-bold">Pelajaran lengkap terkait</h2>
          <div className="mt-4 space-y-3">
            {related.map((l) => (
              <Link key={l.id} href={`/app/student/learn/lesson/${l.id}`} className="block rounded-2xl border border-purple/15 p-4 transition-colors hover:bg-lavender-soft">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-serif text-lg font-bold">{l.title}</h3>
                  <Badge tone="honey">Konten lengkap</Badge>
                </div>
                <p className="muted mt-1 text-sm line-clamp-2">{l.summary}</p>
              </Link>
            ))}
          </div>
        </Card>
      )}

      <Card className="mt-6">
        <h2 className="font-serif text-xl font-bold">Belajar dengan cara lain</h2>
        <p className="muted mt-2 text-sm">
          Kamu bisa menempelkan materi {title} di Ringkas Materi untuk dibuatkan ringkasan, atau menguji pemahamanmu di
          Quiz Seru.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/app/student/summary" className="btn-primary !py-2.5 text-xs">
            Ringkas Materi
          </Link>
          <Link href="/app/student/quiz" className="btn-secondary !py-2.5 text-xs">
            {''}Buat Kuis Topik Ini
          </Link>
        </div>
      </Card>

      <div className="mt-8">
        <Link href="/app/student/learn" className="btn-secondary inline-flex !py-2 text-xs">
          ← Kembali ke daftar bab
        </Link>
      </div>
    </div>
  );
}
