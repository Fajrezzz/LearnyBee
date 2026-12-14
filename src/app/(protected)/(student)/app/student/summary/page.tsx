'use client';

import { useRef, useState, useTransition } from 'react';
import { Card, Notice, Button, Field, Input } from '@/components/ui';
import { extractTextAction } from '@/lib/actions/content';
import { Icon } from '@/components/Icon';
import { cn } from '@/lib/utils';

type Source = 'youtube' | 'file' | 'text';

export default function SummaryPage() {
  const [source, setSource] = useState<Source>('text');
  const [text, setText] = useState('');
  const [url, setUrl] = useState('');
  const [fileError, setFileError] = useState<string | null>(null);
  const [fileOk, setFileOk] = useState<string | null>(null);
  const [result, setResult] = useState<{ configured: boolean; text?: string; error?: string } | null>(null);
  const [pending, start] = useTransition();
  const [extracting, startExtract] = useTransition();
  const fileRef = useRef<HTMLInputElement>(null);

  const language = typeof navigator !== 'undefined' && navigator.language.startsWith('en') ? 'English' : 'Bahasa Indonesia';

  const build = () =>
    start(async () => {
      setResult(null);
      let payload = text.trim();
      if (source === 'youtube') {
        payload = `${url ? `Sumber video: ${url}\n` : ''}${text.trim()}`;
      }
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: 'summarize', text: payload, language }),
      });
      const data = await res.json();
      setResult(data);
    });

  const onFile = (file: File) => {
    setFileError(null);
    setFileOk(null);
    startExtract(async () => {
      const fd = new FormData();
      fd.append('file', file);
      const out = await extractTextAction(fd);
      if (out.error) {
        setFileError(out.error);
      } else {
        setText(out.text);
        setFileOk(`Teks berhasil diekstrak dari ${file.name} (${out.text.length} karakter). Periksa lalu klik "Buat Ringkasan".`);
      }
    });
  };

  return (
    <div className="mx-auto max-w-3xl">
      <span className="chip">Ringkas Materi</span>
      <h1 className="mt-3 font-serif text-3xl font-bold">Ubah materi panjang jadi ringkasan</h1>
      <p className="muted mt-2">
        Masukkan teks materi, atau unggah file PDF/TXT. LearnyBee membuat ringkasan utama, poin penting, istilah, pertanyaan latihan, dan kesimpulan.
      </p>

      <Card className="mt-6">
        {/* Tabs sumber */}
        <div role="tablist" aria-label="Sumber materi" className="flex flex-wrap gap-2">
          {(
            [
              ['text', 'Tempel Teks', 'edit'],
              ['file', 'Unggah PDF/TXT', 'upload'],
              ['youtube', 'Tautan YouTube', 'globe'],
            ] as [Source, string, 'edit' | 'upload' | 'globe'][]
          ).map(([key, label, icon]) => (
            <button
              key={key}
              role="tab"
              aria-selected={source === key}
              type="button"
              onClick={() => setSource(key)}
              className={cn('flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-colors', source === key ? 'bg-purple text-white' : 'bg-lavender text-purple-dark hover:bg-lavender-soft')}
            >
              <Icon name={icon} size={16} /> {label}
            </button>
          ))}
        </div>

        <div className="mt-6">
          {source === 'youtube' && (
            <div className="space-y-4">
              <Field label="Tautan video YouTube" hint="Tempel juga naskah/transkripnya di kolom teks di bawah.">
                <Input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://www.youtube.com/watch?v=..." />
              </Field>
              <Notice tone="info">
                ℹ️ <strong>Informasi jujur:</strong> fitur mengambil transkrip otomatis dari YouTube memerlukan integrasi layanan
                pihak ketiga yang belum aktif di platform ini. LearnyBee tidak akan berpura-pura membaca isi video. Salin-tempel
                naskah/transkrip video ke kolom teks di bawah agar ringkasan tetap akurat.
              </Notice>
            </div>
          )}

          {source === 'file' && (
            <div className="space-y-4">
              <label
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const f = e.dataTransfer.files?.[0];
                  if (f) onFile(f);
                }}
                className="flex cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed border-purple/30 bg-lavender-soft/40 p-10 text-center hover:bg-lavender-soft"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple text-white">
                  <Icon name="upload" size={24} />
                </span>
                <span className="mt-4 font-bold text-purple-dark">Klik untuk memilih file, atau seret ke sini</span>
                <span className="muted mt-1 text-sm">PDF (teks) atau TXT/MD — maksimal 2 MB</span>
                <input
                  ref={fileRef}
                  type="file"
                  accept=".pdf,.txt,.md"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) onFile(f);
                  }}
                />
              </label>
              {extracting && <p className="muted text-sm">Membaca file…</p>}
              {fileError && (
                <Notice tone="warn">
                  <span role="alert">{fileError}</span>
                </Notice>
              )}
              {fileOk && <Notice tone="success">{fileOk}</Notice>}
              <Notice>
                ℹ️ PDF berupa hasil scan/gambar tidak dapat dibaca (memerlukan OCR). Salin-tempel teksnya secara manual jika demikian.
              </Notice>
            </div>
          )}

          <Field label="Teks materi" hint={`${text.length} karakter`}>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={8}
              placeholder="Tempel teks materi, naskah video, atau hasil ekstraksi file di sini…"
              className="input min-h-[180px] resize-y"
            />
          </Field>

          <Button type="button" onClick={build} loading={pending} disabled={!text.trim() && !(source === 'youtube' && url.trim())} className="mt-2">
            ✨ Buat Ringkasan
          </Button>
        </div>
      </Card>

      {/* Hasil */}
      {result && (
        <Card className="mt-6">
          <h2 className="font-serif text-xl font-bold">Hasil Ringkasan</h2>
          {result.configured === false || result.error ? (
            <div className="mt-4">
              <Notice tone="warn">
                <span role="alert">{result.error}</span>
              </Notice>
            </div>
          ) : (
            <div className="mt-4 whitespace-pre-wrap rounded-2xl bg-lavender-soft/50 p-5 text-[15px] leading-relaxed">{result.text}</div>
          )}
        </Card>
      )}
    </div>
  );
}
