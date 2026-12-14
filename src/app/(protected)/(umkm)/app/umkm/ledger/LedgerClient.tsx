'use client';

import { useState, useTransition } from 'react';
import { Card, Notice, Button, Field, Input, Badge, Select } from '@/components/ui';
import { addLedgerEntry, deleteLedgerEntry } from '@/lib/actions/umkm';
import { money } from '@/lib/utils';
import { BarChart } from '@/components/Charts';
import { cn } from '@/lib/utils';

export type LedgerRow = {
  id: number;
  type: 'income' | 'expense';
  category: string;
  date: string;
  description: string;
  amount: number;
};

const CATEGORIES = ['Penjualan', 'Modal', 'Bahan baku', 'Operasional', 'Gaji', 'Sewa', 'Marketing', 'Lainnya'];

export function LedgerClient({ initialRows, prefill }: { initialRows: LedgerRow[]; prefill?: { description?: string; amount?: number } }) {
  const [rows, setRows] = useState(initialRows);
  const [type, setType] = useState<'income' | 'expense'>('income');
  const [category, setCategory] = useState('Penjualan');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [description, setDescription] = useState(prefill?.description ?? '');
  const [amount, setAmount] = useState(prefill?.amount ? String(prefill.amount) : '');
  const [error, setError] = useState<string | null>(null);
  const [ok, setOk] = useState<string | null>(null);
  const [pending, start] = useTransition();

  const totalIncome = rows.filter((r) => r.type === 'income').reduce((s, r) => s + r.amount, 0);
  const totalExpense = rows.filter((r) => r.type === 'expense').reduce((s, r) => s + r.amount, 0);
  const profit = totalIncome - totalExpense;

  // Grafik per bulan (6 bulan terakhir)
  const monthKey = (d: string) => d.slice(0, 7);
  const months: { label: string; value: number }[] = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date();
    d.setMonth(d.getMonth() - i);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    const income = rows.filter((r) => r.type === 'income' && monthKey(r.date) === key).reduce((s, r) => s + r.amount, 0);
    const expense = rows.filter((r) => r.type === 'expense' && monthKey(r.date) === key).reduce((s, r) => s + r.amount, 0);
    months.push({ label: d.toLocaleDateString('id-ID', { month: 'short' }), value: Math.round((income - expense) / 1000) });
  }

  return (
    <div>
      {/* Ringkasan */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="card">
          <p className="muted text-xs font-bold uppercase tracking-wide">Total Pemasukan</p>
          <p className="mt-1 font-serif text-2xl font-bold text-green-600">{money(totalIncome)}</p>
        </div>
        <div className="card">
          <p className="muted text-xs font-bold uppercase tracking-wide">Total Pengeluaran</p>
          <p className="mt-1 font-serif text-2xl font-bold text-red-500">{money(totalExpense)}</p>
        </div>
        <div className="card">
          <p className="muted text-xs font-bold uppercase tracking-wide">Keuntungan (Pemasukan − Pengeluaran)</p>
          <p className={cn('mt-1 font-serif text-2xl font-bold', profit >= 0 ? 'text-purple' : 'text-red-500')}>{money(profit)}</p>
        </div>
      </div>

      {/* Grafik */}
      <Card className="mt-6">
        <h2 className="font-serif text-xl font-bold">Grafik Keuntungan per Bulan (ribu rupiah)</h2>
        {rows.length === 0 ? (
          <p className="muted mt-3 text-sm">Belum ada data. Catat transaksi pertamamu untuk melihat grafik.</p>
        ) : (
          <BarChart data={months} className="mt-4" />
        )}
      </Card>

      <div className="mt-6 grid gap-6 lg:grid-cols-5">
        {/* Form tambah */}
        <Card className="lg:col-span-2">
          <h2 className="font-serif text-xl font-bold">Catat transaksi</h2>
          <form
            className="mt-4 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              start(async () => {
                setError(null);
                setOk(null);
                const res = await addLedgerEntry({
                  type,
                  category,
                  date,
                  description,
                  amount: Number(amount),
                });
                if (res.error) {
                  setError(res.error);
                } else {
                  setRows(
                    [{ id: Date.now(), type, category, date, description, amount: Number(amount) }, ...rows].sort((a, b) =>
                      a.date < b.date ? 1 : -1
                    )
                  );
                  setOk('Transaksi tersimpan.');
                  setDescription('');
                  setAmount('');
                }
              });
            }}
          >
            {error && (
              <Notice tone="warn">
                <span role="alert">{error}</span>
              </Notice>
            )}
            {ok && <Notice tone="success">{ok}</Notice>}
            <Field label="Jenis">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setType('income');
                    setCategory('Penjualan');
                  }}
                  className={cn('flex-1 rounded-2xl border-2 p-3 text-sm font-bold', type === 'income' ? 'border-green-400 bg-green-50 text-green-700' : 'border-purple/15')}
                >
                  Pemasukan
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setType('expense');
                    setCategory('Bahan baku');
                  }}
                  className={cn('flex-1 rounded-2xl border-2 p-3 text-sm font-bold', type === 'expense' ? 'border-red-400 bg-red-50 text-red-600' : 'border-purple/15')}
                >
                  Pengeluaran
                </button>
              </div>
            </Field>
            <Field label="Kategori">
              <Select value={category} onChange={(e) => setCategory(e.target.value)}>
                {CATEGORIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </Select>
            </Field>
            <Field label="Tanggal">
              <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
            </Field>
            <Field label="Deskripsi">
              <Input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Misal: Jualan 20 cup kopi" required maxLength={300} />
            </Field>
            <Field label="Nominal (Rp)">
              <Input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="150000" required min={1} />
            </Field>
            <Button type="submit" loading={pending} className="w-full">
              + Simpan Transaksi
            </Button>
          </form>
        </Card>

        {/* Tabel */}
        <Card className="lg:col-span-3">
          <h2 className="font-serif text-xl font-bold">Riwayat transaksi ({rows.length})</h2>
          {rows.length === 0 ? (
            <div className="mt-6 text-center">
              <Icon name="receipt" size={36} className="mx-auto text-purple/40" />
              <p className="muted mt-3">Belum ada transaksi. Pembukuan yang rapi membantu usahamu berkembang!</p>
            </div>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b-2 border-purple/10 text-left">
                    <th className="pb-2 pr-3">Tanggal</th>
                    <th className="pb-2 pr-3">Deskripsi</th>
                    <th className="pb-2 pr-3">Kategori</th>
                    <th className="pb-2 pr-3 text-right">Nominal</th>
                    <th className="pb-2" aria-label="Aksi" />
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.id} className="border-b border-purple/5">
                      <td className="py-2.5 pr-3 whitespace-nowrap">{r.date}</td>
                      <td className="py-2.5 pr-3">{r.description}</td>
                      <td className="py-2.5 pr-3">
                        <Badge tone={r.type === 'income' ? 'green' : 'red'}>{r.category}</Badge>
                      </td>
                      <td className={cn('py-2.5 pr-3 text-right font-bold whitespace-nowrap', r.type === 'income' ? 'text-green-600' : 'text-red-500')}>
                        {r.type === 'income' ? '+' : '−'} {money(r.amount)}
                      </td>
                      <td className="py-2.5 text-right">
                        <button
                          type="button"
                          aria-label={`Hapus ${r.description}`}
                          onClick={() => {
                            setRows(rows.filter((x) => x.id !== r.id));
                            start(() => deleteLedgerEntry(r.id));
                          }}
                          className="rounded-full px-2 py-1 text-red-400 hover:bg-red-50"
                        >
                          🗑
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <p className="muted mt-4 text-xs">
            Rumus keuntungan: <strong>Keuntungan = Pemasukan − Pengeluaran</strong>. Semua data tersimpan untuk akunmu sendiri.
          </p>
        </Card>
      </div>
    </div>
  );
}

// Ikon kecil lokal supaya tidak perlu import penuh Icon (hanya untuk empty state)
function Icon({ name, size = 20, className }: { name: string; size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden>
      {name === 'receipt' && <path d="M6 2h12v20l-3-2-3 2-3-2-3 2V2zM9 7h6M9 11h6M9 15h4" strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  );
}
