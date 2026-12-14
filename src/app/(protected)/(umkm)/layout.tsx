import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

export default async function UmkmGuard({ children }: { children: React.ReactNode }) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');
  const { data } = await supabase.from('lb_profiles').select('mode').eq('id', user.id).maybeSingle();
  if (data?.mode !== 'umkm') redirect('/app/select-mode');
  return <>{children}</>;
}
