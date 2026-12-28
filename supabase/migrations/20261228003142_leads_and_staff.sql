-- Staff accounts, registrations from the website, and rate limits.
-- Every grant is written out, so the result does not depend on a project's defaults.

create schema if not exists private;
revoke all on schema private from public;

-- Accounts ------------------------------------------------------------------

create table public.profiles (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  user_id uuid not null unique references auth.users (id) on delete cascade,
  role text not null default 'student' check (role in ('student', 'teacher', 'admin', 'family')),
  full_name text not null default '',
  phone text,
  active boolean not null default true
);

-- Every new account starts without any rights. Only the database owner can raise a role.
create function private.create_profile()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (user_id) values (new.id);
  return new;
end;
$$;

create trigger create_profile
after insert on auth.users
for each row execute function private.create_profile();

-- Security definer, so that policies on profiles can ask it without calling themselves.
create function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where user_id = (select auth.uid()) and role = 'admin' and active
  );
$$;

revoke all on function private.create_profile() from public;
revoke all on function private.is_admin() from public;
grant usage on schema private to authenticated;
grant execute on function private.is_admin() to authenticated;

alter table public.profiles enable row level security;
revoke all on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;

create policy "Own profile, or any profile for an admin"
on public.profiles for select to authenticated
using (user_id = (select auth.uid()) or (select private.is_admin()));

-- Registrations -------------------------------------------------------------

create table public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 2 and 80),
  phone_e164 text not null check (phone_e164 ~ '^\+[1-9][0-9]{7,14}$'),
  goal text not null check (goal in ('exam', 'family', 'work', 'training', 'studies', 'general')),
  level text not null check (level in ('A1', 'A2', 'B1', 'B2', 'above_B2', 'unsure')),
  from_test boolean not null default false,
  preferred_time text not null check (preferred_time in ('any', 'morning', 'afternoon', 'evening')),
  status text not null default 'new' check (status in ('new', 'contacted', 'enrolled', 'lost')),
  notes text not null default '' check (char_length(notes) <= 2000),
  consent_at timestamptz not null default now(),
  consent_text text not null
);

create index leads_created_at on public.leads (created_at desc);

alter table public.leads enable row level security;
revoke all on public.leads from anon, authenticated, service_role;
-- The website's server may add a registration but cannot read any back.
grant insert on public.leads to service_role;
grant select, delete on public.leads to authenticated;
grant update (status, notes) on public.leads to authenticated;

create policy "Admins read registrations"
on public.leads for select to authenticated
using ((select private.is_admin()));

create policy "Admins update registrations"
on public.leads for update to authenticated
using ((select private.is_admin())) with check ((select private.is_admin()));

create policy "Admins delete registrations"
on public.leads for delete to authenticated
using ((select private.is_admin()));

-- Rate limits ---------------------------------------------------------------

-- Holds a salted hash of the visitor's address, never the address. Rows older than a day go at the next attempt.
create table public.rate_limits (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  key_hash text not null,
  window_start timestamptz not null,
  count integer not null default 1,
  unique (key_hash, window_start)
);

create index rate_limits_window_start on public.rate_limits (window_start);

alter table public.rate_limits enable row level security;
revoke all on public.rate_limits from anon, authenticated, service_role;

-- Counts one attempt and says whether it is still allowed.
create function public.take_rate_limit(p_key_hash text, p_limit integer, p_window_seconds integer)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  used integer;
begin
  delete from public.rate_limits where window_start < now() - interval '1 day';

  insert into public.rate_limits as existing (key_hash, window_start)
  values (
    p_key_hash,
    to_timestamp(floor(extract(epoch from now()) / p_window_seconds) * p_window_seconds)
  )
  on conflict (key_hash, window_start) do update set count = existing.count + 1
  returning existing.count into used;

  return used <= p_limit;
end;
$$;

revoke all on function public.take_rate_limit(text, integer, integer) from public, anon, authenticated;
grant execute on function public.take_rate_limit(text, integer, integer) to service_role;
