-- REFERRAL REWARD: invite a friend, and when their plan is active you both get 500 points.
-- Run this once in the Supabase SQL editor (paste it all, then Run). Safe to run again.
-- Points themselves are still saved by the app as usual; these functions only record who invited whom,
-- and hand out each reward exactly once (the referrer is capped at 20 rewards).
create table if not exists public.referrals (
  referred_id uuid primary key references public.profiles(id) on delete cascade,
  referrer_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  referrer_paid boolean not null default false,
  friend_paid boolean not null default false,
  check (referred_id <> referrer_id)
);
create index if not exists referrals_referrer_idx on public.referrals (referrer_id);
alter table public.referrals enable row level security;
drop policy if exists "Referrals: see your own" on public.referrals;
create policy "Referrals: see your own" on public.referrals for select to authenticated
  using (referrer_id = auth.uid() or referred_id = auth.uid() or public.is_admin(auth.uid()));
-- No insert/update policies on purpose: everything goes through the functions below.

-- A friend signed up with a code (the first 8 letters of the inviter's id). Records it once.
create or replace function public.apply_referral(code text) returns boolean
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); ref uuid; n int;
begin
  if me is null or code is null or code !~ '^[0-9a-fA-F]{8}$' then return false; end if;
  if exists (select 1 from public.referrals where referred_id = me) then return false; end if;
  if not exists (select 1 from public.profiles where id = me) then return false; end if;
  select count(*) into n from public.profiles where replace(id::text, '-', '') like lower(code) || '%' and coalesce(deleted, false) = false;
  if n <> 1 then return false; end if;
  select id into ref from public.profiles where replace(id::text, '-', '') like lower(code) || '%' and coalesce(deleted, false) = false;
  if ref = me then return false; end if;
  if exists (select 1 from public.referrals where referred_id = ref and referrer_id = me) then return false; end if;
  insert into public.referrals (referred_id, referrer_id) values (me, ref) on conflict do nothing;
  return true;
end $$;

-- The inviter collects: how many friends have an active (paid) plan that hasn't been paid out yet (max 20 in total).
create or replace function public.claim_referral_rewards() returns int
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); paid int; due int; take int;
begin
  if me is null then return 0; end if;
  select count(*) into paid from public.referrals where referrer_id = me and referrer_paid;
  select count(*) into due from public.referrals r join public.profiles p on p.id = r.referred_id
    where r.referrer_id = me and not r.referrer_paid and p.has_paid and coalesce(p.deleted, false) = false;
  take := greatest(0, least(due, 20 - paid));
  if take = 0 then return 0; end if;
  update public.referrals set referrer_paid = true where referred_id in (
    select r.referred_id from public.referrals r join public.profiles p on p.id = r.referred_id
    where r.referrer_id = me and not r.referrer_paid and p.has_paid and coalesce(p.deleted, false) = false
    order by r.created_at limit take);
  return take;
end $$;

-- The friend collects their own bonus once their plan is active.
create or replace function public.claim_referral_bonus() returns boolean
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); got uuid;
begin
  if me is null then return false; end if;
  update public.referrals set friend_paid = true
    where referred_id = me and not friend_paid and exists (select 1 from public.profiles p where p.id = me and p.has_paid)
    returning referred_id into got;
  return got is not null;
end $$;

-- Numbers for the Invite card: friends who signed up, friends with an active plan, rewards collected.
create or replace function public.referral_status() returns table (invited int, active int, rewarded int)
language sql security definer set search_path = public as $$
  select count(*)::int,
         count(*) filter (where p.has_paid)::int,
         count(*) filter (where r.referrer_paid)::int
  from public.referrals r join public.profiles p on p.id = r.referred_id
  where r.referrer_id = auth.uid();
$$;
grant execute on function public.apply_referral(text) to authenticated;
grant execute on function public.claim_referral_rewards() to authenticated;
grant execute on function public.claim_referral_bonus() to authenticated;
grant execute on function public.referral_status() to authenticated;
