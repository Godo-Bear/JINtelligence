-- Shared (public) tests remember the year level of the student who made them, so students on lower year levels
-- don't see tests made above their level. Run once in the Supabase SQL editor. Safe to run again.
alter table public.public_tests add column if not exists level text;
