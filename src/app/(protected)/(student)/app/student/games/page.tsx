'use client';

import { useEffect, useState, useTransition } from 'react';
import { Card, Notice, Button, Badge } from '@/components/ui';
import { saveGameScore } from '@/lib/actions/learn';
import { Icon } from '@/components/Icon';
import { cn } from '@/lib/utils';

type Game = 'menu' | 'quick' | 'match';

const EMOJI = ['🍎', '🚀', '🐝', '🌈', '⚽', '🎵'];

export default function GamesPage() {
  const [game, setGame] = useState<Game>('menu');
  const [, start] = useTransition();
  const [lastReward, setLastReward] = useState<string | null>(null);

  const finish = (g: 'quick' | 'match', score: number, honey: number) => {
    setLastReward(`+${honey} Honey 🍯 dan aktivitas hari ini tercatat!`);
    void start(() => saveGameScore({ game: g, score, honey }));
  };

  return (
    <div className="mx-auto max-w-3xl">
      <span className="chip">Main & Belajar</span>
      <h1 className="mt-3 font-serif text-3xl font-bold">Belajar sambil bermain 🎮</h1>
      <p className="muted mt-2">
        Dua permainan edukatif: tantang refleks hitungmu di <strong>Tebak Cepat</strong> dan asah ingatan di{' '}
        <strong>Pasangkan Kartu</strong>. Semua poin berbentuk Honey virtual — tanpa pembelian dan tanpa perjudian.
      </p>

      {lastReward && (
        <div className="mt-5">
          <Notice tone="success">{lastReward}</Notice>
        </div>
      )}

      {game === 'menu' && (
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <button type="button" onClick={() => setGame('quick')} className="card p-7 text-left transition-all hover:-translate-y-1 hover:shadow-card">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple text-white">
              <Icon name="spark" size={22} />
            </span>
            <h2 className="mt-4 font-serif text-xl font-bold">Tebak Cepat</h2>
            <p className="muted mt-2 text-sm">Jawab soal hitung cepat sebelum waktu habis. Makin cepat, makin banyak poin!</p>
          </button>
          <button type="button" onClick={() => setGame('match')} className="card p-7 text-left transition-all hover:-translate-y-1 hover:shadow-card">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-honey text-purple-dark">
              <Icon name="star" size={22} />
            </span>
            <h2 className="mt-4 font-serif text-xl font-bold">Pasangkan Kartu</h2>
            <p className="muted mt-2 text-sm">Temukan pasangan kartu yang sama dengan sesedikit mungkin langkah.</p>
          </button>
        </div>
      )}

      {game === 'quick' && <QuickMath onExit={() => setGame('menu')} onFinish={finish} />}
      {game === 'match' && <MemoryMatch onExit={() => setGame('menu')} onFinish={finish} />}
    </div>
  );
}

function QuickMath({ onExit, onFinish }: { onExit: () => void; onFinish: (g: 'quick', score: number, honey: number) => void }) {
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [question, setQuestion] = useState({ text: '', answer: 0, options: [] as number[] });
  const [picked, setPicked] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(8);
  const [finished, setFinished] = useState(false);

  const makeQuestion = () => {
    const a = Math.floor(Math.random() * 12) + 1;
    const b = Math.floor(Math.random() * 12) + 1;
    const op = Math.random() > 0.5 ? '+' : '×';
    const ans = op === '+' ? a + b : a * b;
    const opts = new Set<number>([ans]);
    while (opts.size < 4) {
      const delta = Math.floor(Math.random() * 7) - 3;
      if (ans + delta > 0) opts.add(ans + delta);
    }
    setQuestion({ text: `${a} ${op} ${b} = ?`, answer: ans, options: Array.from(opts).sort(() => Math.random() - 0.5) });
    setPicked(null);
    setTimeLeft(8);
  };

  useEffect(() => {
    if (finished || round >= 8) return;
    if (round === 0 && !question.text) makeQuestion();
    const id = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(id);
          if (round >= 7) {
            setFinished(true);
            onFinish('quick', score, Math.round(score / 2));
          } else {
            setRound((r) => r + 1);
            makeQuestion();
          }
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [round, finished]);

  const pick = (val: number) => {
    if (picked !== null) return;
    setPicked(val);
    const gained = val === question.answer ? 10 + timeLeft * 2 : 0;
    const newScore = score + gained;
    setScore(newScore);
    setTimeout(() => {
      if (round >= 7) {
        setFinished(true);
        onFinish('quick', newScore, Math.round(newScore / 2));
      } else {
        setRound((r) => r + 1);
        makeQuestion();
      }
    }, 550);
  };

  return (
    <Card className="mt-8">
      <div className="flex items-center justify-between">
        <h2 className="font-serif text-xl font-bold">⚡ Tebak Cepat</h2>
        <button type="button" onClick={onExit} className="text-sm font-bold text-purple hover:underline">
          ← Keluar
        </button>
      </div>
      {finished ? (
        <div className="mt-6 text-center">
          <p className="font-serif text-4xl font-bold text-purple">{score} poin</p>
          <p className="muted mt-2">Selesai! Skormu sudah tersimpan di dashboard.</p>
          <Button type="button" className="mt-4" onClick={onExit}>
            Kembali ke menu
          </Button>
        </div>
      ) : (
        <>
          <div className="mt-3 flex items-center justify-between">
            <Badge tone="purple">Ronde {round + 1}/8</Badge>
            <Badge tone="honey">⏱️ {timeLeft}s · 🏆 {score} poin</Badge>
          </div>
          <p className="mt-8 text-center font-serif text-5xl font-bold">{question.text}</p>
          <div className="mt-8 grid grid-cols-2 gap-3">
            {question.options.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => pick(opt)}
                className={cn(
                  'rounded-2xl border-2 p-5 text-2xl font-bold transition-colors',
                  picked === null
                    ? 'border-purple/20 hover:border-purple hover:bg-lavender-soft'
                    : opt === question.answer
                      ? 'border-green-400 bg-green-50'
                      : picked === opt
                        ? 'border-red-400 bg-red-50'
                        : 'border-purple/10 opacity-50'
                )}
              >
                {opt}
              </button>
            ))}
          </div>
        </>
      )}
    </Card>
  );
}

