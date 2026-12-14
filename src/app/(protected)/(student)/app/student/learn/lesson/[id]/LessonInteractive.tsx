'use client';

import { useState, useTransition } from 'react';
import { Card, Notice, Button } from '@/components/ui';
import { saveLessonProgress, saveQuizResult, markActivity } from '@/lib/actions/learn';
import type { Locale, QuizQuestion } from '@/types';

export function LessonInteractive({
  locale,
  lessonId,
  quiz,
  beeQa,
  initialDone,
}: {
  locale: Locale;
  lessonId: string;
  quiz: QuizQuestion[];
  beeQa: { q: string; a: string }[];
  initialDone: boolean;
}) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [done, setDone] = useState(initialDone);
  const [openQa, setOpenQa] = useState<number | null>(null);
  const [pending, start] = useTransition();

  const correct = quiz.reduce((s, q, i) => s + (answers[i] === q.answer ? 1 : 0), 0);
  const answered = Object.keys(answers).length;
  const score = Math.round((correct / Math.max(1, quiz.length)) * 100);

  return (
    <>
      <Card className="mt-6">
        <h2 className="font-serif text-xl font-bold">🧠 Kuis Kecil</h2>
        <p className="muted mt-1 text-sm">Jawab {quiz.length} soal berikut untuk menguji pemahamanmu.</p>

        {!submitted ? (
          <div className="mt-5 space-y-6">
            {quiz.map((q, i) => (
              <fieldset key={i}>
                <legend className="font-semibold">
                  {i + 1}. {q.q}
                </legend>
                <div className="mt-3 grid gap-2">
                  {q.options.map((opt, j) => (
                    <label
                      key={j}
                      className={`flex cursor-pointer items-center gap-3 rounded-2xl border-2 p-3 text-sm transition-colors ${
                        answers[i] === j ? 'border-purple bg-lavender-soft font-semibold' : 'border-purple/15 hover:bg-lavender-soft'
                      }`}
                    >
                      <input
                        type="radio"
                        name={`q-${i}`}
                        checked={answers[i] === j}
                        onChange={() => setAnswers({ ...answers, [i]: j })}
                        className="accent-purple"
                      />
                      <span>
                        <strong>{String.fromCharCode(65 + j)}.</strong> {opt}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
            <Button
              type="button"
              loading={pending}
              disabled={answered < quiz.length}
              onClick={() =>
                start(async () => {
                  setSubmitted(true);
                  await saveQuizResult({
                    topic: lessonId,
                    level: 'lesson',
                    score,
                    correct,
                    wrong: quiz.length - correct,
                    empty: 0,
                    seconds: 0,
                    honey: correct * 2,
                  });
                })
              }
            >
              {answered < quiz.length ? `Jawab semua soal dulu (${answered}/${quiz.length})` : 'Periksa Jawaban'}
            </Button>
          </div>
        ) : (
          <div className="mt-5">
            <Notice tone={score >= 70 ? 'success' : 'warn'}>
              Skor kamu <strong>{score}</strong> — {correct} benar dari {quiz.length} soal. +{correct * 2} Honey 🍯
            </Notice>
            <div className="mt-5 space-y-4">
              {quiz.map((q, i) => (
                <div key={i} className={`rounded-2xl border-2 p-4 ${answers[i] === q.answer ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}`}>
                  <p className="font-semibold">
                    {i + 1}. {q.q}
                  </p>
                  <p className="mt-2 text-sm">
                    Jawaban kamu: <strong>{answers[i] !== undefined ? String.fromCharCode(65 + answers[i]) : '—'}</strong> · Kunci:{' '}
                    <strong>{String.fromCharCode(65 + q.answer)}</strong>
                  </p>
                  <p className="muted mt-1 text-sm">{q.explain}</p>
                </div>
              ))}
            </div>
            <Button
              type="button"
              variant="secondary"
              className="mt-4"
              onClick={() => {
                setAnswers({});
                setSubmitted(false);
              }}
            >
              Coba lagi
            </Button>
          </div>
        )}
      </Card>

      <Card className="mt-6">
        <h2 className="font-serif text-xl font-bold">🐝 Tanya Bee</h2>
        <p className="muted mt-1 text-sm">Pertanyaan yang sering muncul di materi ini:</p>
        <div className="mt-4 space-y-2">
          {beeQa.map((item, i) => (
            <div key={i} className="overflow-hidden rounded-2xl border border-purple/15">
              <button
                type="button"
                onClick={() => setOpenQa(openQa === i ? null : i)}
                aria-expanded={openQa === i}
                className="flex w-full items-center justify-between gap-3 p-4 text-left font-semibold hover:bg-lavender-soft"
              >
                {item.q}
                <span className="text-purple">{openQa === i ? '−' : '+'}</span>
              </button>
              {openQa === i && <p className="muted border-t border-purple/10 bg-lavender-soft/50 p-4 text-sm">{item.a}</p>}
            </div>
          ))}
        </div>
        <p className="muted mt-3 text-xs">
          Ingin bertanya lebih lanjut? Buka <a className="font-bold text-purple underline" href="/app/student/tutor">Tutor Bee</a> untuk
          tanya jawab dengan AI (butuh API key AI yang dikonfigurasi admin).
        </p>
      </Card>

      <form
        className="mt-6"
        action={async () => {
          await saveLessonProgress(lessonId, true, submitted ? score : null);
          await markActivity();
          setDone(true);
        }}
      >
        <Notice tone={done ? 'success' : 'info'}>
          {done ? '✅ Materi ini sudah ditandai selesai. Hebat!' : 'Tandai materi ini selesai setelah kamu belajar untuk mencatat progresmu.'}
        </Notice>
        {!done && (
          <Button type="submit" loading={pending} variant="secondary" className="mt-4">
            ✅ Tandai Materi Selesai
          </Button>
        )}
      </form>
    </>
  );
}
