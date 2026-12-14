'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { IDEAS, IDEA_CATEGORIES } from '@/lib/data/ideas';
import { Badge } from '@/components/ui';
import { Icon } from '@/components/Icon';
import { cn, money } from '@/lib/utils';

export function IdeasBrowser({ favorites }: { favorites: string[] }) {
  const [category, setCategory] = useState<string>('Semua');
  const [query, setQuery] = useState('');

  const subcategories = useMemo(() => {
    const pool = category === 'Semua' ? IDEAS : IDEAS.filter((i) => i.category === category);
    return Array.from(new Set(pool.map((i) => i.subcategory)));
  }, [category]);
  const [subcategory, setSubcategory] = useState('Semua');

  const list = IDEAS.filter(
    (i) =>
      (category === 'Semua' || i.category === category) &&
      (subcategory === 'Semua' || i.subcategory === subcategory) &&
      (!query ||
        i.name.toLowerCase().includes(query.toLowerCase()) ||
        i.description.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <div>
      {/* Pencarian */}
      <label className="relative block max-w-md">
        <span className="sr-only">Cari ide bisnis</span>
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Cari ide bisnis…" className="input pl-11" />
        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-body/40">
          <Icon name="search" size={18} />
        </span>
      </label>

      {/* Kategori */}
      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter kategori">
        {['Semua', ...IDEA_CATEGORIES].map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => {
              setCategory(c);
              setSubcategory('Semua');
            }}
            className={cn('rounded-full px-5 py-2.5 text-sm font-bold transition-colors', category === c ? 'bg-purple text-white' : 'bg-lavender text-purple-dark hover:bg-lavender-soft')}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Subkategori */}
      {subcategories.length > 1 && (
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Filter subkategori">
          {['Semua', ...subcategories].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSubcategory(s)}
              className={cn('rounded-full border-2 px-4 py-1.5 text-xs font-semibold', subcategory === s ? 'border-purple bg-lavender-soft text-purple-dark' : 'border-purple/15 text-body/70')}
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Grid ide */}
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((idea) => (
          <div key={idea.id} className="card flex flex-col transition-all hover:-translate-y-1 hover:shadow-card">
            <div className="flex items-start justify-between gap-2">
              <div>
                <Badge tone="lavender">
                  {idea.category} · {idea.subcategory}
                </Badge>
                <h2 className="mt-2 font-serif text-xl font-bold">{idea.name}</h2>
              </div>
              <span title={favorites.includes(idea.id) ? 'Tersimpan di favorit' : 'Belum di favorit'} className="text-lg">
                {favorites.includes(idea.id) ? '❤️' : '🤍'}
              </span>
            </div>
            <p className="muted mt-2 flex-1 text-sm">{idea.description}</p>
            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
              <Badge tone="honey">💰 Modal ilustrasi {money(idea.capital)}</Badge>
              <Badge tone="outline">{idea.marginLabel}</Badge>
              <Badge tone={idea.difficulty === 'Mudah' ? 'green' : idea.difficulty === 'Sedang' ? 'honey' : 'red'}>{idea.difficulty}</Badge>
            </div>
            <Link href={`/app/umkm/ideas/${idea.id}`} className="btn-primary mt-4 !py-2.5 text-xs">
              Lihat Detail →
            </Link>
          </div>
        ))}
      </div>

      {list.length === 0 && (
        <div className="mt-8 rounded-card border-2 border-dashed border-purple/15 bg-lavender-soft p-10 text-center">
          <p className="font-bold">Tidak ada ide yang cocok.</p>
          <p className="muted mt-1 text-sm">Coba kata kunci atau kategori lain.</p>
        </div>
      )}

      <p className="muted mt-8 text-xs">
        ⚠️ Angka modal dan margin bersifat <strong>ilustrasi untuk tugas akademik</strong> — bukan jaminan keuntungan.
      </p>
    </div>
  );
}
