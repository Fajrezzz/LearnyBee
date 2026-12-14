'use client';

import { useState, useTransition } from 'react';
import { Card, Button, Notice } from '@/components/ui';
import { saveAcademyQuiz } from '@/lib/actions/learn';
import { cn } from '@/lib/utils';
import type { QuizQuestion } from '@/types';

export function AcademyQuiz({
  chapterNo,
  questions,
  initialScore,
}: {
  chapterNo: number;
  questions: QuizQuestion[];
  initialScore: number | null;
}) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(initialScore !== null);
  const [score, setScore] = useState(initialScore ?? 0);
  const [pending, start] = useTransition();

  const correct = questions.reduce((s, q, i) => s + (answers[i] === q.answer ? 1 : 0), 0);
  const finalScore = Math.round((correct / Math.max(1, questions.length)) * 100);

  return (
    <Card className="mt-6">
      <h2 className="font-serif text-xl font-bold">🧠 Kuis Bab {chapterNo}</h2>
      <p className="muted mt-1 text-sm">Jawab {questions.length} soal untuk menguji pemahamanmu. Hasil tersimpan di progres akademimu.</p>

      {!submitted ? (
        <div className="mt-5 space-y-6">
          {questions.map((q, i) => (
            <fieldset key={i}>
              <legend className="font-semibold">
                {i + 1}. {q.q}
              </legend>
              <div className="mt-3 grid gap-2">
                {q.options.map((opt, j) => (
                  <label
                    key={j}
                    className={cn(
                      'flex cursor-pointer items-center gap-3 rounded-2xl border-2 p-3 text-sm transition-colors',
                      answers[i] === j ? 'border-purple bg-lavender-soft font-semibold' : 'border-purple/15 hover:bg-lavender-soft'
                    )}
                  >
                    <input
                      type="radio"
                      name={`academy-${i}`}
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
            disabled={Object.keys(answers).length < questions.length}
            onClick={() =>
              start(async () => {
                setSubmitted(true);
                setScore(finalScore);
                await saveAcademyQuiz(chapterNo, finalScore);
              })
            }
          >
            {Object.keys(answers).length < questions.length
              ? `Jawab semua soal dulu (${Object.keys(answers).length}/${questions.length})`
              : 'Periksa Jawaban'}
          </Button>
        </div>
      ) : (
        <div className="mt-5">
          <Notice tone={score >= 70 ? 'success' : 'warn'}>
            Skor kuis kamu: <strong>{score}</strong>. {score >= 70 ? 'Hebat! 🎉' : 'Pelajari lagi materinya, lalu coba ulang.'}
          </Notice>
          <div className="mt-5 space-y-4">
            {questions.map((q, i) => (
              <div key={i} className={cn('rounded-2xl border-2 p-4', answers[i] === q.answer ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50')}>
                <p className="font-semibold">
                  {i + 1}. {q.q}
                </p>
                <p className="mt-2 text-sm">
                  Kunci: <strong>{String.fromCharCode(65 + q.answer)}. {q.options[q.answer]}</strong>
                </p>
                {q.explain && <p className="muted mt-1 text-sm">{q.explain}</p>}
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
  );
}
