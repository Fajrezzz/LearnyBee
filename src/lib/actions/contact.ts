'use server';

import { createClient } from '@/lib/supabase/server';

// Form kontak publik — tersimpan di tabel lb_contact_messages (insert-only untuk anon).
export async function sendContactMessage(input: {
  name: string;
  email: string;
  message: string;
}): Promise<{ error: string | null; ok?: boolean }> {
  const name = input.name.trim();
  const email = input.email.trim();
  const message = input.message.trim();
  if (name.length < 1 || name.length > 200) return { error: 'Masukkan nama yang valid (maks 200 karakter).' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 320) return { error: 'Format email tidak valid.' };
  if (message.length < 1 || message.length > 5000) return { error: 'Pesan tidak boleh kosong (maks 5000 karakter).' };

  const supabase = createClient();
  const { error } = await supabase.from('lb_contact_messages').insert({ name, email, message });
  if (error) return { error: 'Gagal mengirim pesan. Coba lagi beberapa saat.' };
  return { error: null, ok: true };
}
