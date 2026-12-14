import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { findIdea, IDEAS } from '@/lib/data/ideas';
import { Card, Badge, Notice } from '@/components/ui';
import { Icon } from '@/components/Icon';
import { money } from '@/lib/utils';
import { FavoriteButton } from './FavoriteButton';

export const dynamic = 'force-dynamic';

export function generateStaticParams() {
  return IDEAS.map((i) => ({ id: i.id }));
}

export async function generateMetadata({ params }: { params: { id: string } }) {
  const idea = findIdea(params.id);
  return { title: idea ? `Ide Bisnis — ${idea.name}` : 'Ide Bisnis' };
}

export default async function IdeaDetailPage({ params }: { params: { id: string } }) {
  const idea = findIdea(params.id);
  if (!idea) notFound();

  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');
  const { data: fav } = await supabase
    .from('lb_idea_favorites')
    .select('idea_id')
    .eq('user_id', user.id)
    .eq('idea_id', idea.id)
    .maybeSingle();

  const d = idea.detail;
  const capitalTotal = d ? d.capitalBreakdown.reduce((s, x) => s + x.amount, 0) : idea.capital;

  return (
    <div className="mx-auto max-w-3xl">
      <nav aria-label="Breadcrumb" className="text-sm">
        <Link href="/app/umkm/ideas" className="font-semibold text-purple hover:underline">
          ← Ide Bisnis
        </Link>
      </nav>

      <header className="mt-5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="lavender">{idea.category}</Badge>
          <Badge tone="outline">{idea.subcategory}</Badge>
          <Badge tone={idea.difficulty === 'Mudah' ? 'green' : idea.difficulty === 'Sedang' ? 'honey' : 'red'}>{idea.difficulty}</Badge>
          <FavoriteButton ideaId={idea.id} initial={!!fav} />
        </div>
        <h1 className="mt-3 font-serif text-3xl font-bold">{idea.name}</h1>
        <p className="muted mt-2">{idea.description}</p>
      </header>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="card text-center">
          <p className="muted text-xs font-bold uppercase">Modal ilustrasi</p>
          <p className="mt-1 font-serif text-xl font-bold">{money(idea.capital)}</p>
        </div>
        <div className="card text-center">
          <p className="muted text-xs font-bold uppercase">Margin</p>
          <p className="mt-1 font-serif text-xl font-bold">{idea.marginLabel.replace('Ilustrasi margin ', '')}</p>
        </div>
        <div className="card text-center">
          <p className="muted text-xs font-bold uppercase">Tingkat kesulitan</p>
          <p className="mt-1 font-serif text-xl font-bold">{idea.difficulty}</p>
        </div>
      </div>

      {/* Aksi integrasi */}
      <Card className="mt-6">
        <h2 className="font-serif text-xl font-bold">Langkah selanjutnya</h2>
        <p className="muted mt-2 text-sm">
          Kedua tombol ini benar-benar terhubung ke fitur LearnyBee lainnya — bukan hiasan.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href={`/app/umkm/hpp?idea=${idea.id}`} className="btn-primary">
            <Icon name="calculator" size={17} /> Hitung HPP
          </Link>
          <Link href={`/app/umkm/ledger?prefill=${idea.id}`} className="btn-secondary">
            <Icon name="store" size={17} /> Catat di Pembukuan
          </Link>
        </div>
      </Card>

      {d ? (
        <>
          <Card className="mt-6">
            <h2 className="font-serif text-xl font-bold">🧾 Bahan & Resep</h2>
            <ul className="mt-4 space-y-2">
              {d.ingredients.map((x, i) => (
                <li key={i} className="flex items-start gap-2">
                  <Icon name="check" size={16} className="mt-0.5 text-purple" /> {x}
                </li>
              ))}
            </ul>
          </Card>

          <Card className="mt-6">
            <h2 className="font-serif text-xl font-bold">👩‍🍳 Cara Membuat</h2>
            <ol className="mt-4 list-decimal space-y-2.5 pl-5">
              {d.steps.map((x, i) => (
                <li key={i}>{x}</li>
              ))}
            </ol>
          </Card>

          <Card className="mt-6">
            <h2 className="font-serif text-xl font-bold">💰 Rincian Modal (ilustrasi)</h2>
            <table className="mt-4 w-full text-sm">
              <tbody>
                {d.capitalBreakdown.map((x, i) => (
                  <tr key={i} className="border-b border-purple/10">
                    <td className="py-2.5">{x.label}</td>
                    <td className="py-2.5 text-right font-bold">{money(x.amount)}</td>
                  </tr>
                ))}
                <tr>
                  <td className="py-3 font-bold">Total</td>
                  <td className="py-3 text-right font-bold text-purple">{money(capitalTotal)}</td>
                </tr>
              </tbody>
            </table>
            <Notice tone="info" className="mt-3">
              ⚠️ Rincian modal adalah <strong>ilustrasi</strong> berdasarkan harga pasar umum — sesuaikan dengan harga di
              daerahmu. Bukan jaminan keuntungan.
            </Notice>
          </Card>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <Card>
              <h2 className="font-serif text-xl font-bold">🚀 Langkah Memulai</h2>
              <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm">
                {d.startSteps.map((x, i) => (
                  <li key={i}>{x}</li>
                ))}
              </ol>
            </Card>
            <Card>
              <h2 className="font-serif text-xl font-bold">📣 Tips Jualan</h2>
              <ul className="mt-4 space-y-2 text-sm">
                {d.sellingTips.map((x, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Icon name="star" size={15} className="mt-0.5 text-honey-deep" /> {x}
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </>
      ) : (
        <Card className="mt-6">
          <h2 className="font-serif text-xl font-bold">Detail lengkap</h2>
          <p className="muted mt-3">
            Detail resep dan panduan lengkap untuk ide ini sedang disusun tim konten LearnyBee. Sementara, kamu bisa langsung
            menghitung HPP dan menyusun pembukuan lewat tombol di atas.
          </p>
        </Card>
      )}
    </div>
  );
}
