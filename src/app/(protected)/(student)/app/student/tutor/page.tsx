'use client';

import { useEffect, useRef, useState, useTransition } from 'react';
import { Card, Notice, Button } from '@/components/ui';
import { saveTutorMessage, clearTutorMessages } from '@/lib/actions/learn';
import { Icon } from '@/components/Icon';

type Msg = { role: 'user' | 'assistant'; content: string };

const QUICK = [
  'Jelaskan persamaan linear dengan cara sederhana.',
  'Apa beda rotasi dan revolusi Bumi?',
  'Beri aku tips belajar untuk UTBK.',
  'Bagaimana cara menghitung HPP?',
];

export default function TutorPage() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState('');
  const [pending, start] = useTransition();
  const [aiError, setAiError] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const loaded = useRef(false);

  useEffect(() => {
    if (loaded.current) return;
    loaded.current = true;
    void fetch('/api/tutor-history')
      .then((r) => (r.ok ? r.json() : { messages: [] }))
      .then((d) => Array.isArray(d.messages) && setMessages(d.messages))
      .catch(() => undefined);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, pending]);

  const send = (text: string) => {
    const content = text.trim();
    if (!content || pending) return;
    setInput('');
    setAiError(null);
    const next: Msg[] = [...messages, { role: 'user', content }];
    setMessages(next);
    start(async () => {
      void saveTutorMessage('user', content);
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'tutor',
          text: content,
          language: navigator.language.startsWith('en') ? 'English' : 'Bahasa Indonesia',
          history: messages.slice(-8),
        }),
      });
      const data = await res.json();
      if (data.configured && data.text) {
        setMessages([...next, { role: 'assistant', content: data.text }]);
        void saveTutorMessage('assistant', data.text);
      } else {
        setAiError(data.error ?? 'Tutor AI tidak dapat menjawab saat ini.');
      }
    });
  };

  return (
    <div className="mx-auto max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <span className="chip">Tutor Bee</span>
          <h1 className="mt-3 font-serif text-3xl font-bold">Belajar sambil ngobrol dengan Bee 🐝</h1>
        </div>
        <img src="/brand/bee.webp" alt="Maskot Bee" className="h-20 w-20 rounded-3xl" />
      </div>
      <p className="muted mt-2">
        Bee membantu menjelaskan konsep, memberi petunjuk, dan mendampingi belajarmu — bukan sekadar memberi jawaban.
      </p>

      <div className="mt-4">
        <Notice tone="info">
          ℹ️ Tutor Bee menggunakan AI sungguhan melalui API backend. Jika <code>AI_API_KEY</code> belum dikonfigurasi admin,
          tutor akan memberi tahu secara jujur bahwa layanan belum aktif — LearnyBee tidak menampilkan jawaban AI palsu.
        </Notice>
      </div>

      <Card className="mt-6">
        <div className="min-h-[320px] space-y-4">
          {messages.length === 0 && !aiError && (
            <div className="py-10 text-center">
              <Icon name="spark" size={36} className="mx-auto text-purple/50" />
              <p className="muted mt-3">Mulai dengan memilih pertanyaan cepat di bawah atau ketik pertanyaanmu sendiri.</p>
            </div>
          )}
          {messages.map((m, i) => (
            <div key={i} className={m.role === 'user' ? 'flex justify-end' : 'flex justify-start'}>
              <div
                className={
                  m.role === 'user'
                    ? 'max-w-[80%] rounded-3xl rounded-br-md bg-purple px-5 py-3 text-sm text-white'
                    : 'max-w-[80%] rounded-3xl rounded-bl-md bg-lavender-soft px-5 py-3 text-sm'
                }
              >
                {m.role === 'assistant' && <p className="mb-1 text-xs font-bold text-purple">🐝 Bee</p>}
                <p className="whitespace-pre-wrap leading-relaxed">{m.content}</p>
              </div>
            </div>
          ))}
          {pending && (
            <div className="flex justify-start">
              <div className="rounded-3xl rounded-bl-md bg-lavender-soft px-5 py-3 text-sm">
                <span className="inline-flex gap-1">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-purple" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-purple [animation-delay:120ms]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-purple [animation-delay:240ms]" />
                </span>
              </div>
            </div>
          )}
          {aiError && (
            <Notice tone="warn">
              <span role="alert">{aiError}</span>
            </Notice>
          )}
          <div ref={bottomRef} />
        </div>

        <form
          className="mt-4 flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Tulis pertanyaanmu…"
            className="input flex-1"
            aria-label="Pertanyaan untuk Tutor Bee"
          />
          <Button type="submit" loading={pending} disabled={!input.trim()}>
            Kirim
          </Button>
        </form>

        <div className="mt-4 flex flex-wrap gap-2">
          {QUICK.map((q) => (
            <button key={q} type="button" onClick={() => send(q)} className="rounded-full bg-lavender px-4 py-2 text-xs font-semibold text-purple-dark hover:bg-lavender-soft">
              {q}
            </button>
          ))}
          {messages.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setMessages([]);
                void clearTutorMessages();
              }}
              className="rounded-full px-4 py-2 text-xs font-semibold text-red-400 hover:bg-red-50"
            >
              🗑 Hapus riwayat chat
            </button>
          )}
        </div>
      </Card>
    </div>
  );
}
