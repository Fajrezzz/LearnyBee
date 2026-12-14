'use client';

import { localeNames, locales, type Locale } from '@/lib/i18n';
import { useTransition } from 'react';

export function LangSwitcher({ locale }: { locale: Locale }) {
  const [pending, start] = useTransition();
  return (
    <label className="flex items-center gap-2 rounded-full border-2 border-purple/15 bg-white px-3 py-1.5">
      <span aria-hidden>🌐</span>
      <span className="sr-only">Pilih bahasa / Choose language</span>
      <select
        className="bg-transparent text-sm font-semibold text-purple-dark focus:outline-none"
        defaultValue={locale}
        disabled={pending}
        onChange={(e) =>
          start(async () => {
            await fetch('/api/locale', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ locale: e.target.value }),
            });
            location.reload();
          })
        }
      >
        {locales.map((l) => (
          <option key={l} value={l}>
            {localeNames[l]}
          </option>
        ))}
      </select>
    </label>
  );
}
