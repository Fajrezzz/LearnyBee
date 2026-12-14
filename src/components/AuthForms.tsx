'use client';

import Link from 'next/link';
import { useState, useTransition } from 'react';
import { Button, Field, Input, Notice } from './ui';
import {
  forgotPasswordAction,
  loginAction,
  registerAction,
  resetPasswordAction,
  type ActionResult,
} from '@/lib/supabase/actions';
import { makeT, type Locale } from '@/lib/i18n';

function useForm(locale: Locale) {
  const t = makeT(locale);
  const [pending, start] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<string | null>(null);
  const run = (fn: () => Promise<ActionResult>, ok?: string) =>
    start(async () => {
      setError(null);
      setDone(null);
      const res = await fn();
      if (res.error) setError(res.error);
      else if (ok) setDone(ok);
    });
  return { t, pending, error, done, run, setError };
}

export function RegisterForm({ locale }: { locale: Locale }) {
  const { t, pending, error, done, run } = useForm(locale);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [confirm, setConfirm] = useState('');

  return (
    <div>
      <h1 className="font-serif text-3xl font-bold">{t('Daftar')}</h1>
      <p className="muted mt-2">Buat akun gratis dan mulai perjalanan belajarmu.</p>
      {error && (
        <div className="mt-4">
          <Notice tone="warn">
            <span role="alert">{error}</span>
          </Notice>
        </div>
      )}
      {done && (
        <div className="mt-4">
          <Notice tone="success">{done}</Notice>
        </div>
      )}
      <form
        className="mt-6 space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          run(() => registerAction({ name, email, password: pw, confirm }));
        }}
      >
        <Field label={t('Nama lengkap')}>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t('Masukkan nama lengkap kamu')}
            autoComplete="name"
            required
            minLength={2}
          />
        </Field>
        <Field label={t('Email')}>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t('Masukkan email kamu')}
            autoComplete="email"
            required
          />
        </Field>
        <Field label={t('Kata sandi')} hint="Minimal 8 karakter, huruf dan angka.">
          <Input
            type="password"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            placeholder={t('Masukkan kata sandi kamu')}
            autoComplete="new-password"
            required
            minLength={8}
          />
        </Field>
        <Field label={t('Konfirmasi kata sandi')}>
          <Input
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            placeholder={t('Ulangi kata sandi kamu')}
            autoComplete="new-password"
            required
          />
        </Field>
        <Button type="submit" loading={pending} className="w-full !py-4">
          {pending ? t('Membuat akun…') : t('Daftar')}
        </Button>
      </form>
      <p className="muted mt-6 text-center">
        {t('Sudah punya akun?')}{' '}
        <Link href="/login" className="font-bold text-purple hover:underline">
          {t('Masuk')}
        </Link>
      </p>
    </div>
  );
}

export function LoginForm({ locale, next }: { locale: Locale; next?: string }) {
  const { t, pending, error, done, run } = useForm(locale);
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [remember, setRemember] = useState(true);

  return (
    <div>
      <h1 className="font-serif text-3xl font-bold">{t('Masuk')}</h1>
      <p className="muted mt-2">Selamat datang kembali di LearnyBee.</p>
      {error && (
        <div className="mt-4">
          <Notice tone="warn">
            <span role="alert">{error}</span>
          </Notice>
        </div>
      )}
      {done && (
        <div className="mt-4">
          <Notice tone="success">{done}</Notice>
        </div>
      )}
      <form
        className="mt-6 space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          run(() => loginAction({ email, password: pw, remember, next }));
        }}
      >
        <Field label={t('Email')}>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t('Masukkan email kamu')}
            autoComplete="email"
            required
          />
        </Field>
        <Field label={t('Kata sandi')}>
          <Input
            type="password"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            placeholder={t('Masukkan kata sandi kamu')}
            autoComplete="current-password"
            required
          />
        </Field>
        <div className="flex items-center justify-between gap-3">
          <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-purple-dark">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="h-4 w-4 rounded border-purple/40 accent-purple"
            />
            {t('Ingat sesi login')}
          </label>
          <Link href="/forgot-password" className="text-sm font-bold text-purple hover:underline">
            {t('Lupa kata sandi?')}
          </Link>
        </div>
        <Button type="submit" loading={pending} className="w-full !py-4">
          {pending ? t('Memproses…') : t('Masuk')}
        </Button>
      </form>
      <p className="muted mt-6 text-center">
        {t('Belum punya akun?')}{' '}
        <Link href="/register" className="font-bold text-purple hover:underline">
          {t('Daftar')}
        </Link>
      </p>
    </div>
  );
}

export function ForgotForm({ locale }: { locale: Locale }) {
  const { t, pending, error, done, run } = useForm(locale);
  const [email, setEmail] = useState('');

  return (
    <div>
      <h1 className="font-serif text-3xl font-bold">{t('Lupa kata sandi?')}</h1>
      <p className="muted mt-2">Masukkan email akunmu. Kami akan mengirim tautan untuk mengatur ulang kata sandi.</p>
      {error && (
        <div className="mt-4">
          <Notice tone="warn">
            <span role="alert">{error}</span>
          </Notice>
        </div>
      )}
      {done && (
        <div className="mt-4">
          <Notice tone="success">{done}</Notice>
        </div>
      )}
      <form
        className="mt-6 space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          run(
            () => forgotPasswordAction({ email }),
            'Jika email terdaftar, tautan pengaturan ulang kata sandi telah dikirim. Cek kotak masuk (dan folder spam) kamu.'
          );
        }}
      >
        <Field label={t('Email')}>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t('Masukkan email kamu')}
            autoComplete="email"
            required
          />
        </Field>
        <Button type="submit" loading={pending} className="w-full !py-4">
          {pending ? t('Memproses…') : 'Kirim tautan reset'}
        </Button>
      </form>
      <p className="muted mt-6 text-center">
        <Link href="/login" className="font-bold text-purple hover:underline">
          ← {t('Kembali')} {t('Masuk')}
        </Link>
      </p>
    </div>
  );
}

export function ResetForm({ locale }: { locale: Locale }) {
  const { t, pending, error, run } = useForm(locale);
  const [pw, setPw] = useState('');
  const [confirm, setConfirm] = useState('');

  return (
    <div>
      <h1 className="font-serif text-3xl font-bold">Kata sandi baru</h1>
      <p className="muted mt-2">Buat kata sandi baru untuk akunmu.</p>
      {error && (
        <div className="mt-4">
          <Notice tone="warn">
            <span role="alert">{error}</span>
          </Notice>
        </div>
      )}
      <form
        className="mt-6 space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          run(() => resetPasswordAction({ password: pw, confirm }));
        }}
      >
        <Field label={t('Kata sandi')} hint="Minimal 8 karakter, huruf dan angka.">
          <Input
            type="password"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            placeholder={t('Masukkan kata sandi kamu')}
            autoComplete="new-password"
            required
            minLength={8}
          />
        </Field>
        <Field label={t('Konfirmasi kata sandi')}>
          <Input
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            placeholder={t('Ulangi kata sandi kamu')}
            autoComplete="new-password"
            required
          />
        </Field>
        <Button type="submit" loading={pending} className="w-full !py-4">
          {pending ? t('Memproses…') : 'Simpan kata sandi baru'}
        </Button>
      </form>
    </div>
  );
}
