import { cookies } from 'next/headers';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { TranslateWidget } from '@/components/TranslateWidget';
import type { Locale } from '@/lib/i18n';

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  const locale = (cookies().get('lb_locale')?.value ?? 'id') as Locale;
  return (
    <>
      <Navbar locale={locale} />
      <main id="main" className="min-h-[60vh]">
        <div className="wrap py-12">{children}</div>
      </main>
      <Footer locale={locale} />
      <TranslateWidget />
    </>
  );
}
