import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { LedgerClient, type LedgerRow } from './LedgerClient';
import { findIdea } from '@/lib/data/ideas';
import { money } from '@/lib/utils';
import { Notice } from '@/components/ui';

export const metadata = { title: 'Pembukuan UMKM' };

export default async function LedgerPage({ searchParams }: { searchParams: { prefill?: string } }) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');
  const { data: rows } = await supabase
    .from('lb_ledger')
    .select('*')
    .eq('user_id', user.id)
    .order('date', { ascending: false });

  const idea = searchParams.prefill ? findIdea(searchParams.prefill) : undefined;

  return (
    <div>
      <span className="chip">Pembukuan</span>
      <h1 className="mt-3 font-serif text-3xl font-bold">Catat keuangan usahamu</h1>
      <p className="muted mt-2">Pemasukan, pengeluaran, dan keuntungan — semuanya tercatat rapi untuk akunmu.</p>

      {idea && (
        <div className="mt-5">
          <Notice tone="success">
            💡 Form sudah diisi dari ide bisnis <strong>{idea.name}</strong> (modal ilustrasi {money(idea.capital)}). Sesuaikan
            lalu simpan. Angka modal adalah ilustrasi, bukan jaminan keuntungan.
          </Notice>
        </div>
      )}

      <div className="mt-6">
        <LedgerClient
          initialRows={(rows ?? []) as LedgerRow[]}
          prefill={idea ? { description: `Modal awal usaha — ${idea.name}`, amount: idea.capital } : undefined}
        />
      </div>
    </div>
  );
}
