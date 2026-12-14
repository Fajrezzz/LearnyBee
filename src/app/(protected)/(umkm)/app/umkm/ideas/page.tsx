import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { IdeasBrowser } from './IdeasBrowser';

export const metadata = { title: 'Ide Bisnis' };

export default async function IdeasPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');
  const { data: favs } = await supabase.from('lb_idea_favorites').select('idea_id').eq('user_id', user.id);

  return (
    <div>
      <span className="chip">Ide Bisnis</span>
      <h1 className="mt-3 font-serif text-3xl font-bold">Temukan ide usahamu</h1>
      <p className="muted mt-2">
        7 kategori ide bisnis dengan modal, tingkat kesulitan, dan panduan memulai. Dua ide unggulan memiliki detail lengkap
        (resep, cara membuat, dan tips jualan).
      </p>
      <div className="mt-8">
        <IdeasBrowser favorites={(favs ?? []).map((f) => f.idea_id as string)} />
      </div>
    </div>
  );
}
