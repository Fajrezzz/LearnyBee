'use client';

import { useEffect, useRef, useState, useTransition } from 'react';
import { Card, Notice, Button, Field, Input, Badge } from '@/components/ui';
import { saveFocusSession } from '@/lib/actions/learn';
import { cn } from '@/lib/utils';

const PRESETS = [15, 25, 45];

export default function FocusPage() {
  const [minutes, setMinutes] = useState(25);
  const [custom, setCustom] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [doneCount, setDoneCount] = useState(0);
  const [muted, setMuted] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [, start] = useTransition();
  const audioCtx = useRef<AudioContext | null>(null);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(id);
          setRunning(false);
          setDoneCount((c) => c + 1);
          void start(() => saveFocusSession({ minutes, completed: true }));
          playChime();
          setToast('🎉 Sesi fokus selesai! Aktivitas hari ini tercatat dan streak-mu aman.');
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, minutes]);

  // Suara lembut: nada ambient halus dari WebAudio (dibuat browser, bukan file musik).
  const playChime = () => {
    if (muted) return;
    try {
      audioCtx.current = audioCtx.current ?? new AudioContext();
      const ctx = audioCtx.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = 528;
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.15, ctx.currentTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.6);
      osc.connect(gain).connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 1.7);
    } catch {
      /* browser menolak audio — abaikan */
    }
  };

  const setDuration = (m: number) => {
    setMinutes(m);
    setSecondsLeft(m * 60);
    setRunning(false);
    setToast(null);
  };

  const mm = Math.floor(secondsLeft / 60);
  const ss = secondsLeft % 60;
  const progress = 1 - secondsLeft / (minutes * 60);

  return (
    <div className="mx-auto max-w-2xl">
      <span className="chip">Focus Timer</span>
      <h1 className="mt-3 font-serif text-3xl font-bold">Fokus tanpa distraksi</h1>
      <p className="muted mt-2">Pilih durasi, mulai fokus, dan jeda kapan saja. Sesi yang selesai menambah streak belajarmu.</p>

      {toast && (
        <div className="mt-5">
          <Notice tone="success">{toast}</Notice>
        </div>
      )}

      <Card className="mt-6 text-center">
        {/* Lingkaran progres */}
        <div className="relative mx-auto h-52 w-52">
          <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
            <circle cx="50" cy="50" r="44" fill="none" stroke="#F0E5FF" strokeWidth="10" />
            <circle
              cx="50"
              cy="50"
              r="44"
              fill="none"
              stroke="#8B5CC7"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={`${progress * 276.5} 276.5`}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="font-serif text-4xl font-bold tabular-nums">
              {String(mm).padStart(2, '0')}:{String(ss).padStart(2, '0')}
            </p>
            <p className="muted text-xs">{running ? 'Sedang berjalan…' : secondsLeft === 0 ? 'Selesai' : 'Siap'}</p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {PRESETS.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setDuration(m)}
              className={cn('rounded-full px-5 py-2.5 text-sm font-bold', minutes === m ? 'bg-purple text-white' : 'bg-lavender text-purple-dark')}
            >
              {m} menit
            </button>
          ))}
          <div className="flex items-center gap-1.5">
            <Input
              type="number"
              min={1}
              max={120}
              value={custom}
              onChange={(e) => setCustom(e.target.value)}
              placeholder="…"
              className="!w-20 !py-2 text-center"
              aria-label="Durasi kustom (menit)"
            />
            <button
              type="button"
              onClick={() => {
                const v = Math.min(120, Math.max(1, Number(custom) || 25));
                setDuration(v);
              }}
              className="btn-secondary !px-3 !py-2 text-xs"
            >
              Set
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {!running ? (
            <Button
              type="button"
              onClick={() => {
                if (secondsLeft === 0) setSecondsLeft(minutes * 60);
                setRunning(true);
                setToast(null);
              }}
            >
              ▶ {secondsLeft < minutes * 60 && secondsLeft > 0 ? 'Lanjutkan' : 'Mulai Fokus'}
            </Button>
          ) : (
            <Button type="button" variant="secondary" onClick={() => setRunning(false)}>
              ⏸ Jeda
            </Button>
          )}
          <Button
            type="button"
            variant="ghost"
            onClick={() => {
              setRunning(false);
              setSecondsLeft(minutes * 60);
              setToast(null);
            }}
          >
            ↺ Reset
          </Button>
          <button
            type="button"
            onClick={() => {
              setMuted(!muted);
              if (muted) playChime();
            }}
            className="btn-secondary !px-4 !py-2.5 text-sm"
            aria-pressed={muted}
          >
            {muted ? '🔇 Suara mati' : '🔊 Suara lembut'}
          </button>
        </div>

        <p className="muted mt-6 text-xs">
          Suara penanda dibuat dengan audio browser (nada lembut), bukan file musik berhak cipta. Riwayat tersimpan per akun.
        </p>
      </Card>

      <div className="mt-6 flex flex-wrap gap-2">
        <Badge tone="purple">Sesi selesai hari ini: {doneCount}</Badge>
        <Badge tone="honey">Total durasi: {doneCount * minutes} menit</Badge>
      </div>
    </div>
  );
}
