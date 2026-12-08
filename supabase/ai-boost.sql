-- AI Boost: students can pay (cash in hand, like the plans) for more AI use each day, for a set time.
-- The offer (price, how much extra, how many months) is set in Admin -> AI usage (whole site) -> "AI Boost offer…".
-- You turn a boost on for someone in Admin -> Accounts -> Manage -> "AI Boost…". It ends by itself.
-- Run once in the Supabase SQL editor (after ai-site-cap.sql). Safe to run again.
alter table public.ai_site_settings add column if not exists boost_price numeric(6,2) not null default 3;
alter table public.ai_site_settings add column if not exists boost_pct int not null default 100 check (boost_pct between 0 and 1000);
alter table public.ai_site_settings add column if not exists boost_months int not null default 1 check (boost_months between 1 and 24);

create table if not exists public.ai_boosts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  pct int not null check (pct between 1 and 1000),
  until timestamptz not null,
  created_at timestamptz not null default now()
);
alter table public.ai_boosts enable row level security;
drop policy if exists "AI boosts: read own" on public.ai_boosts;
drop policy if exists "AI boosts: admin write" on public.ai_boosts;
create policy "AI boosts: read own" on public.ai_boosts for select to authenticated using (auth.uid() = user_id or public.is_admin(auth.uid()));
create policy "AI boosts: admin write" on public.ai_boosts for all to authenticated using (public.is_admin(auth.uid())) with check (public.is_admin(auth.uid()));
