import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { ACADEMY } from '@/lib/data/academy';
import { Badge, Card, Progress } from '@/components/ui';
import { Icon } from '@/components/Icon';

export const metadata = { title: 'Business Academy' };

export default async function AcademyPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');
  const { data: progress } = await supabase.from('lb_academy_progress').select('*').eq('user_id', user.id);
  const doneMap = new Map((progress ?? []).map((p) => [p.chapter as number, p.quiz_score as number]));
  const doneCount = doneMap.size;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="chip">{('Business Academy')}</span>
          <h1 className="mt-3 font-serif text-3xl font-bold">Belajar bisnis dari dasar sampai praktik</h1>
        </div>
        <Badge tone="honey">📚 {doneCount}/{ACADEMY.length} bab selesai</Badge>
      </div>
      <p className="muted mt-2 max-w-2xl">
        11 bab kurikulum bisnis (label RPS) dengan studi kasus LearnyBee, materi untuk Pelajar/Mahasiswa, penerapan UMKM,
        latihan, kuis, dan simulasi.
      </p>

      <div className="mt-6">
        <Progress value={doneCount} max={ACADEMY.length} label={`Progres akademi: ${doneCount} dari ${ACADEMY.length} bab`} />
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {ACADEMY.map((ch) => {
          const score = doneMap.get(ch.no);
          return (
            <Link key={ch.no} href={`/app/academy/${ch.no}`} className="card flex flex-col transition-all hover:-translate-y-1 hover:shadow-card">
              <div className="flex items-start justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-purple font-serif text-lg font-bold text-white">
                  {ch.no}
                </span>
                {score !== undefined ? <Badge tone="green">✅ Kuis {score}</Badge> : <Badge tone="outline">RPS</Badge>}
              </div>
              <h2 className="mt-3 font-serif text-lg font-bold">{ch.title}</h2>
              <p className="muted mt-2 flex-1 text-sm line-clamp-3">{ch.ringkasan}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-purple">
                Mulai bab <Icon name="arrow" size={15} />
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