function MemoryMatch({ onExit, onFinish }: { onExit: () => void; onFinish: (g: 'match', score: number, honey: number) => void }) {
  const [cards, setCards] = useState<{ id: number; emoji: string; flipped: boolean; matched: boolean }[]>([]);
  const [picked, setPicked] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const deck = [...EMOJI, ...EMOJI]
      .map((emoji, id) => ({ emoji, id, flipped: false, matched: false }))
      .sort(() => Math.random() - 0.5);
    setCards(deck);
  }, []);

  const flip = (idx: number) => {
    if (picked.length === 2 || cards[idx].flipped || cards[idx].matched) return;
    const next = cards.map((c, i) => (i === idx ? { ...c, flipped: true } : c));
    const sel = [...picked, idx];
    setCards(next);
    setPicked(sel);
    if (sel.length === 2) {
      setMoves((m) => m + 1);
      const [a, b] = sel;
      if (next[a].emoji === next[b].emoji) {
        const done = next.map((c, i) => (i === a || i === b ? { ...c, matched: true } : c));
        setCards(done);
        setPicked([]);
        if (done.every((c) => c.matched)) {
          const score = Math.max(10, 120 - moves * 5);
          setFinished(true);
          onFinish('match', score, Math.round(score / 3));
        }
      } else {
        setTimeout(() => {
          setCards((cs) => cs.map((c, i) => (i === a || i === b ? { ...c, flipped: false } : c)));
          setPicked([]);
        }, 700);
      }
    }
  };

  return (
    <Card className="mt-8">
      <div className="flex items-center justify-between">
        <h2 className="font-serif text-xl font-bold">🃏 Pasangkan Kartu</h2>
        <button type="button" onClick={onExit} className="text-sm font-bold text-purple hover:underline">
          ← Keluar
        </button>
      </div>
      {finished ? (
        <div className="mt-6 text-center">
          <p className="font-serif text-4xl font-bold text-purple">Selesai dalam {moves} langkah! 🎉</p>
          <Button type="button" className="mt-4" onClick={onExit}>
            Kembali ke menu
          </Button>
        </div>
      ) : (
        <>
          <p className="muted mt-2 text-sm">Temukan 6 pasangan kartu. Langkah: {moves}</p>
          <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-4">
            {cards.map((c, i) => (
              <button
                key={c.id}
                type="button"
                onClick={() => flip(i)}
                aria-label={c.flipped || c.matched ? `Kartu ${c.emoji}` : 'Kartu tertutup'}
                className={cn(
                  'aspect-square rounded-2xl border-2 text-4xl transition-all',
                  c.matched
                    ? 'border-green-300 bg-green-50'
                    : c.flipped
                      ? 'border-purple bg-lavender-soft'
                      : 'border-purple/20 bg-purple hover:scale-[1.03]'
                )}
              >
                {c.flipped || c.matched ? c.emoji : ''}
              </button>
            ))}
          </div>
        </>
      )}
    </Card>
  );
}
