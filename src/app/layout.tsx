import type { Metadata } from 'next';
import '@fontsource/fraunces/400.css';
import '@fontsource/fraunces/600.css';
import '@fontsource/fraunces/700.css';
import '@fontsource/fraunces/900.css';
import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/plus-jakarta-sans/700.css';
import '@fontsource/plus-jakarta-sans/800.css';
import './globals.css';
import { isRTL, type Locale, localeNames } from '@/lib/i18n';
import { cookies } from 'next/headers';

export const metadata: Metadata = {
  title: {
    default: 'LearnyBee — From learning to doing.',
    template: '%s · LearnyBee',
  },
  description:
    'Platform EdTech & pembelajaran bisnis untuk pelajar, mahasiswa, dan pelaku UMKM. Belajar, berlatih, dan berkembang bersama LearnyBee.',
  icons: { icon: '/brand/bee.webp' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = (cookies().get('lb_locale')?.value ?? 'id') as Locale;
  return (
    <html lang={locale} dir={isRTL(locale) ? 'rtl' : 'ltr'}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-purple focus:px-5 focus:py-2 focus:text-white"
        >
          {localeNames[locale]} — Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
