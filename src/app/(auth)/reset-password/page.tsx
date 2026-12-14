import { ResetForm } from '@/components/AuthForms';
import type { Locale } from '@/lib/i18n';
import { cookies } from 'next/headers';

export const metadata = { title: 'Kata Sandi Baru' };

export default function ResetPasswordPage() {
  const locale = (cookies().get('lb_locale')?.value ?? 'id') as Locale;
  return <ResetForm locale={locale} />;
}
