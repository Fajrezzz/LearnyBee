import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { money, today } from '@/lib/utils';
import { makeT, type Locale } from '@/lib/i18n';
import { Card, Badge, Notice, Stat } from '@/components/ui';
import { BarChart } from '@/components/Charts';
import { Icon } from '@/components/Icon';
import type { Profile } from '@/types';

export const metadata = { title: 'Dashboard UMKM' };

export default async function UmkmDashboard() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const [profRes, ledgerRes] = await Promise.all([
    supabase.from('lb_profiles').select('*').eq('id', user.id).maybeSingle(),
    supabase.from('lb_ledger').select('*').eq('user_id', user.id).order('date', { ascending: true }),
  ]);
  const profile = profRes.data as Profile | null;
  const t = makeT(((profile?.language as Locale) ?? 'id') as Locale);
  const rows = ledgerRes.data ?? [];

  const totalIncome = rows.filter((r) => r.type === 'income').reduce((s, r) => s + r.amount, 0);
  const totalExpense = rows.filter((r) => r.type === 'expense').reduce((s, r) => s + r.amount, 0);
  const profit = totalIncome - totalExpense;
  const hasData = rows.length > 0;

  const hour = new Date().getHours();
  const greeting = hour < 11 ? 'Selamat pagi' : hour < 15 ? 'Selamat siang' : hour < 18 ? 'Selamat sore' : 'Selamat malam';
  const firstName = (profile?.full_name || 'pejuang UMKM').split(' ')[0];

  const monthKey = (d: string) => d.slice(0, 7);
  const chart: { label: string; value: number }[] = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date();
    d.setMonth(d.getMonth() - i);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    const inc = rows.filter((r) => r.type === 'income' && monthKey(r.date) === key).reduce((s, r) => s + r.amount, 0);
    const exp = rows.filter((r) => r.type === 'expense' && monthKey(r.date) === key).reduce((s, r) => s + r.amount, 0);
    chart.push({ label: d.toLocaleDateString('id-ID', { month: 'short' }), value: Math.round((inc - exp) / 1000) });
  }

  // Contoh data (hanya untuk preview visual) — dilabeli jujur
  const demoChart = [
    { label: 'Jul', value: 1200 },
    { label: 'Agu', value: 1850 },
    { label: 'Sep', value: 1600 },
    { label: 'Okt', value: 2300 },
    { label: 'Nov', value: 2100 },
    { label: 'Des', value: 2750 },
  ];

  return (
    <div>
      {/* Hero */}
      <div className="card overflow-hidden bg-gradient-to-br from-honey/25 via-white to-lavender-soft p-8">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <span className="chip">{t('Pelaku UMKM')}</span>
            <h1 className="mt-3 font-serif text-3xl font-bold md:text-4xl">
              {greeting}, {firstName}! 💼
            </h1>
            <p className="muted mt-2 max-w-lg">{t('Kelola usaha, kembangkan bisnis, raih kesuksesan.')}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/app/umkm/ledger" className="btn-primary">
                <Icon name="store" size={17} /> Buka Pembukuan
              </Link>
              <Link href="/app/umkm/ideas" className="btn-secondary">
                <Icon name="spark" size={17} /> Cari Ide Bisnis
              </Link>
            </div>
          </div>
          <img src="/brand/bee.webp" alt="Maskot LearnyBee" className="h-32 w-32 rounded-3xl shadow-card md:h-40 md:w-40" />
        </div>
      </div>

      {/* Stat */}
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <Stat label="💰 Total pemasukan" value={money(totalIncome)} hint={hasData ? 'Dari pembukuanmu' : 'Belum ada transaksi'} />
        <Stat label="🧾 Total pengeluaran" value={money(totalExpense)} hint={hasData ? 'Dari pembukuanmu' : 'Belum ada transaksi'} />
        <Stat label="📈 Keuntungan" value={money(profit)} hint="Pemasukan − Pengeluaran" />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="font-serif text-xl font-bold">Grafik Keuntungan Usahamu</h2>
          {hasData ? (
            <BarChart data={chart} className="mt-4" />
          ) : (
            <div className="mt-4 rounded-2xl bg-lavender-soft p-6 text-center">
              <p className="muted">
                Belum ada data transaksi. Mulai catat di Pembukuan untuk melihat grafik keuntungan yang sesungguhnya.
              </p>
              <Link href="/app/umkm/ledger" className="btn-primary mt-4 inline-flex">
                Catat Transaksi Pertama
              </Link>
            </div>
          )}
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl font-bold">Contoh Tampilan Grafik</h2>
            <Badge tone="honey">Contoh Tampilan</Badge>
          </div>
          <BarChart data={demoChart} className="mt-4" color="bg-honey-deep" />
          <p className="muted mt-3 text-xs">
            ⚠️ Grafik di atas adalah <strong>data ilustrasi (Contoh Tampilan)</strong> untuk menunjukkan fitur — bukan data
            usahamu. Grafik asli muncul setelah kamu mencatat transaksi di Pembukuan.
          </p>
        </Card>

        <Card>
          <h2 className="font-serif text-xl font-bold">Aktivitas Terkini</h2>
          <ul className="mt-4 space-y-3">
            {rows.slice(-5).reverse().map((r) => (
              <li key={r.id} className="flex items-start gap-2 text-sm">
                <span className={r.type === 'income' ? 'text-green-500' : 'text-red-400'}>
                  <Icon name={r.type === 'income' ? 'check' : 'chevron'} size={15} />
                </span>
                <span>
                  {r.description} — <strong>{r.type === 'income' ? '+' : '−'} {money(r.amount)}</strong>{' '}
                  <span className="muted">({r.date})</span>
                </span>
              </li>
            ))}
            {rows.length === 0 && <li className="muted text-sm">Belum ada aktivitas. Mulai dari pembukuan atau ide bisnis!</li>}
          </ul>
        </Card>

        <Card>
          <h2 className="font-serif text-xl font-bold">Akses Cepat</h2>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {[
              ['Pembukuan', '/app/umkm/ledger', '🧾'],
              ['Kalkulator HPP', '/app/umkm/hpp', '📐'],
              ['Ide Bisnis', '/app/umkm/ideas', '💡'],
              ['Tips Pemasaran', '/app/umkm/marketing', '📣'],
            ].map(([label, href, emoji]) => (
              <Link key={href} href={href} className="rounded-2xl border border-purple/15 p-4 transition-colors hover:bg-lavender-soft">
                <span className="text-2xl">{emoji}</span>
                <p className="mt-2 font-bold">{label}</p>
              </Link>
            ))}
          </div>
        </Card>
      </div>

      <div className="mt-8">
        <Notice>
          📌 {t('Data ilustrasi untuk tugas akademik.')} Angka pada bagian "Contoh Tampilan" hanya ilustrasi fitur.
        </Notice>
      </div>
    </div>
  );
}
