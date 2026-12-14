'use server';

import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';

async function requireUser() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');
  return { supabase, uid: user.id };
}

export async function addLedgerEntry(input: {
  type: 'income' | 'expense';
  category: string;
  date: string;
  description: string;
  amount: number;
}): Promise<{ error: string | null }> {
  const { supabase, uid } = await requireUser();
  const description = input.description.trim();
  const category = input.category.trim();
  const amount = Math.round(Number(input.amount));
  if (!description) return { error: 'Deskripsi tidak boleh kosong.' };
  if (description.length > 300) return { error: 'Deskripsi maksimal 300 karakter.' };
  if (!category) return { error: 'Pilih kategori terlebih dahulu.' };
  if (!input.date || Number.isNaN(new Date(input.date).getTime())) return { error: 'Tanggal tidak valid.' };
  if (!Number.isFinite(amount) || amount <= 0) return { error: 'Nominal harus lebih dari 0.' };
  if (amount > 1_000_000_000_000) return { error: 'Nominal terlalu besar.' };
  await supabase.from('lb_ledger').insert({
    user_id: uid,
    type: input.type,
    category,
    date: input.date,
    description,
    amount,
  });
  revalidatePath('/app/umkm/ledger');
  revalidatePath('/app/umkm');
  return { error: null };
}

export async function deleteLedgerEntry(id: number): Promise<void> {
  const { supabase, uid } = await requireUser();
  await supabase.from('lb_ledger').delete().eq('id', id).eq('user_id', uid);
  revalidatePath('/app/umkm/ledger');
  revalidatePath('/app/umkm');
}

export async function toggleIdeaFavorite(ideaId: string, on: boolean): Promise<void> {
  const { supabase, uid } = await requireUser();
  if (on) {
    await supabase.from('lb_idea_favorites').upsert({ user_id: uid, idea_id: ideaId }, { onConflict: 'user_id,idea_id' });
  } else {
    await supabase.from('lb_idea_favorites').delete().eq('user_id', uid).eq('idea_id', ideaId);
  }
}
