import { NextResponse } from 'next/server';
import { locales } from '@/lib/i18n';

export async function POST(req: Request) {
  const { locale } = await req.json().catch(() => ({}));
  const res = NextResponse.json({ ok: true });
  if (locales.includes(locale)) {
    res.cookies.set('lb_locale', locale, { path: '/', maxAge: 60 * 60 * 24 * 365, sameSite: 'lax' });
  }
  return res;
}
