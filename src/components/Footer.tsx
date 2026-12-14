import Link from 'next/link';
import { makeT, type Locale } from '@/lib/i18n';

const cols = (t: (s: string) => string) => [
  {
    title: t('Tentang Kami'),
    links: [
      { href: '/company', label: t('Tentang Perusahaan') },
      { href: '/founders', label: t('Profil Pendiri') },
      { href: '/preview', label: 'Public Preview' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { href: '/privacy', label: t('Privasi') },
      { href: '/terms', label: t('Syarat Penggunaan') },
      { href: '/copyright', label: t('Hak Cipta & HKI') },
    ],
  },
  {
    title: t('Fitur'),
    links: [
      { href: '/preview/student', label: t('Pelajar & Mahasiswa') },
      { href: '/preview/umkm', label: t('Pelaku UMKM') },
      { href: '/preview/business-academy', label: t('Business Academy') },
      { href: '/faq', label: t('FAQ') },
    ],
  },
];

export function Footer({ locale }: { locale: Locale }) {
  const t = makeT(locale);
  return (
    <footer className="mt-20 bg-purple-dark text-white">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <img src="/brand/bee.webp" alt="" className="h-11 w-11 rounded-xl bg-white/10 object-contain p-1" />
            <div>
              <p className="font-serif text-xl font-bold">LearnyBee</p>
              <p className="text-xs italic text-honey">From learning to doing.</p>
            </div>
          </div>
          <p className="mt-4 max-w-xs text-sm text-white/75">
            {t('Satu platform untuk pelajar, mahasiswa, dan pelaku UMKM belajar, berlatih, dan berkembang bersama LearnyBee.')}
          </p>
          <div className="mt-5 space-y-1 text-sm text-white/75">
            <p>halo@learnybee.example</p>
            <p>Bandar Lampung, Indonesia <span className="text-white/50">({t('Contoh Tampilan')})</span></p>
          </div>
        </div>
        {cols(t).map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-honey">{c.title}</h3>
            <ul className="space-y-2.5">
              {c.links.map((l) => (
                <li key={l.href + l.label}>
                  <Link href={l.href} className="text-sm text-white/80 transition-colors hover:text-honey">
                    {l.label}
                  </Link>
                </li>
              ))}
              {c.title === t('Tentang Kami') && (
                <li>
                  <Link href="/contact" className="text-sm text-white/80 transition-colors hover:text-honey">
                    {t('Kontak')}
                  </Link>
                </li>
              )}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="wrap flex flex-wrap items-center justify-between gap-3 py-5 text-xs text-white/60">
          <p>© {new Date().getFullYear()} LearnyBee. {t('Hak Cipta & HKI')}.</p>
          <p>{t('Data ilustrasi untuk tugas akademik.')}</p>
        </div>
      </div>
    </footer>
  );
}
