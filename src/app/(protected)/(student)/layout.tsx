import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

export default async function StudentGuard({ children }: { children: React.ReactNode }) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');
  const { data } = await supabase.from('lb_profiles').select('mode').eq('id', user.id).maybeSingle();
  // Mode isolation is enforced server-side, not only by hiding menus.
  if (data?.mode !== 'student') redirect('/app/select-mode');
  return <>{children}</>;
}
