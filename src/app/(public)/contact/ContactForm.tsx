'use client';

import { useState, useTransition } from 'react';
import { Button, Field, Input, Notice } from '@/components/ui';
import { sendContactMessage } from '@/lib/actions/contact';

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [state, setState] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [pending, start] = useTransition();

  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        start(async () => {
          setState(null);
          const res = await sendContactMessage({ name, email, message });
          if (res.error) setState({ kind: 'err', text: res.error });
          else {
            setState({ kind: 'ok', text: '✅ Pesanmu sudah terkirim dan tersimpan. Terima kasih sudah menghubungi LearnyBee!' });
            setName('');
            setEmail('');
            setMessage('');
          }
        });
      }}
    >
      {state && (
        <Notice tone={state.kind === 'ok' ? 'success' : 'warn'}>
          <span role={state.kind === 'err' ? 'alert' : 'status'}>{state.text}</span>
        </Notice>
      )}
      <Field label="Nama">
        <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nama kamu" required maxLength={200} />
      </Field>
      <Field label="Email">
        <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@contoh.com" required maxLength={320} />
      </Field>
      <Field label="Pesan">
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={6}
          placeholder="Tulis pesanmu di sini…"
          required
          maxLength={5000}
          className="input min-h-[140px] resize-y"
        />
      </Field>
      <Button type="submit" loading={pending} className="w-full">
        Kirim Pesan
      </Button>
      <p className="muted text-xs">
        Pesan yang kamu kirim akan tersimpan di sistem kami untuk ditindaklanjuti. Lihat Kebijakan Privasi untuk detail
        pengelolaan datanya.
      </p>
    </form>
  );
}
