import { LoginForm } from '@/components/AuthForms';
import { makeT, type Locale } from '@/lib/i18n';
import { cookies } from 'next/headers';
import Link from 'next/link';

export const metadata = { title: 'Masuk' };

export default function LoginPage({ searchParams }: { searchParams: { next?: string } }) {
  const locale = (cookies().get('lb_locale')?.value ?? 'id') as Locale;
  const t = makeT(locale);
  return (
    <>
      <div className="mb-8 flex items-center gap-2 lg:hidden">
        <img src="/brand/bee.webp" alt="" className="h-10 w-10 rounded-xl" />
        <Link href="/" className="font-serif text-xl font-bold text-purple-dark">
          LearnyBee
        </Link>
      </div>
      <LoginForm locale={locale} next={searchParams.next} />
      <p className="muted mt-8 text-center text-xs">{t('Data ilustrasi untuk tugas akademik.')}</p>
    </>
  );
}
