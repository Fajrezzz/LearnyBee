import Link from 'next/link';
import type { Metadata } from 'next';
import { Card, Badge, Stat, Notice } from '@/components/ui';
import { BarChart } from '@/components/Charts';

export const metadata: Metadata = { title: 'Preview Dashboard UMKM — Contoh Tampilan' };

export default function UmkmPreview() {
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
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Badge tone="honey">💼 Pelaku UMKM</Badge>
          <h1 className="mt-3 font-serif text-3xl font-bold">Dashboard UMKM</h1>
        </div>
        <Badge tone="honey">Contoh Tampilan</Badge>
      </div>

      <div className="card mt-6 overflow-hidden bg-gradient-to-br from-honey/25 via-white to-lavender-soft p-8">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-2xl font-bold">Selamat pagi, Pebisnis! 💼</h2>
            <p className="muted mt-2 max-w-md">Kelola usaha, kembangkan bisnis, raih kesuksesan.</p>
            <div className="mt-4 flex gap-3">
              <span className="btn-primary pointer-events-none opacity-80">🧾 Buka Pembukuan</span>
              <span className="btn-secondary pointer-events-none opacity-80">💡 Cari Ide Bisnis</span>
            </div>
          </div>
          <img src="/brand/bee.webp" alt="Maskot LearnyBee" className="h-32 w-32 rounded-3xl shadow-card" />
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <Stat label="💰 Total pemasukan" value="Rp 12.450.000" hint="Bulan ini" />
        <Stat label="🧾 Total pengeluaran" value="Rp 8.300.000" hint="Bulan ini" />
        <Stat label="📈 Keuntungan" value="Rp 4.150.000" hint="Pemasukan − Pengeluaran" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card>
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl font-bold">Grafik Keuntungan</h2>
            <Badge tone="honey">Contoh Tampilan</Badge>
          </div>
          <BarChart data={demoChart} className="mt-4" color="bg-honey-deep" />
          <p className="muted mt-3 text-xs">Nilai dalam ribuan rupiah.</p>
        </Card>

        <Card>
          <h2 className="font-serif text-xl font-bold">Aktivitas Terkini</h2>
          <ul className="muted mt-4 space-y-2.5 text-sm">
            <li>🟢 + Rp 450.000 — Penjualan 30 cup es kopi</li>
            <li>🔴 − Rp 120.000 — Beli bahan baku</li>
            <li>🟢 + Rp 300.000 — Pesanan kantor</li>
            <li>🔴 − Rp 85.000 — Biaya kemasan</li>
          </ul>
        </Card>

        <Card>
          <h2 className="font-serif text-xl font-bold">Akses Cepat</h2>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {[
              ['Pembukuan', '🧾'],
              ['Kalkulator HPP', '📐'],
              ['Ide Bisnis', '💡'],
              ['Tips Pemasaran', '📣'],
            ].map(([label, emoji]) => (
              <div key={label} className="rounded-2xl border border-purple/15 p-4">
                <span className="text-2xl">{emoji}</span>
                <p className="mt-2 font-bold">{label}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="font-serif text-xl font-bold">Contoh Ide Bisnis</h2>
          <div className="mt-4 space-y-3">
            {[
              ['Dimsum Ayam', 'Rp 350.000', 'Makanan'],
              ['Es Kopi Susu Gula Aren', 'Rp 300.000', 'Minuman'],
            ].map(([name, modal, cat]) => (
              <div key={name} className="rounded-2xl border border-purple/15 p-4">
                <div className="flex items-center justify-between">
                  <p className="font-bold">{name}</p>
                  <Badge tone="lavender">{cat}</Badge>
                </div>
                <p className="muted mt-1 text-xs">Modal ilustrasi {modal}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="mt-6">
        <Notice>
          ⚠️ Seluruh angka pada halaman ini adalah <strong>data ilustrasi (Contoh Tampilan)</strong> — bukan data usaha
          sungguhan.
        </Notice>
      </div>

      <div className="mt-8 text-center">
        <Link href="/register" className="btn-primary">
          Coba dengan data asli — Daftar gratis
        </Link>
      </div>
    </div>
  );
}
