import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { setModeAction } from '@/lib/actions/profile';
import { makeT, type Locale } from '@/lib/i18n';
import { Notice } from '@/components/ui';
import { Icon } from '@/components/Icon';
import type { Profile } from '@/types';

export const metadata = { title: 'Pilih Programmu' };

export default async function SelectModePage({ searchParams }: { searchParams: { welcome?: string } }) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');
  const { data } = await supabase.from('lb_profiles').select('*').eq('id', user.id).maybeSingle();
  const profile = data as Profile | null;
  const locale = ((profile?.language as Locale) ?? 'id') as Locale;
  const t = makeT(locale);

  return (
    <div className="mx-auto max-w-4xl">
      {searchParams.welcome && (
        <div className="mb-6">
          <Notice tone="success">🎉 {t('Akun berhasil dibuat!')} Selamat datang di LearnyBee, {profile?.full_name || 'teman'}.</Notice>
        </div>
      )}

      <div className="text-center">
        <span className="chip">{t('Pilih Programmu')}</span>
        <h1 className="mt-4 font-serif text-4xl font-bold">Mau mulai dari mana?</h1>
        <p className="muted mx-auto mt-3 max-w-xl">
          Pilih mode yang sesuai dengan kebutuhanmu. Kamu bisa menggantinya kapan saja melalui Pengaturan.
        </p>
        {profile?.mode && (
          <p className="mt-3 text-sm font-semibold text-purple">
            Pilihan terakhir:{' '}
            <span className="chip">{profile.mode === 'student' ? t('Pelajar & Mahasiswa') : t('Pelaku UMKM')}</span>
          </p>
        )}
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <form action={setModeAction.bind(null, 'student')}>
          <button
            type="submit"
            className={`card group h-full w-full overflow-hidden p-0 text-left transition-all hover:-translate-y-1 hover:shadow-card ${
              profile?.mode === 'student' ? 'ring-4 ring-purple/40' : ''
            }`}
          >
            <div className="h-52 overflow-hidden bg-lavender-soft">
              <img src="/images/card-student.png" alt="" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
            </div>
            <div className="p-7">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-purple text-white">
                  <Icon name="cap" size={22} />
                </span>
                <h2 className="font-serif text-2xl font-bold">{t('Pelajar & Mahasiswa')}</h2>
              </div>
              <p className="muted mt-3">
                SD, SMP, SMA, Persiapan UTBK, dan Mahasiswa. {t('Belajar lebih mudah, capai prestasi lebih tinggi.')}
              </p>
              <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-purple px-6 py-3 text-sm font-bold text-white shadow-pill">
                {t('Pilih Sekarang')} <Icon name="arrow" size={16} />
              </span>
            </div>
          </button>
        </form>

        <form action={setModeAction.bind(null, 'umkm')}>
          <button
            type="submit"
            className={`card group h-full w-full overflow-hidden p-0 text-left transition-all hover:-translate-y-1 hover:shadow-card ${
              profile?.mode === 'umkm' ? 'ring-4 ring-honey-deep/60' : ''
            }`}
          >
            <div className="h-52 overflow-hidden bg-honey/20">
              <img src="/images/card-umkm.png" alt="" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
            </div>
            <div className="p-7">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-honey text-purple-dark">
                  <Icon name="store" size={22} />
                </span>
                <h2 className="font-serif text-2xl font-bold">{t('Pelaku UMKM')}</h2>
              </div>
              <p className="muted mt-3">{t('Kelola usaha, kembangkan bisnis, raih kesuksesan.')}</p>
              <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-honey px-6 py-3 text-sm font-bold text-purple-dark shadow-soft">
                {t('Pilih Sekarang')} <Icon name="arrow" size={16} />
              </span>
            </div>
          </button>
        </form>
      </div>
    </div>
  );
}
