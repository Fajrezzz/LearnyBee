-- LearnyBee — Supabase schema (Postgres)
-- Prefix lb_ karena project ini berbagi instance dengan aplikasi lain.
-- Semua tabel pengguna memakai RLS: setiap akun hanya dapat mengakses datanya sendiri.

create table if not exists public.lb_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text not null default '',
  mode text check (mode in ('student','umkm')),
  language text not null default 'id',
  target_weekly int not null default 3,
  utbk_target int not null default 80,
  honey int not null default 0,
  best_streak int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.lb_activity_days (
  user_id uuid not null references auth.users(id) on delete cascade,
  day date not null,
  primary key (user_id, day)
);

create table if not exists public.lb_lesson_progress (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id text not null,
  completed boolean not null default false,
  score int,
  updated_at timestamptz not null default now(),
  unique (user_id, lesson_id)
);

create table if not exists public.lb_quiz_results (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  topic text not null,
  level text not null,
  score int not null,
  correct int not null,
  wrong int not null,
  empty int not null,
  seconds int not null,
  created_at timestamptz not null default now()
);

create table if not exists public.lb_tryout_attempts (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  package_id text not null,
  topic text not null,
  score int not null,
  correct int not null,
  wrong int not null,
  empty int not null,
  seconds int not null,
  answers jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.lb_tasks (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  due_date date,
  note text,
  done boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.lb_focus_sessions (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  minutes int not null,
  completed boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.lb_game_scores (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  game text not null check (game in ('quick','match')),
  score int not null,
  honey int not null,
  created_at timestamptz not null default now()
);

create table if not exists public.lb_ledger (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  type text not null check (type in ('income','expense')),
  category text not null,
  date date not null,
  description text not null,
  amount bigint not null check (amount >= 0),
  created_at timestamptz not null default now()
);

create table if not exists public.lb_idea_favorites (
  user_id uuid not null references auth.users(id) on delete cascade,
  idea_id text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, idea_id)
);

create table if not exists public.lb_academy_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  chapter int not null,
  quiz_score int,
  updated_at timestamptz not null default now(),
  primary key (user_id, chapter)
);

create table if not exists public.lb_tutor_messages (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('user','assistant')),
  content text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.lb_contact_messages (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 1 and 200),
  email text not null check (char_length(email) between 3 and 320),
  message text not null check (char_length(message) between 1 and 5000),
  created_at timestamptz not null default now()
);

-- Indexes
create index if not exists lb_quiz_results_user_idx on public.lb_quiz_results (user_id, created_at desc);
create index if not exists lb_tryout_user_idx on public.lb_tryout_attempts (user_id, created_at desc);
create index if not exists lb_ledger_user_idx on public.lb_ledger (user_id, date desc);
create index if not exists lb_tasks_user_idx on public.lb_tasks (user_id, due_date);
create index if not exists lb_tutor_user_idx on public.lb_tutor_messages (user_id, created_at);
create index if not exists lb_activity_user_idx on public.lb_activity_days (user_id, day desc);

-- Updated_at maintenance
create or replace function public.lb_touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

drop trigger if exists lb_profiles_touch on public.lb_profiles;
create trigger lb_profiles_touch before update on public.lb_profiles
  for each row execute function public.lb_touch_updated_at();
drop trigger if exists lb_lesson_touch on public.lb_lesson_progress;
create trigger lb_lesson_touch before update on public.lb_lesson_progress
  for each row execute function public.lb_touch_updated_at();
drop trigger if exists lb_academy_touch on public.lb_academy_progress;
create trigger lb_academy_touch before update on public.lb_academy_progress
  for each row execute function public.lb_touch_updated_at();

-- Auto-create profile on signup
create or replace function public.lb_handle_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.lb_profiles (id, email, full_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'name', ''))
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists lb_on_auth_user_created on auth.users;
create trigger lb_on_auth_user_created after insert on auth.users
  for each row execute function public.lb_handle_new_user();

-- Account deletion (cascades to all lb_* data)
create or replace function public.lb_delete_my_account()
returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then
    raise exception 'not authenticated';
  end if;
  delete from auth.users where id = auth.uid();
end $$;

revoke all on function public.lb_delete_my_account() from public, anon;
grant execute on function public.lb_delete_my_account() to authenticated;

-- Row Level Security
alter table public.lb_profiles enable row level security;
alter table public.lb_activity_days enable row level security;
alter table public.lb_lesson_progress enable row level security;
alter table public.lb_quiz_results enable row level security;
alter table public.lb_tryout_attempts enable row level security;
alter table public.lb_tasks enable row level security;
alter table public.lb_focus_sessions enable row level security;
alter table public.lb_game_scores enable row level security;
alter table public.lb_ledger enable row level security;
alter table public.lb_idea_favorites enable row level security;
alter table public.lb_academy_progress enable row level security;
alter table public.lb_tutor_messages enable row level security;
alter table public.lb_contact_messages enable row level security;

do $$
declare t text;
begin
  foreach t in array array['lb_profiles','lb_activity_days','lb_lesson_progress','lb_quiz_results',
    'lb_tryout_attempts','lb_tasks','lb_focus_sessions','lb_game_scores','lb_ledger',
    'lb_idea_favorites','lb_academy_progress','lb_tutor_messages']
  loop
    execute format('drop policy if exists %I_select_own on public.%I', t, t);
    execute format('create policy %I_select_own on public.%I for select to authenticated using (auth.uid() = user_id)', t, t);
    execute format('drop policy if exists %I_insert_own on public.%I', t, t);
    execute format('create policy %I_insert_own on public.%I for insert to authenticated with check (auth.uid() = user_id)', t, t);
    execute format('drop policy if exists %I_update_own on public.%I', t, t);
    execute format('create policy %I_update_own on public.%I for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id)', t, t);
    execute format('drop policy if exists %I_delete_own on public.%I', t, t);
    execute format('create policy %I_delete_own on public.%I for delete to authenticated using (auth.uid() = user_id)', t, t);
  end loop;
end $$;

-- lb_profiles uses id (auth user id) instead of user_id
drop policy if exists lb_profiles_select_own on public.lb_profiles;
create policy lb_profiles_select_own on public.lb_profiles for select to authenticated using (auth.uid() = id);
drop policy if exists lb_profiles_insert_own on public.lb_profiles;
create policy lb_profiles_insert_own on public.lb_profiles for insert to authenticated with check (auth.uid() = id);
drop policy if exists lb_profiles_update_own on public.lb_profiles;
create policy lb_profiles_update_own on public.lb_profiles for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);
drop policy if exists lb_profiles_delete_own on public.lb_profiles;
create policy lb_profiles_delete_own on public.lb_profiles for delete to authenticated using (auth.uid() = id);

-- Contact form: public insert only (validated), no public reads
drop policy if exists lb_contact_insert_anyone on public.lb_contact_messages;
create policy lb_contact_insert_anyone on public.lb_contact_messages
  for insert to anon, authenticated with check (true);
