'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { LangSwitcher } from './LangSwitcher';
import { TranslateWidget } from './TranslateWidget';
import { logoutAction } from '@/lib/supabase/actions';
import type { Locale, Mode } from '@/types';
import { makeT } from '@/lib/i18n';

export function AppShell({
  locale,
  mode,
  userName,
  honey,
  children,
}: {
  locale: Locale;
  mode: Mode;
  userName: string;
  honey: number;
  children: React.ReactNode;
}) {
  const t = makeT(locale);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const studentMenu = [
    { href: '/app/student', label: 'Dashboard' },
    { href: '/app/student/learn', label: 'Belajar' },
    { href: '/app/student/summary', label: t('Ringkas Materi') },
    { href: '/app/student/quiz', label: t('Quiz Seru') },
    { href: '/app/student/planner', label: 'Study Planner' },
    { href: '/app/student/focus', label: 'Focus Timer' },
    { href: '/app/student/tutor', label: 'Tutor Bee' },
    { href: '/app/student/games', label: t('Main & Belajar') },
    { href: '/app/student/tryout', label: 'Try Out' },
    { href: '/app/student/progress', label: 'Perkembangan UTBK' },
    { href: '/app/academy', label: t('Business Academy') },
  ];
  const umkmMenu = [
    { href: '/app/umkm', label: 'Dashboard' },
    { href: '/app/umkm/ledger', label: 'Pembukuan' },
    { href: '/app/umkm/hpp', label: 'Kalkulator HPP' },
    { href: '/app/umkm/ideas', label: 'Ide Bisnis' },
    { href: '/app/umkm/marketing', label: 'Tips Pemasaran' },
    { href: '/app/academy', label: t('Business Academy') },
  ];
  const menu = mode === 'student' ? studentMenu : umkmMenu;

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-purple/10 bg-white/95 backdrop-blur-md">
        <div className="wrap flex h-[68px] items-center justify-between gap-4">
          <Link href="/app/select-mode" className="flex shrink-0 items-center gap-2" aria-label="LearnyBee">
            <img src="/brand/bee.webp" alt="" className="h-9 w-9 rounded-xl" />
            <span className="font-serif text-lg font-bold text-purple-dark max-sm:hidden">LearnyBee</span>
          </Link>

          <nav className="hidden flex-1 items-center gap-0.5 overflow-x-auto xl:flex" aria-label="Menu aplikasi">
            {menu.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  'whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-semibold transition-colors',
                  pathname === l.href || (l.href !== '/app/student' && l.href !== '/app/umkm' && pathname.startsWith(l.href))
                    ? 'bg-purple text-white'
                    : 'text-purple-dark hover:bg-lavender'
                )}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <span className="chip max-lg:hidden" title="Honey virtual">
              🍯 {honey}
            </span>
            <div className="hidden sm:block">
              <LangSwitcher locale={locale} />
            </div>
            <Link
              href="/app/settings"
              className={cn(
                'flex h-10 w-10 items-center justify-center rounded-full border-2 border-purple/15',
                pathname === '/app/settings' ? 'bg-purple text-white' : 'text-purple-dark hover:bg-lavender'
              )}
              aria-label={t('Pengaturan')}
              title={userName}
            >
              👤
            </Link>
            <form action={logoutAction}>
              <button type="submit" className="btn-secondary !px-4 !py-2 text-xs" title={t('Keluar')}>
                {t('Keluar')}
              </button>
            </form>
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-purple/15 xl:hidden"
              aria-expanded={open}
              aria-label="Menu"
              onClick={() => setOpen(!open)}
            >
              {open ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {open && (
          <nav className="border-t border-purple/10 bg-white px-5 py-4 xl:hidden" aria-label="Menu mobile">
            <div className="flex flex-wrap gap-2">
              {menu.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'rounded-full px-4 py-2 text-sm font-semibold',
                    pathname === l.href ? 'bg-purple text-white' : 'bg-lavender text-purple-dark'
                  )}
                >
                  {l.label}
                </Link>
              ))}
              <span className="chip">🍯 {honey} Honey</span>
            </div>
          </nav>
        )}
      </header>

      <main id="main" className="flex-1">
        <div className="wrap py-8">{children}</div>
      </main>

      <footer className="border-t border-purple/10 bg-white py-5">
        <div className="wrap flex flex-wrap items-center justify-between gap-2 text-xs text-body/60">
          <p>© LearnyBee — From learning to doing.</p>
          <p>{t('Data ilustrasi untuk tugas akademik.')}</p>
        </div>
      </footer>
      <TranslateWidget />
    </div>
  );
}
