-- Cole no Supabase: SQL Editor → New query → Run.
-- Cria a tabela do progresso. Cada pessoa só lê e escreve a própria linha (RLS).
create table if not exists public.progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.progress enable row level security;

drop policy if exists "ler o próprio progresso" on public.progress;
create policy "ler o próprio progresso" on public.progress
  for select using (auth.uid() = user_id);

drop policy if exists "criar o próprio progresso" on public.progress;
create policy "criar o próprio progresso" on public.progress
  for insert with check (auth.uid() = user_id);

drop policy if exists "atualizar o próprio progresso" on public.progress;
create policy "atualizar o próprio progresso" on public.progress
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
