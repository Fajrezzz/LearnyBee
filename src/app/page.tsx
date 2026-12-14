import Link from 'next/link';
import { cookies } from 'next/headers';
import { makeT, type Locale } from '@/lib/i18n';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { VideoTour } from '@/components/VideoTour';
import { Icon } from '@/components/Icon';
import { LinkButton } from '@/components/ui';

const features = (t: (s: string) => string) => [
  { icon: 'book', title: t('Materi Interaktif'), desc: t('Belajar dengan cara yang menyenangkan'), href: '/preview/student' },
  { icon: 'quiz', title: t('Quiz Seru'), desc: t('Uji pemahamanmu dengan quiz interaktif'), href: '/preview/student' },
  { icon: 'chart', title: t('Analisis & Tracking'), desc: t('Pantau progres belajarmu'), href: '/preview/student' },
  { icon: 'bot', title: t('Tutor AI Bee'), desc: t('Tanya apa saja, Bee selalu siap'), href: '/preview/student' },
  { icon: 'trophy', title: t('Business Academy'), desc: t('Tingkatkan skill bisnis dan kewirausahaan'), href: '/preview/business-academy' },
  { icon: 'wallet', title: t('Pembukuan UMKM'), desc: t('Kelola keuangan usaha dengan mudah'), href: '/preview/umkm' },
];

const faqShort = (t: (s: string) => string) => [
  {
    q: 'Apa itu LearnyBee?',
    a: 'LearnyBee adalah platform EdTech dan pembelajaran bisnis yang menghubungkan belajar dengan praktik — untuk pelajar, mahasiswa, dan pelaku UMKM.',
  },
  {
    q: 'Apakah LearnyBee gratis?',
    a: 'Ya, LearnyBee dapat digunakan gratis untuk keperluan belajar dan tugas akademik.',
  },
  {
    q: 'Siapa saja yang bisa menggunakan LearnyBee?',
    a: 'Pelajar SD, SMP, SMA, mahasiswa, dan pelaku UMKM yang ingin belajar sekaligus mengembangkan usaha.',
  },
  {
    q: 'Bagaimana keamanan data saya?',
    a: 'Data akun dilindungi autentikasi dan Row Level Security — setiap pengguna hanya dapat mengakses datanya sendiri.',
  },
];

