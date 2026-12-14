'use client';

import Link from 'next/link';
import { useState } from 'react';
import { LEVELS, SD_SUBJECTS, SMA_GROUPS, UTBK_SUBTESTS, MAJORS, SUBJECT_CHAPTERS, LESSONS } from '@/lib/data/curriculum';
import { Card, Badge } from '@/components/ui';
import { Icon } from '@/components/Icon';
import { cn } from '@/lib/utils';
import type { Locale } from '@/types';
import { makeT } from '@/lib/i18n';

type Crumb = { label: string; onClick: () => void };

export function LearnWizard({ locale }: { locale: Locale }) {
  const t = makeT(locale);
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [level, setLevel] = useState<string>('');
  const [group, setGroup] = useState<string>('');
  const [subjectKey, setSubjectKey] = useState<string>(''); // e.g. 'SMP/Matematika'
  const [major, setMajor] = useState<string>('');
  const [semester, setSemester] = useState<number | null>(null);
  const [query, setQuery] = useState('');

  const crumbs: { label: string; back: () => void }[] = [{ label: t('Belajar'), back: () => setStep(1) }];
  if (step >= 2 && level) crumbs.push({ label: level, back: () => setStep(2) });
  if (step >= 3 && subjectKey) crumbs.push({ label: subjectKey.split('/')[1] ?? major, back: () => setStep(3) });

  const chapters = subjectKey ? SUBJECT_CHAPTERS[subjectKey] ?? [] : [];
  const subjectLessons = LESSONS.filter((l) => subjectKey && subjectKey.includes(l.subject) && (subjectKey.includes(l.level) || l.level === 'Mahasiswa'));

  return (
    <div>
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm">
        {crumbs.map((c, i) => (
          <span key={i} className="flex items-center gap-1.5">
            {i > 0 && <Icon name="chevron" size={13} className="rotate-180 text-body/40" />}
            <button type="button" onClick={c.back} className="font-semibold text-purple hover:underline">
              {c.label}
            </button>
          </span>
        ))}
      </nav>

      {/* STEP 1 — Jenjang */}
      {step === 1 && (
        <section className="mt-6">
          <span className="chip">Langkah 1 dari 4</span>
          <h1 className="mt-3 font-serif text-3xl font-bold">Pilih jenjang pendidikanmu</h1>
          <p className="muted mt-2">Kami akan menyesuaikan materi dengan jenjang yang kamu pilih.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {LEVELS.map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => {
                  setLevel(l);
                  setStep(2);
                  setGroup('');
                  setMajor('');
                  setSemester(null);
                }}
                className={cn('card p-6 text-left transition-all hover:-translate-y-1 hover:shadow-card', level === l && 'ring-2 ring-purple')}
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-lavender text-purple">
                  <Icon name={l === 'Mahasiswa' ? 'briefcase' : 'cap'} size={21} />
                </span>
                <h2 className="mt-3 font-serif text-xl font-bold">{l}</h2>
                <p className="muted mt-1 text-sm">
                  {l === 'SD' && 'Kelas 1–6: Matematika, B. Indonesia, IPA, dan lainnya.'}
                  {l === 'SMP' && 'Kelas 7–9: Matematika, IPA, IPS, dan bahasa.'}
                  {l === 'SMA' && 'Peminatan IPA, IPS, dan Bahasa.'}
                  {l === 'Persiapan UTBK' && 'Enam subtes UTBK: penalaran, literasi, kuantitatif.'}
                  {l === 'Mahasiswa' && '10 bidang jurusan × 8 semester.'}
                </p>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* STEP 2 — Pilih pelajaran / kelompok / jurusan */}
      {step === 2 && (
        <section className="mt-6">
          <span className="chip">Langkah 2 dari 4</span>
          <h1 className="mt-3 font-serif text-3xl font-bold">
            {level === 'Mahasiswa' ? 'Pilih jurusan & semester' : level === 'SMA' ? 'Pilih kelompok peminatan' : 'Pilih mata pelajaran'}
          </h1>

          {(level === 'SD' || level === 'SMP') && (
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {SD_SUBJECTS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setSubjectKey(`${level}/${s.id}`);
                    setStep(3);
                  }}
                  className="card p-5 text-left transition-all hover:-translate-y-1 hover:shadow-card"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-lavender text-purple">
                    <Icon name={s.icon} size={19} />
                  </span>
                  <h2 className="mt-3 font-serif text-lg font-bold">{s.id}</h2>
                  <p className="muted mt-1 text-xs">{(SUBJECT_CHAPTERS[`${level}/${s.id}`] ?? []).length} bab tersedia</p>
                </button>
              ))}
            </div>
          )}

          {level === 'SMA' && !group && (
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {SMA_GROUPS.map((g) => (
                <button key={g.group} type="button" onClick={() => setGroup(g.group)} className="card p-6 text-left transition-all hover:-translate-y-1 hover:shadow-card">
                  <h2 className="font-serif text-xl font-bold">{g.group}</h2>
                  <p className="muted mt-2 text-sm">{g.subjects.join(', ')}</p>
                </button>
              ))}
            </div>
          )}
          {level === 'SMA' && group && (
            <div className="mt-6">
              <button type="button" onClick={() => setGroup('')} className="text-sm font-bold text-purple hover:underline">
                ← Ganti kelompok
              </button>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {(SMA_GROUPS.find((g) => g.group === group)?.subjects ?? []).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setSubjectKey(`SMA/${s}`);
                      setStep(3);
                    }}
                    className="card p-5 text-left transition-all hover:-translate-y-1 hover:shadow-card"
                  >
                    <h2 className="font-serif text-lg font-bold">{s}</h2>
                    <p className="muted mt-1 text-xs">{(SUBJECT_CHAPTERS[`SMA/${s}`] ?? []).length} bab tersedia</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {level === 'Persiapan UTBK' && (
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {UTBK_SUBTESTS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setSubjectKey(`UTBK/${s}`);
                    setStep(3);
                  }}
                  className="card p-5 text-left transition-all hover:-translate-y-1 hover:shadow-card"
                >
                  <h2 className="font-serif text-lg font-bold">{s}</h2>
                  <p className="muted mt-1 text-xs">{(SUBJECT_CHAPTERS[`UTBK/${s}`] ?? []).length} bab tersedia</p>
                </button>
              ))}
            </div>
          )}

          {level === 'Mahasiswa' && !major && (
            <div className="mt-6">
              <label className="relative block">
                <span className="sr-only">Cari jurusan</span>
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t('Cari topik atau kata kunci…')}
                  className="input pl-11"
                />
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-body/40">
                  <Icon name="search" size={18} />
                </span>
              </label>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {Object.keys(MAJORS)
                  .filter((m) => m.toLowerCase().includes(query.toLowerCase()))
                  .map((m) => (
                    <button key={m} type="button" onClick={() => setMajor(m)} className="card p-5 text-left transition-all hover:-translate-y-1 hover:shadow-card">
                      <h2 className="font-serif text-lg font-bold">{m}</h2>
                      <p className="muted mt-1 text-xs">8 semester</p>
                    </button>
                  ))}
                {Object.keys(MAJORS).filter((m) => m.toLowerCase().includes(query.toLowerCase())).length === 0 && (
                  <p className="muted col-span-full text-sm">Jurusan tidak ditemukan. Coba kata kunci lain.</p>
                )}
              </div>
            </div>
          )}
          {level === 'Mahasiswa' && major && !semester && (
            <div className="mt-6">
              <button type="button" onClick={() => setMajor('')} className="text-sm font-bold text-purple hover:underline">
                ← Ganti jurusan
              </button>
              <h2 className="mt-4 font-serif text-xl font-bold">{major} — pilih semester</h2>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                  <button key={s} type="button" onClick={() => setSemester(s)} className="card p-4 text-center transition-all hover:-translate-y-1 hover:shadow-card">
                    <span className="font-serif text-lg font-bold">Semester {s}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
          {level === 'Mahasiswa' && major && semester && (
            <div className="mt-6">
              <button type="button" onClick={() => setSemester(null)} className="text-sm font-bold text-purple hover:underline">
                ← Ganti semester
              </button>
              <h2 className="mt-4 font-serif text-xl font-bold">
                {major} — Semester {semester}
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {(MAJORS[major]?.[semester - 1] ?? []).map((course) => (
                  <div key={course} className="card p-5">
                    <h3 className="font-serif text-lg font-bold">{course}</h3>
                    <p className="muted mt-1 text-xs">Mata kuliah {major} semester {semester}.</p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubjectKey('Mahasiswa/Akuntansi');
                        setStep(3);
                      }}
                      className="btn-secondary mt-3 !py-2 text-xs"
                    >
                      {t('Mulai Belajar')} →
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* STEP 3 — Daftar bab */}
      {step === 3 && subjectKey && (
        <section className="mt-6">
          <span className="chip">Langkah 3 dari 4</span>
          <h1 className="mt-3 font-serif text-3xl font-bold">{subjectKey.split('/')[1]}</h1>
          <p className="muted mt-2">Pilih bab yang ingin kamu pelajari. Pelajaran lengkap ditandai dengan label "Konten lengkap".</p>

          {subjectLessons.length > 0 && (
            <div className="mt-6">
              <h2 className="font-serif text-lg font-bold text-purple-dark">⭐ Pelajaran unggulan</h2>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                {subjectLessons.map((l) => (
                  <Link key={l.id} href={`/app/student/learn/lesson/${l.id}`} className="card block p-5 transition-all hover:-translate-y-1 hover:shadow-card">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-serif text-lg font-bold">{l.title}</h3>
                      <Badge tone="honey">Konten lengkap</Badge>
                    </div>
                    <p className="muted mt-2 text-sm line-clamp-2">{l.summary}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <h2 className="mt-8 font-serif text-lg font-bold text-purple-dark">Daftar bab</h2>
          <div className="mt-3 space-y-3">
            {chapters.map(([id, title, desc]) => {
              const lesson = subjectLessons.find((l) => title.toLowerCase().includes(l.title.split(' ').slice(0, 2).join(' ').toLowerCase()) || l.id.includes(id));
              return (
                <div key={id} className="card flex flex-wrap items-center justify-between gap-3 p-5">
                  <div>
                    <h3 className="font-serif text-lg font-bold">{title}</h3>
                    <p className="muted mt-1 text-sm">{desc}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge tone={lesson ? 'honey' : 'purple'}>{lesson ? 'Konten lengkap' : 'Ringkasan bab'}</Badge>
                    {lesson ? (
                      <Link href={`/app/student/learn/lesson/${lesson.id}`} className="btn-primary !py-2 text-xs">
                        {t('Mulai Belajar')}
                      </Link>
                    ) : (
                      <Link href={`/app/student/learn/chapter?subject=${encodeURIComponent(subjectKey)}&id=${id}`} className="btn-secondary !py-2 text-xs">
                        {t('Lihat')} bab
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
            {chapters.length === 0 && (
              <div className="card p-8 text-center">
                <p className="muted">Bab untuk mata pelajaran ini sedang disusun. Sementara, coba pelajaran unggulan di atas.</p>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
