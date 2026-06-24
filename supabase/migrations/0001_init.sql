-- 0001_init.sql — core schema for Cadence
--
-- Every table has Row Level Security enabled with owner-only policies, so even
-- though the anon key ships to the browser, a user can only ever read or write
-- their own rows. This is the security backbone of the app.

create extension if not exists "pgcrypto";

-- ── Tables ───────────────────────────────────────────────────────────────────

-- One profile per auth user.
create table if not exists public.profiles (
  id           uuid primary key references auth.users (id) on delete cascade,
  username     text unique,
  display_name text,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create table if not exists public.habits (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references auth.users (id) on delete cascade,
  name        text not null check (char_length(name) between 1 and 120),
  description text check (char_length(description) <= 1000),
  color       text not null default '#22c55e',
  cadence     text not null default 'daily' check (cadence in ('daily', 'weekly')),
  archived_at timestamptz,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create index if not exists habits_user_id_idx on public.habits (user_id);

create table if not exists public.habit_entries (
  id           uuid primary key default gen_random_uuid(),
  habit_id     uuid not null references public.habits (id) on delete cascade,
  user_id      uuid not null references auth.users (id) on delete cascade,
  completed_on date not null,
  note         text check (char_length(note) <= 500),
  created_at   timestamptz not null default now(),
  -- A habit can only be completed once per day.
  unique (habit_id, completed_on)
);
create index if not exists habit_entries_habit_id_idx on public.habit_entries (habit_id);
create index if not exists habit_entries_user_id_idx on public.habit_entries (user_id);

-- ── Row Level Security ───────────────────────────────────────────────────────

alter table public.profiles      enable row level security;
alter table public.habits        enable row level security;
alter table public.habit_entries enable row level security;

create policy "Profiles are viewable by their owner"
  on public.profiles for select using (auth.uid() = id);
create policy "Users can insert their own profile"
  on public.profiles for insert with check (auth.uid() = id);
create policy "Users can update their own profile"
  on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "Users manage their own habits"
  on public.habits for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users manage their own habit entries"
  on public.habit_entries for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- ── Triggers ─────────────────────────────────────────────────────────────────

-- Create a profile row automatically when a new auth user signs up.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, nullif(new.raw_user_meta_data ->> 'display_name', ''))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Keep `updated_at` current on every update.
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_touch on public.profiles;
create trigger profiles_touch before update on public.profiles
  for each row execute function public.touch_updated_at();

drop trigger if exists habits_touch on public.habits;
create trigger habits_touch before update on public.habits
  for each row execute function public.touch_updated_at();
