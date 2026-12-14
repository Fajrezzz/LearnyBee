import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ attempts: [] });
  const { data } = await supabase
    .from('lb_tryout_attempts')
    .select('topic, score, correct, created_at')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(12);
  return NextResponse.json({ attempts: data ?? [] });
}
