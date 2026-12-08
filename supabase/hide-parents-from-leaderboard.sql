-- Parent accounts no longer appear on the leaderboard (or when someone searches for a friend by username).
-- This keeps your existing public_profiles view exactly as it is and adds one filter to it: people whose account type
-- is 'parent' are left out. Run this ONCE in the Supabase SQL editor. Safe to run again (it does nothing the second time).
do $$
declare def text;
begin
  def := pg_get_viewdef('public.public_profiles'::regclass, true);
  if def ilike '%account_type%' then
    raise notice 'public_profiles already hides parent accounts - nothing to do.';
    return;
  end if;
  def := regexp_replace(def, ';\s*$', '');
  execute 'create or replace view public.public_profiles as select v.* from (' || def || ') v '
       || 'where v.username not in (select p.username from public.profiles p where p.account_type = ''parent'' and p.username is not null)';
end $$;
