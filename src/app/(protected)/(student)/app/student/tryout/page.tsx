'use client';

import { useEffect, useState, useTransition } from 'react';
import { Card, Notice, Button, Badge, Progress } from '@/components/ui';
import { TRYOUT_PACKAGES, type TryoutPackage } from '@/lib/data/tryout';
import { saveTryoutAttempt } from '@/lib/actions/learn';
import { Icon } from '@/components/Icon';
import { cn } from '@/lib/utils';

type Stage = 'list' | 'instructions' | 'playing' | 'result';

export default function TryoutPage() {
  const [stage, setStage] = useState<Stage>('list');
  const [pkg, setPkg] = useState<TryoutPackage | null>(null);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [current, setCurrent] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [saved, setSaved] = useState(false);
  const [, start] = useTransition();
  const [history, setHistory] = useState<{ topic: string; score: number; correct: number; created_at: string }[]>([]);

  useEffect(() => {
    void fetch('/api/tryout-history')
      .then((r) => (r.ok ? r.json() : { attempts: [] }))
      .then((d) => Array.isArray(d.attempts) && setHistory(d.attempts))
      .catch(() => undefined);
  }, [stage]);

  useEffect(() => {
    if (stage !== 'playing' || !pkg) return;
    const id = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(id);
          submit();
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage]);

  const correct = pkg ? pkg.questions.reduce((s, q, i) => s + (answers[i] === q.answer ? 1 : 0), 0) : 0;
  const empty = pkg ? pkg.questions.filter((_, i) => answers[i] === undefined).length : 0;
  const wrong = pkg ? pkg.questions.length - correct - empty : 0;
  const score = pkg ? correct * 10 : 0;

  const submit = () => {
    if (!pkg) return;
    setConfirmOpen(false);
    setStage('result');
    if (!saved) {
      setSaved(true);
      void start(() =>
        saveTryoutAttempt({
          package_id: pkg.id,
          topic: pkg.topic,
          score,
          correct,
          wrong,
          empty,
          seconds: pkg.durationMinutes * 60 - secondsLeft,
          answers,
          honey: correct * 3,
        })
      );
    }
  };

  return (
    <div className="mx-auto max-w-3xl">
      {stage === 'list' && (
        <>
          <span className="chip">Try Out</span>
          <h1 className="mt-3 font-serif text-3xl font-bold">Latihan seperti ujian sungguhan</h1>
          <p className="muted mt-2">Kerjakan paket soal dengan timer, lalu lihat hasil dan pembahasan lengkapnya.</p>

          {TRYOUT_PACKAGES.map((p) => (
            <Card key={p.id} className="mt-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <Badge tone="purple">{p.topic}</Badge>
                  <h2 className="mt-2 font-serif text-xl font-bold">{p.title}</h2>
                  <p className="muted mt-1 text-sm">
                    {p.questions.length} soal · {p.durationMinutes} menit · pembahasan lengkap
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a href="/downloads/tryout-penalaran-umum.pdf" download className="btn-secondary !py-2.5 text-xs">
                    <Icon name="download" size={15} /> Unduh PDF
                  </a>
                  <Button
                    type="button"
                    onClick={() => {
                      setPkg(p);
                      setAnswers({});
                      setCurrent(0);
                      setSecondsLeft(p.durationMinutes * 60);
                      setSaved(false);
                      setStage('instructions');
                    }}
                  >
                    Mulai Try Out
                  </Button>
                </div>
              </div>
            </Card>
          ))}

          <Card className="mt-8">
            <h2 className="font-serif text-xl font-bold">Riwayat Try Out</h2>
            {history.length === 0 ? (
              <p className="muted mt-3 text-sm">Belum ada riwayat. Kerjakan try out pertamamu!</p>
            ) : (
              <ul className="mt-4 space-y-2">
                {history.map((h, i) => (
                  <li key={i} className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-purple/15 p-4">
                    <div>
                      <p className="font-semibold">{h.topic}</p>
                      <p className="muted text-xs">{new Date(h.created_at).toLocaleString('id-ID')}</p>
                    </div>
                    <div className="flex gap-2">
                      <Badge tone="honey">Skor {h.score}</Badge>
                      <Badge tone="purple">{h.correct} benar</Badge>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </>
      )}

      {stage === 'instructions' && pkg && (
        <>
          <span className="chip">Instruksi</span>
          <h1 className="mt-3 font-serif text-2xl font-bold">{pkg.title}</h1>
          <Card className="mt-5">
            <ol className="list-decimal space-y-2.5 pl-5">
              {pkg.instructions.map((x, i) => (
                <li key={i}>{x}</li>
              ))}
            </ol>
            <Notice tone="info" className="mt-5">
              💡 Pastikan koneksi stabil dan kamu punya {pkg.durationMinutes} menit waktu fokus sebelum memulai.
            </Notice>
            <div className="mt-6 flex gap-3">
              <Button type="button" variant="secondary" onClick={() => setStage('list')}>
                ← Kembali
              </Button>
              <Button
                type="button"
                onClick={() => {
                  setSecondsLeft(pkg.durationMinutes * 60);
                  setStage('playing');
                }}
              >
                Saya siap, mulai!
              </Button>
            </div>
          </Card>
        </>
      )}

      {stage === 'playing' && pkg && (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="font-serif text-2xl font-bold">{pkg.title}</h1>
            <div className={cn('chip', secondsLeft < 60 && '!bg-red-100 !text-red-700')}>
              ⏱️ {Math.floor(secondsLeft / 60)}:{String(secondsLeft % 60).padStart(2, '0')}
            </div>
          </div>
          <Progress value={Object.keys(answers).length} max={pkg.questions.length} label={`${Object.keys(answers).length}/${pkg.questions.length} terjawab`} className="mt-4" />

          <Card className="mt-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-bold text-purple-dark">
                Soal {current + 1} / {pkg.questions.length}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {pkg.questions.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Ke soal ${i + 1}`}
                    onClick={() => setCurrent(i)}
                    className={cn(
                      'h-8 w-8 rounded-full text-xs font-bold',
                      i === current ? 'bg-purple text-white' : answers[i] !== undefined ? 'bg-honey text-purple-dark' : 'bg-lavender text-purple-dark'
                    )}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            </div>

            <h2 className="mt-5 text-lg font-semibold">{pkg.questions[current].q}</h2>
            <div className="mt-4 grid gap-2.5">
              {pkg.questions[current].options.map((opt, j) => (
                <label
                  key={j}
                  className={cn(
                    'flex cursor-pointer items-center gap-3 rounded-2xl border-2 p-3.5 text-sm transition-colors',
                    answers[current] === j ? 'border-purple bg-lavender-soft font-semibold' : 'border-purple/15 hover:bg-lavender-soft'
                  )}
                >
                  <input
                    type="radio"
                    name={`to-${current}`}
                    checked={answers[current] === j}
                    onChange={() => setAnswers({ ...answers, [current]: j })}
                    className="accent-purple"
                  />
                  <span>
                    <strong>{String.fromCharCode(65 + j)}.</strong> {opt}
                  </span>
                </label>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between">
              <Button type="button" variant="secondary" disabled={current === 0} onClick={() => setCurrent(current - 1)}>
                ← Sebelumnya
              </Button>
              {current < pkg.questions.length - 1 ? (
                <Button type="button" onClick={() => setCurrent(current + 1)}>
                  Berikutnya →
                </Button>
              ) : (
                <Button type="button" onClick={() => setConfirmOpen(true)}>
                  Submit Try Out
                </Button>
              )}
            </div>
          </Card>

          {confirmOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-purple-dark/50 p-4" role="dialog" aria-modal="true" aria-label="Konfirmasi submit">
              <div className="w-full max-w-md rounded-3xl bg-white p-7 shadow-card">
                <h2 className="font-serif text-xl font-bold">Yakin submit try out?</h2>
                <p className="muted mt-2 text-sm">Masih ada {empty} soal kosong. Setelah disubmit, jawaban tidak dapat diubah.</p>
                <div className="mt-5 flex gap-3">
                  <Button type="button" variant="secondary" onClick={() => setConfirmOpen(false)} className="flex-1">
                    Periksa lagi
                  </Button>
                  <Button type="button" onClick={submit} className="flex-1">
                    Ya, submit
                  </Button>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {stage === 'result' && pkg && (
        <>
          <span className="chip">Hasil Try Out</span>
          <h1 className="mt-3 font-serif text-3xl font-bold">{pkg.title}</h1>

          <div className="mt-6 grid gap-4 sm:grid-cols-4">
            <div className="card text-center">
              <p className="muted text-xs font-bold uppercase">Skor</p>
              <p className="font-serif text-4xl font-bold text-purple">{score}</p>
            </div>
            <div className="card text-center">
              <p className="muted text-xs font-bold uppercase">Benar</p>
              <p className="font-serif text-3xl font-bold text-green-600">{correct}</p>
            </div>
            <div className="card text-center">
              <p className="muted text-xs font-bold uppercase">Salah</p>
              <p className="font-serif text-3xl font-bold text-red-500">{wrong}</p>
            </div>
            <div className="card text-center">
              <p className="muted text-xs font-bold uppercase">Kosong</p>
              <p className="font-serif text-3xl font-bold text-body/50">{empty}</p>
            </div>
          </div>

          <Card className="mt-6">
            <h2 className="font-serif text-xl font-bold">Pembahasan</h2>
            <div className="mt-4 space-y-4">
              {pkg.questions.map((q, i) => (
                <div key={i} className={cn('rounded-2xl border-2 p-4', answers[i] === q.answer ? 'border-green-200 bg-green-50' : answers[i] === undefined ? 'border-gray-200 bg-gray-50' : 'border-red-200 bg-red-50')}>
                  <p className="font-semibold">
                    {i + 1}. {q.q}
                  </p>
                  <p className="mt-2 text-sm">
                    Jawaban kamu: <strong>{answers[i] !== undefined ? `${String.fromCharCode(65 + answers[i])}. ${q.options[answers[i]]}` : 'Tidak dijawab'}</strong>
                  </p>
                  <p className="mt-1 text-sm">
                    Kunci: <strong>{String.fromCharCode(65 + q.answer)}. {q.options[q.answer]}</strong>
                  </p>
                  <p className="muted mt-1 text-sm">{q.explain}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button type="button" onClick={() => setStage('list')}>
                Kembali ke daftar
              </Button>
              <a href="/downloads/tryout-penalaran-umum.pdf" download className="btn-secondary">
                <Icon name="download" size={16} /> Unduh PDF soal
              </a>
            </div>
          </Card>
        </>
      )}
    </div>
  );
}
