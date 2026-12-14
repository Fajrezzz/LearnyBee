import { ForgotForm } from '@/components/AuthForms';
import type { Locale } from '@/lib/i18n';
import { cookies } from 'next/headers';

export const metadata = { title: 'Lupa Kata Sandi' };

export default function ForgotPasswordPage() {
  const locale = (cookies().get('lb_locale')?.value ?? 'id') as Locale;
  return <ForgotForm locale={locale} />;
}
