import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { PlannerClient } from './PlannerClient';

export const metadata = { title: 'Study Planner' };

export default async function PlannerPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');
  const { data: tasks } = await supabase
    .from('lb_tasks')
    .select('*')
    .eq('user_id', user.id)
    .order('due_date', { ascending: true });

  return <PlannerClient initialTasks={(tasks ?? []) as never[]} />;
}
