'use client';

import { useEffect, useRef, useState } from 'react';
import { Button } from './ui';

const slides = [
  {
    title: 'Belajar berjenjang, dari SD sampai kuliah',
    body: 'Pilih jenjang, mata pelajaran, dan bab. Semua materi tersusun rapi dengan breadcrumb dan progres yang jelas.',
    art: '📚',
  },
  {
    title: 'Latihan, kuis, dan Try Out',
    body: 'Uji pemahamanmu dengan kuis interaktif, mini game, dan paket Try Out lengkap dengan pembahasan.',
    art: '✍️',
  },
  {
    title: 'Pantau perkembanganmu',
    body: 'Grafik skor, radar kemampuan per subtes UTBK, streak belajar, dan target mingguan — semuanya dari datamu sendiri.',
    art: '📈',
  },
  {
    title: 'Untuk pelaku UMKM',
    body: 'Pembukuan, kalkulator HPP, ide bisnis, tips pemasaran, dan 11 bab Business Academy.',
    art: '🏪',
  },
  {
    title: 'Tutor AI Bee siap membantu',
    body: 'Bertanya kapan saja dalam bahasa pilihanmu. Bee membantu belajar — bukan sekadar memberi jawaban.',
    art: '🐝',
  },
];

export function VideoTour({ label }: { label: string }) {
  const [open, setOpen] = useState(false);
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!open) return;
    setIdx(0);
    setPlaying(true);
  }, [open]);

  useEffect(() => {
    if (!open || !playing) return;
    timer.current = setInterval(() => setIdx((i) => (i + 1) % slides.length), 4200);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [open, playing]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const s = slides[idx];

  return (
    <>
      <button type="button" className="btn-secondary" onClick={() => setOpen(true)}>
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-purple text-xs text-white" aria-hidden>
          ▶
        </span>
        {label}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-purple-deep/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Tur produk LearnyBee"
          onClick={(e) => e.target === e.currentTarget && setOpen(false)}
        >
          <div className="animate-pop w-full max-w-2xl overflow-hidden rounded-big bg-white shadow-card">
            <div className="relative flex min-h-[320px] flex-col items-center justify-center gap-4 bg-gradient-to-br from-lavender-soft via-cream to-honey/30 p-10 text-center">
              <div className="text-6xl" aria-hidden>
                {s.art}
              </div>
              <h3 className="font-serif text-2xl font-bold">{s.title}</h3>
              <p className="max-w-md text-sm text-body/80">{s.body}</p>
              <div className="absolute right-4 top-4">
                <button
                  type="button"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-purple-dark shadow-soft"
                  aria-label="Tutup"
                  onClick={() => setOpen(false)}
                >
                  ✕
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between gap-4 px-6 py-4">
              <div className="flex gap-2" role="tablist" aria-label="Slide">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    role="tab"
                    aria-selected={i === idx}
                    aria-label={`Slide ${i + 1}`}
                    className={`h-2.5 rounded-full transition-all ${i === idx ? 'w-8 bg-purple' : 'w-2.5 bg-purple/25'}`}
                    onClick={() => setIdx(i)}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" onClick={() => setPlaying(!playing)} aria-label={playing ? 'Jeda' : 'Putar'}>
                  {playing ? '⏸ Jeda' : '▶ Putar'}
                </Button>
                <Button size="sm" onClick={() => setOpen(false)}>
                  Tutup
                </Button>
              </div>
            </div>
            <p className="bg-lavender-soft px-6 py-2.5 text-center text-[11px] text-body/70">
              Tur produk berbasis animasi. Video produksi akan menyusul — halaman ini tidak menampilkan video palsu.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
