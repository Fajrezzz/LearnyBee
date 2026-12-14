import { LearnWizard } from '@/components/LearnWizard';
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import type { Locale } from '@/types';

export const metadata = { title: 'Belajar' };

export default async function LearnPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');
  const { data } = await supabase.from('lb_profiles').select('language').eq('id', user.id).maybeSingle();
  return <LearnWizard locale={((data?.language as Locale) ?? 'id') as Locale} />;
}
