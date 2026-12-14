'use client';

import Link from 'next/link';
import { useState } from 'react';
import { LangSwitcher } from './LangSwitcher';
import type { Locale } from '@/lib/i18n';
import { makeT } from '@/lib/i18n';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const links = (t: (s: string) => string) => [
  { href: '/', label: t('Beranda') },
  { href: '/company', label: t('Tentang Kami') },
  { href: '/#fitur', label: t('Fitur') },
  { href: '/preview/business-academy', label: t('Business Academy') },
  { href: '/faq', label: t('FAQ') },
  { href: '/contact', label: t('Kontak') },
];

export function Navbar({ locale }: { locale: Locale }) {
  const t = makeT(locale);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-purple/10 bg-cream/90 backdrop-blur-md">
      <div className="wrap flex h-[72px] items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5" aria-label="LearnyBee">
          <img src="/brand/bee.webp" alt="" className="h-10 w-10 rounded-xl object-contain" />
          <span>
            <span className="block font-serif text-xl font-bold leading-none text-purple-dark">LearnyBee</span>
            <span className="block text-[10px] font-semibold italic text-purple/80">From learning to doing.</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Menu utama">
          {links(t).map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                'rounded-full px-4 py-2 text-sm font-semibold text-purple-dark transition-colors hover:bg-lavender',
                pathname === l.href && 'bg-purple text-white hover:bg-purple-dark'
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <div className="hidden sm:block">
            <LangSwitcher locale={locale} />
          </div>
          <Link href="/login" className="btn-secondary !px-5 !py-2.5 text-sm max-sm:hidden">
            {t('Masuk')}
          </Link>
          <Link href="/register" className="btn-primary !px-5 !py-2.5 text-sm max-sm:hidden">
            {t('Daftar')}
          </Link>
          <button
            className="flex h-10 w-10 items-center justify-center rounded-2xl border-2 border-purple/15 bg-white lg:hidden"
            aria-expanded={open}
            aria-label="Menu"
            onClick={() => setOpen(!open)}
          >
            <span className="text-xl">{open ? '✕' : '☰'}</span>
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-purple/10 bg-white px-5 py-4 lg:hidden" aria-label="Menu mobile">
          <div className="flex flex-col gap-1">
            {links(t).map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="rounded-2xl px-4 py-3 text-sm font-semibold text-purple-dark hover:bg-lavender"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-2 flex items-center gap-2">
              <Link href="/login" className="btn-secondary flex-1 !py-2.5 text-sm" onClick={() => setOpen(false)}>
                {t('Masuk')}
              </Link>
              <Link href="/register" className="btn-primary flex-1 !py-2.5 text-sm" onClick={() => setOpen(false)}>
                {t('Daftar')}
              </Link>
            </div>
            <div className="mt-2 flex justify-center">
              <LangSwitcher locale={locale} />
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