export default function LandingPage() {
  const locale = (cookies().get('lb_locale')?.value ?? 'id') as Locale;
  const t = makeT(locale);

  return (
    <>
      <Navbar locale={locale} />
      <main id="main">
        {/* ============ HERO ============ */}
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0" aria-hidden>
            <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-lavender/60 blur-2xl" />
            <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-honey/25 blur-3xl" />
            <div className="absolute bottom-0 left-1/3 h-40 w-40 rounded-full bg-lavender/50 blur-2xl" />
          </div>

          <div className="wrap relative grid items-center gap-10 py-14 lg:grid-cols-[1.05fr_1fr] lg:py-20">
            <div className="animate-fadeUp">
              <span className="chip">
                <Icon name="spark" size={14} className="text-honey-deep" /> {t('Platform Pembelajaran & Pengembangan Bisnis')}
              </span>
              <h1 className="mt-6 font-serif text-[2.6rem] font-bold leading-[1.08] text-purple-dark sm:text-6xl">
                {t('Temukan cara belajarmu, lalu wujudkan idemu.')}
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-body/85">
                {t('Satu platform untuk pelajar, mahasiswa, dan pelaku UMKM belajar, berlatih, dan berkembang bersama LearnyBee.')}
              </p>
              <p className="mt-3 font-serif text-lg font-semibold italic text-purple">From learning to doing.</p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <LinkButton href="/register" className="!px-8 !py-4 text-base">
                  {t('Mulai Sekarang')} <Icon name="arrow" size={18} />
                </LinkButton>
                <VideoTour label={t('Tonton Video')} />
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[520px]">
              <div className="rounded-big bg-gradient-to-br from-lavender via-lavender-soft to-honey/30 p-6 shadow-card">
                <img
                  src="/brand/bee.webp"
                  alt="Maskot Bee sedang membaca buku"
                  className="animate-float mx-auto w-full max-w-[380px] drop-shadow-xl"
                />
              </div>
              <div className="absolute -left-2 top-8 flex items-center gap-2 rounded-2xl bg-white px-4 py-2.5 shadow-card">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-honey/40 text-purple-dark">
                  <Icon name="bulb" size={18} />
                </span>
                <span className="text-sm font-bold text-purple-dark">Belajar Interaktif</span>
              </div>
              <div className="absolute -right-2 top-24 flex items-center gap-2 rounded-2xl bg-white px-4 py-2.5 shadow-card">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-lavender text-purple">
                  <Icon name="chart" size={18} />
                </span>
                <span className="text-sm font-bold text-purple-dark">Tingkatkan Skill</span>
              </div>
              <div className="absolute -right-1 bottom-10 flex items-center gap-2 rounded-2xl bg-white px-4 py-2.5 shadow-card">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-honey/40 text-purple-dark">
                  <Icon name="store" size={18} />
                </span>
                <span className="text-sm font-bold text-purple-dark">Kembangkan Bisnis</span>
              </div>
            </div>
          </div>
        </section>

        {/* ============ PROGRAM CARDS ============ */}
        <section className="wrap py-12">
          <div className="mb-10 text-center">
            <span className="chip">Pilih Programmu</span>
            <h2 className="section-title mt-4">Apa tujuan belajar kamu?</h2>
            <p className="muted mx-auto mt-2 max-w-lg">{t('Satu platform untuk pelajar, mahasiswa, dan pelaku UMKM belajar, berlatih, dan berkembang bersama LearnyBee.')}</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <article className="card group grid items-center gap-6 p-6 transition-all hover:-translate-y-1 hover:shadow-card sm:grid-cols-[180px_1fr]">
              <div className="overflow-hidden rounded-3xl bg-lavender-soft">
                <img src="/images/card-student.png" alt="Ilustrasi pelajar dan mahasiswa" className="h-full w-full object-cover" />
              </div>
              <div>
                <h3 className="font-serif text-2xl font-bold">{t('Pelajar & Mahasiswa')}</h3>
                <p className="muted mt-2">{t('Belajar lebih mudah, capai prestasi lebih tinggi.')}</p>
                <LinkButton href="/register" size="sm" className="mt-4">
                  {t('Pilih Sekarang')} <Icon name="arrow" size={15} />
                </LinkButton>
              </div>
            </article>
            <article className="card group grid items-center gap-6 p-6 transition-all hover:-translate-y-1 hover:shadow-card sm:grid-cols-[180px_1fr]">
              <div className="overflow-hidden rounded-3xl bg-honey/20">
                <img src="/images/card-umkm.png" alt="Ilustrasi pelaku UMKM" className="h-full w-full object-cover" />
              </div>
              <div>
                <h3 className="font-serif text-2xl font-bold">{t('Pelaku UMKM')}</h3>
                <p className="muted mt-2">{t('Kelola usaha, kembangkan bisnis, raih kesuksesan.')}</p>
                <LinkButton href="/register" size="sm" variant="honey" className="mt-4">
                  {t('Pilih Sekarang')} <Icon name="arrow" size={15} />
                </LinkButton>
              </div>
            </article>
          </div>
        </section>

        {/* ============ FITUR ============ */}
        <section id="fitur" className="scroll-mt-24 bg-lavender-soft/60 py-16">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <span className="chip">{t('Mengapa Memilih LearnyBee?')}</span>
                <h2 className="section-title mt-4">{t('Belajar lebih cerdas, berkembang lebih cepat')}</h2>
                <p className="muted mt-3 max-w-xl">{t('Dengan fitur lengkap dan mudah digunakan, LearnyBee siap mendukung perjalanan belajarmu.')}</p>
              </div>
              <LinkButton href="/preview" variant="secondary">
                {t('Jelajahi Fitur')} <Icon name="arrow" size={16} />
              </LinkButton>
            </div>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {features(t).map((f) => (
                <Link key={f.title} href={f.href} className="card group p-6 transition-all hover:-translate-y-1 hover:shadow-card">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple text-white shadow-pill">
                    <Icon name={f.icon} size={22} />
                  </div>
                  <h3 className="mt-4 text-lg font-bold">{f.title}</h3>
                  <p className="muted mt-1">{f.desc}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-purple">
                    {t('Jelajahi Fitur')} <Icon name="arrow" size={14} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ============ STATS ============ */}
        <section className="wrap py-14">
          <div className="rounded-big bg-gradient-to-r from-lavender via-white to-honey/25 p-8 shadow-soft sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_2fr]">
              <h2 className="font-serif text-3xl font-bold leading-snug">
                {t('Bersama LearnyBee, lebih dari sekadar belajar!')}
                <span className="mt-3 block text-sm font-normal italic text-body/70">
                  ⚠ {t('Ilustrasi angka — bukan data pengguna sebenarnya.')}
                </span>
              </h2>
              <div className="grid grid-cols-3 gap-4 text-center">
                {[
                  { icon: 'cap', v: '100K+', l: t('Pengguna Terdaftar') },
                  { icon: 'book', v: '500+', l: t('Materi Pembelajaran') },
                  { icon: 'trophy', v: '95%', l: t('Tingkat Kepuasan') },
                ].map((s) => (
                  <div key={s.l} className="rounded-3xl bg-white/80 p-5 shadow-soft">
                    <Icon name={s.icon} size={26} className="mx-auto text-purple" />
                    <p className="mt-2 font-serif text-3xl font-bold text-purple-dark">{s.v}</p>
                    <p className="muted mt-1 text-xs">{s.l}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============ CARA KERJA ============ */}
        <section className="wrap py-12">
          <div className="text-center">
            <span className="chip">{t('Cara Kerja')}</span>
            <h2 className="section-title mt-4">Mulai dalam tiga langkah mudah</h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              { n: '1', icon: 'spark', title: 'Daftar akun gratis', desc: 'Buat akun dengan email kamu. Cepat, aman, dan tanpa biaya.' },
              { n: '2', icon: 'target', title: 'Pilih programmu', desc: 'Pelajar & Mahasiswa untuk belajar, atau Pelaku UMKM untuk mengembangkan usaha.' },
              { n: '3', icon: 'chart', title: 'Belajar & berkembang', desc: 'Ikuti materi, kuis, dan alat bisnis — pantau progresmu setiap hari.' },
            ].map((s) => (
              <div key={s.n} className="card relative p-7">
                <span className="absolute -top-4 left-6 flex h-10 w-10 items-center justify-center rounded-full bg-honey font-serif text-lg font-bold text-purple-dark shadow-soft">
                  {s.n}
                </span>
                <div className="mt-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-lavender text-purple">
                  <Icon name={s.icon} size={22} />
                </div>
                <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
                <p className="muted mt-1.5">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ============ FAQ SINGKAT ============ */}
        <section className="bg-lavender-soft/60 py-16">
          <div className="wrap max-w-3xl">
            <div className="text-center">
              <span className="chip">FAQ</span>
              <h2 className="section-title mt-4">Pertanyaan yang sering diajukan</h2>
            </div>
            <div className="mt-8 space-y-3">
              {faqShort(t).map((f) => (
                <details key={f.q} className="card group p-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-purple-dark">
                    {f.q}
                    <span className="text-purple transition-transform group-open:rotate-45">＋</span>
                  </summary>
                  <p className="muted mt-3 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
            <div className="mt-8 text-center">
              <LinkButton href="/faq" variant="secondary">
                Lihat semua FAQ <Icon name="arrow" size={16} />
              </LinkButton>
            </div>
          </div>
        </section>

        {/* ============ CTA ============ */}
        <section className="wrap py-16">
          <div className="relative overflow-hidden rounded-big bg-purple-dark px-8 py-14 text-center text-white sm:px-14">
            <div className="pointer-events-none absolute inset-0" aria-hidden>
              <div className="absolute -left-10 -top-10 h-48 w-48 rounded-full bg-honey/20 blur-2xl" />
              <div className="absolute -bottom-16 right-0 h-56 w-56 rounded-full bg-purple/60 blur-2xl" />
            </div>
            <img src="/brand/bee.webp" alt="" className="mx-auto mb-4 h-20 w-20 animate-float rounded-3xl bg-white/10 p-2" />
            <h2 className="font-serif text-3xl font-bold text-white sm:text-4xl">{t('Siap untuk memulai perjalanan belajarmu?')}</h2>
            <p className="mx-auto mt-3 max-w-xl text-white/80">{t('Bergabunglah dengan LearnyBee dan temukan cara belajar yang tepat untukmu.')}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <LinkButton href="/register" variant="honey" className="!px-8 !py-4 text-base">
                {t('Daftar Gratis')} <Icon name="arrow" size={18} />
              </LinkButton>
              <LinkButton href="/preview" variant="secondary" className="!border-white/30 !bg-white/10 !px-8 !py-4 !text-white hover:!bg-white/20">
                {t('Jelajahi Fitur')}
              </LinkButton>
            </div>
            <p className="mt-6 text-xs text-white/50">From learning to doing.</p>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
