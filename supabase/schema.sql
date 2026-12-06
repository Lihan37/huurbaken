-- Run once in the Supabase SQL editor. No anonymous access is granted.
create table if not exists public.leads (
 id uuid primary key default gen_random_uuid(),
 created_at timestamptz not null default now(),
 locale text not null check (locale in ('nl','en')),
 name text not null check (char_length(name) between 2 and 100),
 email text not null check (char_length(email) <= 254),
 phone text not null check (char_length(phone) between 7 and 20),
 city text not null check (char_length(city) between 2 and 100),
 type text not null check (type in ('apartment','house','building','portfolio')),
 rental text not null check (rental in ('rented','partial','vacant')),
 message text check (char_length(message) <= 3000),
 size integer check (size between 1 and 10000000),
 units integer check (units between 1 and 100000),
 preferred text check (preferred in ('','email','phone')),
 privacy_consent boolean not null check (privacy_consent),
 privacy_version text not null
);
alter table public.leads enable row level security;
revoke all on public.leads from anon, authenticated;
grant insert, select, delete on public.leads to service_role;
create table if not exists public.lead_rate_limits (
 key text primary key,
 window_start timestamptz not null default now(),
 attempts integer not null default 1
);
alter table public.lead_rate_limits enable row level security;
revoke all on public.lead_rate_limits from anon, authenticated;
-- Atomic upsert prevents parallel requests bypassing the limit.
create or replace function public.claim_lead_attempt(p_key text)
returns boolean language plpgsql security definer set search_path = public as $$
declare total integer;
begin
 delete from public.lead_rate_limits where window_start <= now() - interval '1 hour';
 insert into public.lead_rate_limits as r (key,window_start,attempts)
 values (p_key,now(),1)
 on conflict (key) do update set
  attempts = case when r.window_start <= now() - interval '1 hour' then 1 else r.attempts+1 end,
  window_start = case when r.window_start <= now() - interval '1 hour' then now() else r.window_start end
 returning attempts into total;
 return total <= 5;
end; $$;
revoke all on function public.claim_lead_attempt(text) from public, anon, authenticated;
grant execute on function public.claim_lead_attempt(text) to service_role;
-- Optional: enable pg_cron and schedule hourly cleanup to enforce retention
-- even while the website receives no requests:
-- select cron.schedule('purge-lead-limits','0 * * * *',
-- $$delete from public.lead_rate_limits where window_start <= now() - interval '1 hour'$$);
