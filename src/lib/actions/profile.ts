'use server';

import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import type { Mode } from '@/types';

export async function setModeAction(mode: Mode): Promise<void> {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');
  if (mode !== 'student' && mode !== 'umkm') return;
  await supabase.from('lb_profiles').update({ mode }).eq('id', user.id);
  revalidatePath('/', 'layout');
  redirect(mode === 'student' ? '/app/student' : '/app/umkm');
}

export async function clearModeAction(): Promise<void> {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');
  await supabase.from('lb_profiles').update({ mode: null }).eq('id', user.id);
  revalidatePath('/', 'layout');
  redirect('/app/select-mode');
}

export async function updateProfileAction(input: {
  full_name?: string;
  language?: string;
  target_weekly?: number;
  utbk_target?: number;
}): Promise<{ error: string | null }> {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: 'Sesi berakhir. Silakan masuk kembali.' };
  const patch: Record<string, unknown> = {};
  if (input.full_name !== undefined) {
    const n = input.full_name.trim();
    if (n.length < 2) return { error: 'Masukkan nama lengkap kamu.' };
    patch.full_name = n;
  }
  if (input.language !== undefined) patch.language = input.language;
  if (input.target_weekly !== undefined) patch.target_weekly = Math.min(7, Math.max(1, Math.round(input.target_weekly)));
  if (input.utbk_target !== undefined) patch.utbk_target = Math.min(1000, Math.max(1, Math.round(input.utbk_target)));
  const { error } = await supabase.from('lb_profiles').update(patch).eq('id', user.id);
  if (error) return { error: 'Gagal menyimpan profil. Coba lagi.' };
  revalidatePath('/', 'layout');
  return { error: null };
}

export async function deleteAccountAction(): Promise<{ error: string | null }> {
  const supabase = createClient();
  const { error } = await supabase.rpc('lb_delete_my_account');
  if (error) return { error: 'Gagal menghapus akun. Silakan coba lagi atau hubungi kontak.' };
  await supabase.auth.signOut();
  redirect('/');
}
