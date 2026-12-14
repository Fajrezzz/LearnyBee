import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { AppShell } from '@/components/AppShell';
import type { Locale, Profile } from '@/types';

export default async function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  let { data: profile } = await supabase
    .from('lb_profiles')
    .select('*')
    .eq('id', user.id)
    .maybeSingle();

  if (!profile) {
    // Trigger created the row; if it is missing, create it now (safety net).
    const { data: created } = await supabase
      .from('lb_profiles')
      .upsert({ id: user.id, email: user.email, full_name: (user.user_metadata?.name as string) ?? '' }, { onConflict: 'id' })
      .select('*')
      .maybeSingle();
    profile = created;
  }
  if (!profile) redirect('/login');
  const p = profile as Profile;

  return (
    <AppShell
      locale={(p.language as Locale) ?? 'id'}
      mode={p.mode ?? 'student'}
      userName={p.full_name || user.email || ''}
      honey={p.honey ?? 0}
    >
      {children}
    </AppShell>
  );
}
