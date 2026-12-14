// LearnyBee — shared domain types
export type Mode = 'student' | 'umkm';
export type Locale = 'id' | 'en' | 'ja' | 'ar' | 'ms' | 'ko';

export interface Profile {
  id: string;
  email: string | null;
  full_name: string;
  mode: Mode | null;
  language: Locale;
  target_weekly: number;
  utbk_target: number;
  honey: number;
  best_streak: number;
  created_at: string;
  updated_at: string;
}

export interface ActivityDay {
  user_id: string;
  day: string; // YYYY-MM-DD
}

export interface LessonProgress {
  id: number;
  user_id: string;
  lesson_id: string;
  completed: boolean;
  score: number | null;
  updated_at: string;
}

export interface QuizResult {
  id: number;
  user_id: string;
  topic: string;
  level: string;
  score: number;
  correct: number;
  wrong: number;
  empty: number;
  seconds: number;
  created_at: string;
}

export interface TryoutAttempt {
  id: number;
  user_id: string;
  package_id: string;
  topic: string;
  score: number;
  correct: number;
  wrong: number;
  empty: number;
  seconds: number;
  answers: Record<number, number>;
  created_at: string;
}

export interface PlannerTask {
  id: number;
  user_id: string;
  title: string;
  due_date: string | null;
  note: string | null;
  done: boolean;
  created_at: string;
}

export interface FocusSession {
  id: number;
  user_id: string;
  minutes: number;
  completed: boolean;
  created_at: string;
}

export interface GameScore {
  id: number;
  user_id: string;
  game: 'quick' | 'match';
  score: number;
  honey: number;
  created_at: string;
}

export interface LedgerTx {
  id: number;
  user_id: string;
  type: 'income' | 'expense';
  category: string;
  date: string;
  description: string;
  amount: number;
  created_at: string;
}

export interface AcademyProgress {
  user_id: string;
  chapter: number;
  quiz_score: number | null;
  updated_at: string;
}

export interface TutorMessage {
  id: number;
  user_id: string;
  role: 'user' | 'assistant';
  content: string;
  created_at: string;
}

// ---------- Domain content ----------
export interface QuizQuestion {
  q: string;
  options: string[];
  answer: number;
  /** Pembahasan jawaban. */
  explain?: string;
  /** Alias lama untuk explain. */
  why?: string;
}

export interface Lesson {
  id: string;
  title: string;
  subject: string;
  level: string;
  summary: string;
  terms: { term: string; def: string }[];
  summaryPoints: string[];
  videoUrl: string;
  videoNote: string;
  explanation: string[];
  exercises: { q: string; a: string; hint: string }[];
  quiz: QuizQuestion[];
  beeQa: { q: string; a: string }[];
}

export interface BusinessIdea {
  id: string;
  category: string;
  subcategory: string;
  name: string;
  description: string;
  capital: number;
  margin: number;
  difficulty: 'Mudah' | 'Sedang' | 'Menengah';
  recipe?: string;
  steps?: string;
  tips?: string;
}
