'use server';

import { createClient } from '@/lib/supabase/server';
import { isValidEmail, passwordIssue } from '@/lib/utils';
import { redirect } from 'next/navigation';

export type ActionResult = { error: string | null; ok?: boolean };

function mapAuthError(message: string): string {
  const map: Record<string, string> = {
    'Invalid login credentials': 'Email atau kata sandi tidak cocok.',
    'User already registered': 'Email sudah terdaftar. Silakan masuk.',
    'Email not confirmed': 'Email belum dikonfirmasi. Cek kotak masuk emailmu.',
    'Password should be at least 6 characters': 'Kata sandi minimal 8 karakter.',
    'Signups not allowed': 'Pendaftaran sedang dinonaktifkan.',
    'Failed to fetch': 'Tidak dapat terhubung ke server. Coba lagi.',
    'Email rate limit exceeded': 'Terlalu banyak permintaan email. Coba lagi nanti.',
    'For security purposes, you can only request this after': 'Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi.',
  };
  return map[message] ?? message;
}

export async function registerAction(input: {
  name: string;
  email: string;
  password: string;
  confirm: string;
}): Promise<ActionResult> {
  const name = input.name.trim();
  const email = input.email.trim().toLowerCase();
  if (name.length < 2) return { error: 'Masukkan nama lengkap kamu.' };
  if (!isValidEmail(email)) return { error: 'Email tidak valid.' };
  const pw = passwordIssue(input.password);
  if (pw) return { error: pw };
  if (input.password !== input.confirm) return { error: 'Kata sandi tidak sama.' };

  const supabase = createClient();
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? '';
  const { data, error } = await supabase.auth.signUp({
    email,
    password: input.password,
    options: { data: { name }, emailRedirectTo: `${site}/auth/callback` },
  });
  if (error) return { error: mapAuthError(error.message) };
  if (!data.session) {
    return {
      error: null,
      ok: true,
    };
  }
  redirect('/app/select-mode?welcome=1');
}

export async function loginAction(input: {
  email: string;
  password: string;
  remember: boolean;
  next?: string;
}): Promise<ActionResult> {
  const email = input.email.trim().toLowerCase();
  if (!isValidEmail(email)) return { error: 'Email tidak valid.' };
  if (!input.password) return { error: 'Masukkan kata sandi kamu.' };

  const supabase = createClient();
  const { data, error } = await supabase.auth.signInWithPassword({ email, password: input.password });
  if (error) return { error: mapAuthError(error.message) };

  if (!input.remember && data.session) {
    // Session cookie only — signed out when the browser closes.
    const { cookies } = await import('next/headers');
    const store = cookies();
    for (const c of store.getAll()) {
      if (c.name.startsWith('sb-')) store.set(c.name, c.value, { path: '/', sameSite: 'lax' });
    }
  }
  const next = input.next?.startsWith('/app') ? input.next : '/app/select-mode';
  redirect(next);
}

export async function logoutAction(): Promise<void> {
  const supabase = createClient();
  await supabase.auth.signOut();
  redirect('/');
}

export async function forgotPasswordAction(input: { email: string }): Promise<ActionResult> {
  const email = input.email.trim().toLowerCase();
  if (!isValidEmail(email)) return { error: 'Email tidak valid.' };
  const supabase = createClient();
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? '';
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${site}/auth/callback?next=/reset-password`,
  });
  if (error) return { error: mapAuthError(error.message) };
  return { ok: true, error: null };
}

export async function resetPasswordAction(input: {
  password: string;
  confirm: string;
}): Promise<ActionResult> {
  const pw = passwordIssue(input.password);
  if (pw) return { error: pw };
  if (input.password !== input.confirm) return { error: 'Kata sandi tidak sama.' };
  const supabase = createClient();
  const { error } = await supabase.auth.updateUser({ password: input.password });
  if (error) return { error: mapAuthError(error.message) };
  redirect('/app/select-mode');
}
