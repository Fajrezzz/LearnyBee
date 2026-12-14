'use client';

import { useState, useTransition } from 'react';

// Fitur "Terjemahkan Halaman / Lihat Asli" — menerjemahkan isi halaman
// memakai AI backend (butuh AI_API_KEY). Jika AI belum aktif, widget
// menampilkan pesan jujur — tanpa hasil terjemahan palsu.

const TARGETS: { code: string; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'ja', label: '日本語' },
  { code: 'ar', label: 'العربية' },
  { code: 'ms', label: 'Bahasa Melayu' },
  { code: 'ko', label: '한국어' },
];

export function TranslateWidget() {
  const [open, setOpen] = useState(false);
  const [translated, setTranslated] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  const translate = (lang: string) =>
    start(async () => {
      setError(null);
      setTranslated(null);
      const main = document.getElementById('main') ?? document.body;
      const text = (main as HTMLElement).innerText.slice(0, 8000);
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'translate',
          text,
          language: TARGETS.find((t) => t.code === lang)?.label ?? lang,
        }),
      });
      const data = await res.json();
      if (data.configured && data.text) {
        setTranslated(data.text);
      } else {
        setError(data.error ?? 'Terjemahan tidak tersedia saat ini.');
      }
    });

  return (
    <>
      {/* Tombol mengambang */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-purple px-5 py-3.5 text-sm font-bold text-white shadow-card transition-transform hover:scale-105"
      >
        🌐 {translated ? 'Lihat asli' : 'Terjemahkan halaman'}
      </button>

      {open && (
        <div className="fixed bottom-20 right-5 z-40 w-[min(92vw,420px)] rounded-3xl border-2 border-purple/15 bg-white p-5 shadow-card">
          {!translated && (
            <>
              <h3 className="font-serif text-lg font-bold">Terjemahkan halaman ini</h3>
              <p className="muted mt-1 text-xs">Pilih bahasa tujuan. Terjemahan ditampilkan oleh AI sungguhan.</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {TARGETS.map((t) => (
                  <button
                    key={t.code}
                    type="button"
                    disabled={pending}
                    onClick={() => translate(t.code)}
                    className="rounded-full bg-lavender px-4 py-2 text-xs font-bold text-purple-dark hover:bg-lavender-soft disabled:opacity-50"
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              {pending && <p className="muted mt-3 text-xs">Menerjemahkan…</p>}
              {error && (
                <p role="alert" className="mt-3 rounded-2xl bg-honey/30 p-3 text-xs">
                  ⚠️ {error}
                </p>
              )}
            </>
          )}
          {translated && (
            <>
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-lg font-bold">Hasil terjemahan</h3>
                <button
                  type="button"
                  onClick={() => setTranslated(null)}
                  className="rounded-full bg-lavender px-3 py-1.5 text-xs font-bold text-purple-dark"
                >
                  Lihat asli
                </button>
              </div>
              <div className="mt-3 max-h-[50vh] overflow-y-auto whitespace-pre-wrap rounded-2xl bg-lavender-soft/50 p-4 text-sm leading-relaxed">
                {translated}
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
}
