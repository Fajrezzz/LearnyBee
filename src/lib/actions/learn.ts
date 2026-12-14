'use server';

import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { streakFromDays, today } from '@/lib/utils';

async function requireUser() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');
  return { supabase, uid: user.id };
}

/** Record today as an active learning day and keep the streak record fresh. */
export async function markActivity(): Promise<void> {
  const { supabase, uid } = await requireUser();
  await supabase.from('lb_activity_days').upsert({ user_id: uid, day: today() }, { onConflict: 'user_id,day' });
  const { data: days } = await supabase.from('lb_activity_days').select('day').eq('user_id', uid);
  const streak = streakFromDays((days ?? []).map((d) => d.day));
  const { data: prof } = await supabase.from('lb_profiles').select('best_streak').eq('id', uid).maybeSingle();
  if (streak > (prof?.best_streak ?? 0)) {
    await supabase.from('lb_profiles').update({ best_streak: streak }).eq('id', uid);
  }
}

export async function saveLessonProgress(lessonId: string, completed: boolean, score: number | null): Promise<void> {
  const { supabase, uid } = await requireUser();
  await supabase
    .from('lb_lesson_progress')
    .upsert({ user_id: uid, lesson_id: lessonId, completed, score }, { onConflict: 'user_id,lesson_id' });
  if (completed) await markActivity();
  revalidatePath('/app/student');
}

export async function saveQuizResult(input: {
  topic: string;
  level: string;
  score: number;
  correct: number;
  wrong: number;
  empty: number;
  seconds: number;
  honey: number;
}): Promise<void> {
  const { supabase, uid } = await requireUser();
  await supabase.from('lb_quiz_results').insert({
    user_id: uid,
    topic: input.topic,
    level: input.level,
    score: input.score,
    correct: input.correct,
    wrong: input.wrong,
    empty: input.empty,
    seconds: input.seconds,
  });
  if (input.honey > 0) await addHoney(input.honey);
  await markActivity();
}

export async function saveGameScore(input: { game: 'quick' | 'match'; score: number; honey: number }): Promise<void> {
  const { supabase, uid } = await requireUser();
  await supabase.from('lb_game_scores').insert({ user_id: uid, game: input.game, score: input.score, honey: input.honey });
  if (input.honey > 0) await addHoney(input.honey);
  await markActivity();
}

export async function saveFocusSession(input: { minutes: number; completed: boolean }): Promise<void> {
  const { supabase, uid } = await requireUser();
  await supabase.from('lb_focus_sessions').insert({ user_id: uid, minutes: input.minutes, completed: input.completed });
  if (input.completed) await markActivity();
}

export async function saveTryoutAttempt(input: {
  package_id: string;
  topic: string;
  score: number;
  correct: number;
  wrong: number;
  empty: number;
  seconds: number;
  answers: Record<number, number>;
  honey: number;
}): Promise<void> {
  const { supabase, uid } = await requireUser();
  await supabase.from('lb_tryout_attempts').insert({
    user_id: uid,
    package_id: input.package_id,
    topic: input.topic,
    score: input.score,
    correct: input.correct,
    wrong: input.wrong,
    empty: input.empty,
    seconds: input.seconds,
    answers: input.answers,
  });
  if (input.honey > 0) await addHoney(input.honey);
  await markActivity();
}

async function addHoney(n: number) {
  const { supabase, uid } = await requireUser();
  const { data } = await supabase.from('lb_profiles').select('honey').eq('id', uid).maybeSingle();
  await supabase.from('lb_profiles').update({ honey: (data?.honey ?? 0) + n }).eq('id', uid);
}

export async function addTask(input: { title: string; due_date: string | null; note: string | null }): Promise<{ error: string | null }> {
  const { supabase, uid } = await requireUser();
  const title = input.title.trim();
  if (!title) return { error: 'Judul tugas tidak boleh kosong.' };
  if (title.length > 200) return { error: 'Judul terlalu panjang (maks 200 karakter).' };
  await supabase.from('lb_tasks').insert({ user_id: uid, title, due_date: input.due_date || null, note: input.note || null });
  revalidatePath('/app/student/planner');
  return { error: null };
}

export async function toggleTask(id: number, done: boolean): Promise<void> {
  const { supabase, uid } = await requireUser();
  await supabase.from('lb_tasks').update({ done }).eq('id', id).eq('user_id', uid);
  revalidatePath('/app/student/planner');
}

export async function deleteTask(id: number): Promise<void> {
  const { supabase, uid } = await requireUser();
  await supabase.from('lb_tasks').delete().eq('id', id).eq('user_id', uid);
  revalidatePath('/app/student/planner');
}

export async function saveAcademyQuiz(chapter: number, score: number): Promise<void> {
  const { supabase, uid } = await requireUser();
  await supabase
    .from('lb_academy_progress')
    .upsert({ user_id: uid, chapter, quiz_score: score }, { onConflict: 'user_id,chapter' });
  await markActivity();
}

export async function saveTutorMessage(role: 'user' | 'assistant', content: string): Promise<void> {
  const { supabase, uid } = await requireUser();
  if (!content.trim() || content.length > 8000) return;
  await supabase.from('lb_tutor_messages').insert({ user_id: uid, role, content: content.slice(0, 8000) });
}

export async function clearTutorMessages(): Promise<void> {
  const { supabase, uid } = await requireUser();
  await supabase.from('lb_tutor_messages').delete().eq('user_id', uid);
  revalidatePath('/app/student/tutor');
}
