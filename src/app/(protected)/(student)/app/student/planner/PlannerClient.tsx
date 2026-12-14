'use client';

import { useState, useTransition } from 'react';
import { Card, Notice, Button, Field, Input, Badge } from '@/components/ui';
import { addTask, toggleTask, deleteTask } from '@/lib/actions/learn';
import { Icon } from '@/components/Icon';
import { cn, today } from '@/lib/utils';

type Task = { id: number; title: string; due_date: string | null; note: string | null; done: boolean };

export function PlannerClient({ initialTasks }: { initialTasks: Task[] }) {
  const [tasks, setTasks] = useState(initialTasks);
  const [title, setTitle] = useState('');
  const [due, setDue] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const [monthOffset, setMonthOffset] = useState(0);

  const monthDate = new Date();
  monthDate.setMonth(monthDate.getMonth() + monthOffset);
  const year = monthDate.getFullYear();
  const month = monthDate.getMonth();
  const monthName = monthDate.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const startDow = (firstDay.getDay() + 6) % 7; // Senin = 0
  const dueDates = new Set(tasks.filter((t) => t.due_date).map((t) => t.due_date));

  const overdue = (t: Task) => !t.done && t.due_date && t.due_date < today();

  return (
    <div className="mx-auto max-w-4xl">
      <span className="chip">Study Planner</span>
      <h1 className="mt-3 font-serif text-3xl font-bold">Rencanakan belajarmu</h1>
      <p className="muted mt-2">Catat tugas, deadline, dan pengingat. Semua data tersimpan untuk akunmu sendiri.</p>

      <div className="mt-8 grid gap-6 lg:grid-cols-5">
        {/* Form tambah */}
        <Card className="lg:col-span-2">
          <h2 className="font-serif text-xl font-bold">Tambah tugas</h2>
          <form
            className="mt-4 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              start(async () => {
                setError(null);
                const res = await addTask({ title, due_date: due || null, note: note || null });
                if (res.error) {
                  setError(res.error);
                } else {
                  setTasks([...tasks, { id: Date.now(), title, due_date: due || null, note: note || null, done: false }].sort((a, b) => (a.due_date ?? '9') > (b.due_date ?? '9') ? 1 : -1));
                  setTitle('');
                  setDue('');
                  setNote('');
                }
              });
            }}
          >
            {error && (
              <Notice tone="warn">
                <span role="alert">{error}</span>
              </Notice>
            )}
            <Field label="Judul tugas">
              <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Misal: Latihan soal Bab 3" required maxLength={200} />
            </Field>
            <Field label="Deadline (opsional)">
              <Input type="date" value={due} onChange={(e) => setDue(e.target.value)} />
            </Field>
            <Field label="Catatan (opsional)">
              <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} className="input resize-y" placeholder="Detail tambahan…" maxLength={500} />
            </Field>
            <Button type="submit" loading={pending} className="w-full">
              + Tambah Tugas
            </Button>
          </form>
        </Card>

        {/* Kalender */}
        <Card className="lg:col-span-3">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl font-bold">{monthName}</h2>
            <div className="flex gap-2">
              <button type="button" onClick={() => setMonthOffset(monthOffset - 1)} className="btn-secondary !px-3 !py-1.5 text-xs" aria-label="Bulan sebelumnya">
                ←
              </button>
              <button type="button" onClick={() => setMonthOffset(monthOffset + 1)} className="btn-secondary !px-3 !py-1.5 text-xs" aria-label="Bulan berikutnya">
                →
              </button>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-7 gap-1 text-center text-xs font-bold text-body/60">
            {['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map((d) => (
              <div key={d}>{d}</div>
            ))}
          </div>
          <div className="mt-1 grid grid-cols-7 gap-1">
            {Array.from({ length: startDow }).map((_, i) => (
              <div key={`e${i}`} />
            ))}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(i + 1).padStart(2, '0')}`;
              const isToday = iso === today();
              return (
                <div
                  key={iso}
                  className={cn(
                    'aspect-square rounded-lg border p-1 text-xs',
                    isToday ? 'border-purple bg-lavender font-bold' : 'border-purple/10',
                    dueDates.has(iso) && 'border-honey-deep/60 bg-honey/30'
                  )}
                  title={dueDates.has(iso) ? 'Ada deadline' : ''}
                >
                  {i + 1}
                  {dueDates.has(iso) && <span className="mt-0.5 block h-1.5 w-1.5 rounded-full bg-honey-deep" />}
                </div>
              );
            })}
          </div>
          <p className="muted mt-3 text-xs">Tanda kuning = ada tugas dengan deadline di tanggal tersebut.</p>
        </Card>

        {/* Daftar tugas */}
        <Card className="lg:col-span-5">
          <h2 className="font-serif text-xl font-bold">Daftar tugas ({tasks.length})</h2>
          {tasks.length === 0 ? (
            <div className="mt-4 text-center">
              <Icon name="calendar" size={36} className="mx-auto text-purple/40" />
              <p className="muted mt-3">Belum ada tugas. Tambahkan rencana belajarmu yang pertama!</p>
            </div>
          ) : (
            <ul className="mt-4 space-y-2.5">
              {tasks.map((t) => (
                <li
                  key={t.id}
                  className={cn(
                    'flex flex-wrap items-center gap-3 rounded-2xl border p-4',
                    t.done ? 'border-green-200 bg-green-50 opacity-75' : overdue(t) ? 'border-red-200 bg-red-50' : 'border-purple/15'
                  )}
                >
                  <input
                    type="checkbox"
                    checked={t.done}
                    onChange={(e) => {
                      const done = e.target.checked;
                      setTasks(tasks.map((x) => (x.id === t.id ? { ...x, done } : x)));
                      start(() => toggleTask(t.id, done));
                    }}
                    className="h-5 w-5 rounded accent-purple"
                    aria-label={`Tandai ${t.title} selesai`}
                  />
                  <div className="min-w-0 flex-1">
                    <p className={cn('font-semibold', t.done && 'line-through')}>{t.title}</p>
                    {t.note && <p className="muted truncate text-xs">{t.note}</p>}
                  </div>
                  {t.due_date && <Badge tone={overdue(t) ? 'purple' : 'honey'}>📅 {t.due_date}</Badge>}
                  {overdue(t) && <Badge tone="purple">Terlambat</Badge>}
                  <button
                    type="button"
                    onClick={() => {
                      setTasks(tasks.filter((x) => x.id !== t.id));
                      start(() => deleteTask(t.id));
                    }}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-red-400 hover:bg-red-50"
                    aria-label={`Hapus ${t.title}`}
                  >
                    🗑
                  </button>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
