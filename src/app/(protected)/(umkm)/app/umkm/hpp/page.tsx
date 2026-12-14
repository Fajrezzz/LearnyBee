'use client';

import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Card, Notice, Button, Field, Input } from '@/components/ui';
import { findIdea } from '@/lib/data/ideas';
import { money } from '@/lib/utils';

type Row = { label: string; qty: number; price: number };

function HppCalculator() {
  const searchParams = useSearchParams();
  const idea = searchParams.get('idea') ? findIdea(searchParams.get('idea')!) : undefined;
  const pre = idea?.detail?.hppPrefill;

  const [rows, setRows] = useState<Row[]>(
    pre?.items ?? [
      { label: 'Bahan 1', qty: 1, price: 0 },
      { label: 'Bahan 2', qty: 1, price: 0 },
    ]
  );
  const [labor, setLabor] = useState(pre?.laborCost ?? 0);
  const [other, setOther] = useState(pre?.otherCost ?? 0);
  const [units, setUnits] = useState(10);
  const [margin, setMargin] = useState(pre?.suggestedMargin ?? 30);

  const materialCost = rows.reduce((s, r) => s + r.qty * r.price, 0);
  const totalCost = materialCost + labor + other;
  const hppPerUnit = units > 0 ? totalCost / units : 0;
  const suggestedPrice = hppPerUnit * (1 + margin / 100);

  return (
    <div className="mx-auto max-w-3xl">
      {idea && (
        <Notice tone="success">
          💡 Kalkulator diisi dari ide bisnis <strong>{idea.name}</strong>. Semua angka masih ilustrasi — ubah sesuai harga
          nyata di daerahmu.
        </Notice>
      )}

      <Card className="mt-6">
        <h2 className="font-serif text-xl font-bold">1. Biaya bahan (qty × harga)</h2>
        <div className="mt-4 space-y-3">
          {rows.map((r, i) => (
            <div key={i} className="flex flex-wrap items-end gap-2">
              <div className="min-w-[160px] flex-1">
                <Input
                  value={r.label}
                  onChange={(e) => setRows(rows.map((x, j) => (j === i ? { ...x, label: e.target.value } : x)))}
                  placeholder="Nama bahan"
                  aria-label={`Nama bahan ${i + 1}`}
                />
              </div>
              <div className="w-24">
                <Input
                  type="number"
                  value={r.qty}
                  min={0}
                  onChange={(e) => setRows(rows.map((x, j) => (j === i ? { ...x, qty: Number(e.target.value) } : x)))}
                  aria-label={`Jumlah bahan ${i + 1}`}
                  placeholder="Qty"
                />
              </div>
              <div className="w-32">
                <Input
                  type="number"
                  value={r.price}
                  min={0}
                  onChange={(e) => setRows(rows.map((x, j) => (j === i ? { ...x, price: Number(e.target.value) } : x)))}
                  aria-label={`Harga bahan ${i + 1}`}
                  placeholder="Harga"
                />
              </div>
              <p className="w-28 pb-2.5 text-right text-sm font-bold">{money(r.qty * r.price)}</p>
              <button
                type="button"
                onClick={() => setRows(rows.filter((_, j) => j !== i))}
                disabled={rows.length <= 1}
                aria-label={`Hapus baris ${i + 1}`}
                className="mb-2 rounded-full px-2.5 py-1.5 text-red-400 hover:bg-red-50 disabled:opacity-30"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
        <Button type="button" variant="secondary" className="mt-3 !py-2 text-xs" onClick={() => setRows([...rows, { label: '', qty: 1, price: 0 }])}>
          + Tambah bahan
        </Button>
      </Card>

      <Card className="mt-6">
        <h2 className="font-serif text-xl font-bold">2. Biaya lain & jumlah produk</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Field label="Biaya tenaga kerja (Rp)">
            <Input type="number" value={labor} min={0} onChange={(e) => setLabor(Number(e.target.value))} />
          </Field>
          <Field label="Biaya lain (kemasan, listrik, dll.)">
            <Input type="number" value={other} min={0} onChange={(e) => setOther(Number(e.target.value))} />
          </Field>
          <Field label="Jumlah produk (unit)">
            <Input type="number" value={units} min={1} onChange={(e) => setUnits(Math.max(1, Number(e.target.value)))} />
          </Field>
          <Field label="Keuntungan yang diinginkan (%)" hint="Persentase di atas HPP.">
            <Input type="number" value={margin} min={0} onChange={(e) => setMargin(Math.max(0, Number(e.target.value)))} />
          </Field>
        </div>
      </Card>

      <Card className="mt-6 bg-gradient-to-br from-lavender-soft to-white">
        <h2 className="font-serif text-xl font-bold">3. Hasil perhitungan</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl bg-white p-5 text-center shadow-soft">
            <p className="muted text-xs font-bold uppercase">Total biaya produksi</p>
            <p className="mt-1 font-serif text-xl font-bold">{money(totalCost)}</p>
          </div>
          <div className="rounded-2xl bg-white p-5 text-center shadow-soft">
            <p className="muted text-xs font-bold uppercase">HPP per produk</p>
            <p className="mt-1 font-serif text-2xl font-bold text-purple">{money(Math.round(hppPerUnit))}</p>
          </div>
          <div className="rounded-2xl bg-purple p-5 text-center text-white">
            <p className="text-xs font-bold uppercase text-white/80">Harga jual saranan</p>
            <p className="mt-1 font-serif text-2xl font-bold">{money(Math.round(suggestedPrice))}</p>
          </div>
        </div>
        <div className="mt-5 rounded-2xl border border-purple/15 bg-white p-5">
          <h3 className="font-bold text-purple-dark">📐 Rumus yang dipakai</h3>
          <ul className="muted mt-2 space-y-1 text-sm">
            <li>Total biaya = Σ (qty × harga bahan) + tenaga kerja + biaya lain</li>
            <li>HPP per produk = Total biaya ÷ jumlah produk</li>
            <li>Harga jual saranan = HPP × (1 + {margin}%)</li>
          </ul>
        </div>
        <Notice tone="info" className="mt-4">
          ⚠️ Hasil ini adalah perhitungan matematis dari angka yang kamu masukkan — <strong>bukan jaminan keuntungan</strong>.
          Harga pasar, persaingan, dan lokasi memengaruhi hasil nyata.
        </Notice>
      </Card>
    </div>
  );
}

export default function HppPage() {
  return (
    <div>
      <span className="chip">Kalkulator HPP</span>
      <h1 className="mt-3 font-serif text-3xl font-bold">Hitung Harga Pokok Penjualan</h1>
      <p className="muted mt-2">Masukkan bahan, biaya, dan jumlah produk — LearnyBee menghitung HPP dan harga jual saranan.</p>
      <Suspense>
        <HppCalculator />
      </Suspense>
    </div>
  );
}
