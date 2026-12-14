import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import type { Profile } from '@/types';
import { SettingsClient } from './SettingsClient';

export const metadata = { title: 'Pengaturan' };

export default async function SettingsPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');
  const { data } = await supabase.from('lb_profiles').select('*').eq('id', user.id).maybeSingle();
  const profile = data as Profile | null;
  if (!profile) redirect('/login');

  return <SettingsClient profile={profile} email={user.email ?? ''} />;
}
