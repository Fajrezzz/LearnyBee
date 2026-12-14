'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Card, Notice, Button, Field, Input, Badge } from '@/components/ui';
import { updateProfileAction, clearModeAction, deleteAccountAction } from '@/lib/actions/profile';
import { logoutAction } from '@/lib/supabase/actions';
import { locales, localeNames, type Locale } from '@/lib/i18n';
import type { Profile } from '@/types';

export function SettingsClient({ profile, email }: { profile: Profile; email: string }) {
  const router = useRouter();
  const [name, setName] = useState(profile.full_name);
  const [language, setLanguage] = useState((profile.language as Locale) ?? 'id');
  const [targetWeekly, setTargetWeekly] = useState(profile.target_weekly ?? 3);
  const [utbkTarget, setUtbkTarget] = useState(profile.utbk_target ?? 80);
  const [msg, setMsg] = useState<{ tone: 'success' | 'warn'; text: string } | null>(null);
  const [confirmMode, setConfirmMode] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [pending, start] = useTransition();

  const save = () =>
    start(async () => {
      setMsg(null);
      const res = await updateProfileAction({
        full_name: name,
        language,
        target_weekly: targetWeekly,
        utbk_target: utbkTarget,
      });
      if (res.error) setMsg({ tone: 'warn', text: res.error });
      else {
        setMsg({ tone: 'success', text: 'Profil tersimpan.' });
        await fetch('/api/locale', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ locale: language }),
        });
        router.refresh();
      }
    });

  return (
    <div className="mx-auto max-w-3xl">
      <span className="chip">Pengaturan</span>
      <h1 className="mt-3 font-serif text-3xl font-bold">Atur akun & preferensimu</h1>

      {msg && (
        <div className="mt-5">
          <Notice tone={msg.tone === 'success' ? 'success' : 'warn'}>{msg.text}</Notice>
        </div>
      )}

      <Card className="mt-6">
        <h2 className="font-serif text-xl font-bold">Profil</h2>
        <div className="mt-4 space-y-4">
          <Field label="Nama lengkap">
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Masukkan nama lengkap kamu" />
          </Field>
          <Field label="Email">
            <Input value={email} disabled aria-readonly />
            <p className="muted mt-1 text-xs">Email tidak dapat diubah pada versi ini.</p>
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Target belajar per minggu">
              <Input type="number" min={1} max={7} value={targetWeekly} onChange={(e) => setTargetWeekly(Number(e.target.value))} />
            </Field>
            <Field label="Target skor UTBK" hint="Dipakai di halaman Perkembangan UTBK.">
              <Input type="number" min={1} max={1000} value={utbkTarget} onChange={(e) => setUtbkTarget(Number(e.target.value))} />
            </Field>
          </div>
          <Field label="Bahasa antarmuka">
            <select value={language} onChange={(e) => setLanguage(e.target.value as Locale)} className="input">
              {locales.map((l) => (
                <option key={l} value={l}>
                  {localeNames[l]}
                </option>
              ))}
            </select>
          </Field>
          <Button type="button" onClick={save} loading={pending}>
            Simpan Perubahan
          </Button>
        </div>
      </Card>

      <Card className="mt-6">
        <h2 className="font-serif text-xl font-bold">Mode Aktif</h2>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <Badge tone={profile.mode === 'student' ? 'purple' : 'honey'}>
            {profile.mode === 'student' ? 'Pelajar & Mahasiswa' : 'Pelaku UMKM'}
          </Badge>
          <Button type="button" variant="secondary" onClick={() => setConfirmMode(true)}>
            Ganti Mode
          </Button>
        </div>
        <p className="muted mt-3 text-sm">
          Mengganti mode akan mengantarmu kembali ke halaman pemilihan program. Data mode sebelumnya tetap tersimpan.
        </p>
      </Card>

      <Card className="mt-6">
        <h2 className="font-serif text-xl font-bold">Sesi</h2>
        <form action={logoutAction} className="mt-4">
          <Button type="submit" variant="secondary">
            Keluar dari akun
          </Button>
        </form>
      </Card>

      <Card className="mt-6 border-2 border-red-100">
        <h2 className="font-serif text-xl font-bold text-red-600">Zona Berbahaya</h2>
        <p className="muted mt-2 text-sm">
          Menghapus akun akan menghapus SELURUH datamu (progres, pembukuan, quiz, dan lainnya) secara permanen.
        </p>
        <Button type="button" variant="danger" className="mt-4" onClick={() => setConfirmDelete(true)}>
          Hapus Akun Saya
        </Button>
      </Card>

      {confirmMode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-purple-dark/50 p-4" role="dialog" aria-modal="true" aria-label="Konfirmasi ganti mode">
          <div className="w-full max-w-md rounded-3xl bg-white p-7 shadow-card">
            <h2 className="font-serif text-xl font-bold">Ganti mode program?</h2>
            <p className="muted mt-2 text-sm">
              Kamu akan diarahkan ke halaman pemilihan program. Mode saat ini:{' '}
              <strong>{profile.mode === 'student' ? 'Pelajar & Mahasiswa' : 'Pelaku UMKM'}</strong>.
            </p>
            <div className="mt-5 flex gap-3">
              <Button type="button" variant="secondary" className="flex-1" onClick={() => setConfirmMode(false)}>
                Batal
              </Button>
              <Button
                type="button"
                className="flex-1"
                loading={pending}
                onClick={() =>
                  start(async () => {
                    await clearModeAction();
                  })
                }
              >
                Ya, ganti mode
              </Button>
            </div>
          </div>
        </div>
      )}

      {confirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-purple-dark/50 p-4" role="dialog" aria-modal="true" aria-label="Konfirmasi hapus akun">
          <div className="w-full max-w-md rounded-3xl bg-white p-7 shadow-card">
            <h2 className="font-serif text-xl font-bold text-red-600">Hapus akun selamanya?</h2>
            <p className="muted mt-2 text-sm">Tindakan ini TIDAK BISA dibatalkan. Semua data akan hilang permanen.</p>
            <div className="mt-5 flex gap-3">
              <Button type="button" variant="secondary" className="flex-1" onClick={() => setConfirmDelete(false)}>
                Batal
              </Button>
              <Button
                type="button"
                variant="danger"
                className="flex-1"
                loading={pending}
                onClick={() =>
                  start(async () => {
                    const res = await deleteAccountAction();
                    if (res.error) {
                      setMsg({ tone: 'warn', text: res.error });
                      setConfirmDelete(false);
                    }
                  })
                }
              >
                Ya, hapus permanen
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
