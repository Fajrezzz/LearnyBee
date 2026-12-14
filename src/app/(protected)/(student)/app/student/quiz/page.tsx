'use client';

import { useEffect, useRef, useState, useTransition } from 'react';
import { Card, Notice, Button, Field, Input, Progress } from '@/components/ui';
import { pickBankQuestions, type BankQuestion } from '@/lib/data/quiz-bank';
import { saveQuizResult } from '@/lib/actions/learn';
import { Icon } from '@/components/Icon';
import { cn } from '@/lib/utils';
import type { QuizQuestion } from '@/types';

type Stage = 'config' | 'playing' | 'result';

export default function QuizPage() {
  const [stage, setStage] = useState<Stage>('config');
  const [topic, setTopic] = useState('');
  const [material, setMaterial] = useState('');
  const [count, setCount] = useState(5);
  const [level, setLevel] = useState('SMP');
  const [difficulty, setDifficulty] = useState<'Semua' | 'Mudah' | 'Sedang' | 'Sulit'>('Semua');
  const [minutes, setMinutes] = useState(10);

  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [source, setSource] = useState<'ai' | 'bank'>('bank');
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [current, setCurrent] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pending, start] = useTransition();
  const [saved, setSaved] = useState(false);
  const [genError, setGenError] = useState<string | null>(null);
  const startRef = useRef(0);

  // Timer
  useEffect(() => {
    if (stage !== 'playing') return;
    const id = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(id);
          void submit(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage]);

  const generate = () =>
    start(async () => {
      setGenError(null);
      let qs: QuizQuestion[] | null = null;
      if (material.trim().length > 30 || topic.trim()) {
        try {
          const res = await fetch('/api/ai', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              kind: 'quiz',
              text: `Topic: ${topic || 'general school material'}\nStudent level: ${level}\nDifficulty: ${difficulty}\nNumber of questions: ${count}\n\nMaterial:\n${material || '(no material provided — create general questions on the topic)'}`,
              language: 'Bahasa Indonesia',
            }),
          });
          const data = await res.json();
          if (data.configured && data.text) {
            const match = data.text.match(/\[[\s\S]*\]/);
            const parsed = match ? JSON.parse(match[0]) : null;
            if (Array.isArray(parsed) && parsed.length >= 3) {
              qs = parsed
                .filter((q: QuizQuestion) => q && q.q && Array.isArray(q.options) && typeof q.answer === 'number')
                .slice(0, count);
              setSource('ai');
            }
          } else if (data.error) {
            setGenError(data.error);
          }
        } catch {
          setGenError('Gagal memproses permintaan AI.');
        }
      }
      if (!qs || qs.length < 3) {
        const bank = pickBankQuestions(topic, difficulty, count) as BankQuestion[];
        qs = bank;
        setSource('bank');
      }
      setQuestions(qs);
      setAnswers({});
      setCurrent(0);
      setSecondsLeft(minutes * 60);
      startRef.current = Date.now();
      setSaved(false);
      setStage('playing');
    });

  const correctCount = questions.reduce((s, q, i) => s + (answers[i] === q.answer ? 1 : 0), 0);
  const emptyCount = questions.filter((_, i) => answers[i] === undefined).length;
  const wrongCount = questions.length - correctCount - emptyCount;
  const usedSeconds = Math.round((Date.now() - startRef.current) / 1000);

  // Streak benar beruntun + bonus kecepatan
  let streak = 0;
  let best = 0;
  questions.forEach((q, i) => {
    if (answers[i] === q.answer) {
      streak += 1;
      best = Math.max(best, streak);
    } else streak = 0;
  });
  const speedBonus = Math.max(0, Math.round((minutes * 60 - usedSeconds) / 30));
  const score = Math.min(100, correctCount * 10 + Math.min(20, best * 2) + Math.min(10, speedBonus));

  const submit = (auto = false) => {
    setConfirmOpen(false);
    setStage('result');
    if (!saved) {
      setSaved(true);
      void saveQuizResult({
        topic: topic || 'Umum',
        level,
        score,
        correct: correctCount,
        wrong: wrongCount,
        empty: emptyCount,
        seconds: usedSeconds,
        honey: correctCount * 2,
      });
    }
  };

  return (
    <div className="mx-auto max-w-3xl">
      {stage === 'config' && (
        <>
          <span className="chip">Quiz Seru</span>
          <h1 className="mt-3 font-serif text-3xl font-bold">Buat kuis sesuai materimu</h1>
          <p className="muted mt-2">
            Atur topik, materi, jumlah soal, dan kesulitan. Skor dihitung dari jawaban benar + bonus kecepatan + streak benar beruntun.
          </p>

          {genError && (
            <div className="mt-4">
              <Notice tone="info">ℹ️ {genError}</Notice>
            </div>
          )}

          <Card className="mt-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Topik">
                <Input value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Misal: Persamaan Linear" />
              </Field>
              <Field label="Jenjang">
                <select value={level} onChange={(e) => setLevel(e.target.value)} className="input">
                  {['SD', 'SMP', 'SMA', 'Persiapan UTBK', 'Mahasiswa'].map((l) => (
                    <option key={l}>{l}</option>
                  ))}
                </select>
              </Field>
              <Field label="Jumlah soal">
                <select value={count} onChange={(e) => setCount(Number(e.target.value))} className="input">
                  {[5, 10, 15].map((n) => (
                    <option key={n} value={n}>
                      {n} soal
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Tingkat kesulitan">
                <select value={difficulty} onChange={(e) => setDifficulty(e.target.value as typeof difficulty)} className="input">
                  {['Semua', 'Mudah', 'Sedang', 'Sulit'].map((d) => (
                    <option key={d}>{d}</option>
                  ))}
                </select>
              </Field>
              <Field label="Timer" hint="Durasi pengerjaan.">
                <select value={minutes} onChange={(e) => setMinutes(Number(e.target.value))} className="input">
                  {[5, 10, 15, 20, 30].map((m) => (
                    <option key={m} value={m}>
                      {m} menit
                    </option>
                  ))}
                </select>
              </Field>
            </div>
            <Field label="Materi (opsional)" hint="Tempel materi agar soal dibuat dari materimu (butuh AI aktif).">
              <textarea
                value={material}
                onChange={(e) => setMaterial(e.target.value)}
                rows={5}
                placeholder="Tempel materi pelajaran di sini…"
                className="input min-h-[120px] resize-y"
              />
            </Field>
            <Button type="button" onClick={generate} loading={pending} className="mt-2">
              🚀 Mulai Quiz
            </Button>
            <p className="muted mt-3 text-xs">
              Jika AI belum dikonfigurasi, soal diambil dari <strong>Bank soal resmi LearnyBee</strong> (ditulis tim konten, bukan
              AI) dan diberi label jujur pada layar berikutnya — LearnyBee tidak akan mengaku soal dibuat oleh AI jika tidak.
            </p>
          </Card>
        </>
      )}

      {stage === 'playing' && questions.length > 0 && (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="chip">{source === 'ai' ? '✨ Dibuat oleh AI' : '📚 Bank soal resmi LearnyBee (bukan AI)'}</span>
              <h1 className="mt-2 font-serif text-2xl font-bold">{topic || 'Quiz Umum'}</h1>
            </div>
            <div className={`chip ${secondsLeft < 60 ? '!bg-red-100 !text-red-700' : ''}`}>
              ⏱️ {Math.floor(secondsLeft / 60)}:{String(secondsLeft % 60).padStart(2, '0')}
            </div>
          </div>

          <Progress value={Object.keys(answers).length} max={questions.length} label={`${Object.keys(answers).length}/${questions.length} terjawab`} className="mt-4" />

          <Card className="mt-6">
            <div className="flex items-center justify-between">
              <p className="font-bold text-purple-dark">
                Soal {current + 1} / {questions.length}
              </p>
              <div className="flex gap-1.5">
                {questions.map((_, i) => (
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

            <h2 className="mt-5 text-lg font-semibold">{questions[current].q}</h2>
            <div className="mt-4 grid gap-2.5">
              {questions[current].options.map((opt, j) => (
                <label
                  key={j}
                  className={cn(
                    'flex cursor-pointer items-center gap-3 rounded-2xl border-2 p-3.5 text-sm transition-colors',
                    answers[current] === j ? 'border-purple bg-lavender-soft font-semibold' : 'border-purple/15 hover:bg-lavender-soft'
                  )}
                >
                  <input
                    type="radio"
                    name={`quiz-${current}`}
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
              {current < questions.length - 1 ? (
                <Button type="button" onClick={() => setCurrent(current + 1)}>
                  Berikutnya →
                </Button>
              ) : (
                <Button type="button" onClick={() => setConfirmOpen(true)}>
                  Submit Jawaban
                </Button>
              )}
            </div>
          </Card>

          {confirmOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-purple-dark/50 p-4" role="dialog" aria-modal="true" aria-label="Konfirmasi submit">
              <div className="w-full max-w-md rounded-3xl bg-white p-7 shadow-card">
                <h2 className="font-serif text-xl font-bold">Yakin submit jawaban?</h2>
                <p className="muted mt-2 text-sm">
                  Masih ada {emptyCount} soal kosong. Setelah disubmit, jawaban tidak dapat diubah.
                </p>
                <div className="mt-5 flex gap-3">
                  <Button type="button" variant="secondary" onClick={() => setConfirmOpen(false)} className="flex-1">
                    Periksa lagi
                  </Button>
                  <Button type="button" onClick={() => submit()} className="flex-1">
                    Ya, submit
                  </Button>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {stage === 'result' && (
        <>
          <span className="chip">Hasil Quiz</span>
          <h1 className="mt-3 font-serif text-3xl font-bold">Kerja bagus! 🎉</h1>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="card text-center">
              <p className="muted text-xs font-bold uppercase tracking-wide">Skor</p>
              <p className="font-serif text-4xl font-bold text-purple">{score}</p>
            </div>
            <div className="card text-center">
              <p className="muted text-xs font-bold uppercase tracking-wide">Benar / Salah / Kosong</p>
              <p className="font-serif text-2xl font-bold">
                <span className="text-green-600">{correctCount}</span> / <span className="text-red-500">{wrongCount}</span> /{' '}
                <span className="text-body/50">{emptyCount}</span>
              </p>
            </div>
            <div className="card text-center">
              <p className="muted text-xs font-bold uppercase tracking-wide">Bonus</p>
              <p className="font-serif text-2xl font-bold">🔥 streak {best} · ⚡ +{Math.min(10, speedBonus)}</p>
              <p className="muted mt-1 text-xs">+{correctCount * 2} Honey 🍯</p>
            </div>
          </div>

          <Card className="mt-6">
            <h2 className="font-serif text-xl font-bold">Pembahasan</h2>
            <div className="mt-4 space-y-4">
              {questions.map((q, i) => (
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
            <Button type="button" className="mt-6" onClick={() => setStage('config')}>
              <Icon name="quiz" size={16} /> Buat Quiz Baru
            </Button>
          </Card>
        </>
      )}
    </div>
  );
}
