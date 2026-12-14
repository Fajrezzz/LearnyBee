import { dict } from './dict';

export const locales = ['id', 'en', 'ja', 'ar', 'ms', 'ko'] as const;
export type Locale = (typeof locales)[number];

export const localeNames: Record<Locale, string> = {
  id: 'Bahasa Indonesia',
  en: 'English',
  ja: '日本語',
  ar: 'العربية',
  ms: 'Bahasa Melayu',
  ko: '한국어',
};

export function isRTL(l: Locale): boolean {
  return l === 'ar';
}

export function t(l: Locale, key: string): string {
  if (l === 'id') return key;
  return dict[key]?.[l] ?? key;
}

export function makeT(l: Locale) {
  return (key: string) => t(l, key);
}
