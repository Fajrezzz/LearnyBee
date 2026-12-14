import { makeT, type Locale } from '@/lib/i18n';
import { cookies } from 'next/headers';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  const locale = (cookies().get('lb_locale')?.value ?? 'id') as Locale;
  const t = makeT(locale);
  return (
    <div className="flex min-h-screen">
      <aside className="relative hidden w-[42%] flex-col justify-between overflow-hidden bg-purple-dark p-12 text-white lg:flex">
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="absolute -left-16 top-0 h-72 w-72 rounded-full bg-purple/60 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-honey/15 blur-3xl" />
        </div>
        <a href="/" className="relative flex items-center gap-3">
          <img src="/brand/bee.webp" alt="" className="h-12 w-12 rounded-2xl bg-white/10 p-1" />
          <div>
            <p className="font-serif text-2xl font-bold">LearnyBee</p>
            <p className="text-xs italic text-honey">From learning to doing.</p>
          </div>
        </a>
        <div className="relative">
          <h2 className="font-serif text-4xl font-bold leading-tight text-white">
            {t('Temukan cara belajarmu, lalu wujudkan idemu.')}
          </h2>
          <p className="mt-5 max-w-md text-white/75">
            {t('Satu platform untuk pelajar, mahasiswa, dan pelaku UMKM belajar, berlatih, dan berkembang bersama LearnyBee.')}
          </p>
        </div>
        <img src="/brand/bee.webp" alt="" className="relative mx-auto w-48 animate-float rounded-3xl bg-white/10 p-3" />
        <p className="relative text-xs text-white/50">© LearnyBee</p>
      </aside>
      <main id="main" className="flex flex-1 items-center justify-center px-5 py-10">
        <div className="w-full max-w-md">{children}</div>
      </main>
    </div>
  );
}
