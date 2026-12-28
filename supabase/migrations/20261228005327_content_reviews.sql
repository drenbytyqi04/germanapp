-- The teacher's verdict on every test question, explanation and exercise.
-- The texts live in content/bank. The hash ties a verdict to the exact text it was given for.

create function private.is_staff()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where user_id = (select auth.uid()) and role in ('teacher', 'admin') and active
  );
$$;

revoke all on function private.is_staff() from public;
grant execute on function private.is_staff() to authenticated;

create table public.content_reviews (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  item_key text not null unique check (char_length(item_key) between 1 and 80),
  content_hash text not null check (content_hash ~ '^[0-9a-f]{64}$'),
  verdict text not null check (verdict in ('approved', 'change')),
  comment text not null default '' check (char_length(comment) <= 2000),
  reviewed_by uuid references public.profiles (user_id) on delete set null,
  reviewed_at timestamptz not null default now(),
  check (verdict = 'approved' or comment <> '')
);

create index content_reviews_reviewed_by on public.content_reviews (reviewed_by);

-- Who and when come from the session, so nobody can sign for someone else.
create function private.sign_review()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.reviewed_by := auth.uid();
  new.reviewed_at := now();
  return new;
end;
$$;

revoke all on function private.sign_review() from public;

create trigger sign_review
before insert or update of item_key, content_hash, verdict, comment on public.content_reviews
for each row execute function private.sign_review();

alter table public.content_reviews enable row level security;
revoke all on public.content_reviews from anon, authenticated, service_role;
grant select on public.content_reviews to authenticated;
grant insert (item_key, content_hash, verdict, comment) on public.content_reviews to authenticated;
grant update (item_key, content_hash, verdict, comment) on public.content_reviews to authenticated;

create policy "Staff read reviews"
on public.content_reviews for select to authenticated
using ((select private.is_staff()));

create policy "Staff add reviews"
on public.content_reviews for insert to authenticated
with check ((select private.is_staff()));

create policy "Staff change reviews"
on public.content_reviews for update to authenticated
using ((select private.is_staff())) with check ((select private.is_staff()));
