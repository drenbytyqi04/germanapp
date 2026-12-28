-- Proves who can and cannot reach the data. Any failed check stops the run.
create function pg_temp.denied(statement text) returns void language plpgsql as $$
begin
  execute statement;
  raise exception 'Should have been denied: %', statement;
exception when insufficient_privilege then null;
end $$;
create function pg_temp.check_that(what text, ok boolean) returns void language plpgsql as $$
begin if ok is not true then raise exception 'Failed: %', what; end if; end $$;

insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-00000000000a', 'admin@example.test'),
  ('00000000-0000-0000-0000-00000000000b', 'student@example.test'),
  ('00000000-0000-0000-0000-00000000000c', 'former-admin@example.test'),
  ('00000000-0000-0000-0000-00000000000d', 'teacher@example.test');
select pg_temp.check_that('new accounts are students', (select bool_and(role = 'student') and count(*) = 4 from public.profiles));
update public.profiles set role = 'admin' where user_id::text like '%a' or user_id::text like '%c';
update public.profiles set role = 'teacher' where user_id::text like '%d';
update public.profiles set active = false where user_id::text like '%c';

\set lead 'insert into public.leads (name, phone_e164, goal, level, preferred_time, consent_text) values (''Test'', ''+38344000000'', ''exam'', ''B1'', ''any'', ''yes'')'
\set review 'insert into public.content_reviews (item_key, content_hash, verdict) values (''a1-g1'', repeat(''a'', 64), ''approved'')'

-- The website's server: adds registrations, reads nothing back.
set role service_role;
:lead;
select pg_temp.denied('select * from public.leads');
select pg_temp.denied('select * from public.rate_limits');
select pg_temp.denied('select * from public.content_reviews');
select pg_temp.check_that('first two attempts pass', public.take_rate_limit('x', 2, 3600) and public.take_rate_limit('x', 2, 3600));
select pg_temp.check_that('third attempt is refused', not public.take_rate_limit('x', 2, 3600));
select pg_temp.check_that('another visitor is not affected', public.take_rate_limit('y', 2, 3600));

\set call 'select public.start_ai_call(''exam_turn'', gen_random_uuid(), ''p'', ''m'', 60, 100)'
select pg_temp.denied('select * from public.ai_usage');
select public.start_ai_call('exam_turn', gen_random_uuid(), 'p', 'm', 60, 100) as call_id \gset
select pg_temp.check_that('the budget covers the first call', :'call_id' <> '');
select pg_temp.check_that('a second call would pass the budget', public.start_ai_call('exam_turn', gen_random_uuid(), 'p', 'm', 60, 100) is null);
select public.finish_ai_call(:'call_id', 10, 5, 1.5, 20);
select public.finish_ai_call(:'call_id', 0, 0, 0, 0);
select pg_temp.check_that('the real cost frees the rest', public.start_ai_call('exam_turn', gen_random_uuid(), 'p', 'm', 60, 100) is not null);
select pg_temp.check_that('no budget means no paid call', public.start_ai_call('exam_turn', gen_random_uuid(), 'p', 'm', 1, 0) is null);
select pg_temp.check_that('free samples always run', public.start_ai_call('exam_speech', gen_random_uuid(), 'p', 'm', 0, 0) is not null);

-- Anonymous visitors: nothing at all.
set role anon;
select pg_temp.denied('select * from public.leads');
select pg_temp.denied(:'lead');
select pg_temp.denied('select * from public.profiles');
select pg_temp.denied('select * from public.rate_limits');
select pg_temp.denied('select public.take_rate_limit(''x'', 1, 60)');
select pg_temp.denied('select * from public.content_reviews');
select pg_temp.denied(:'review');
select pg_temp.denied('select * from public.ai_usage');
select pg_temp.denied('select * from public.ai_usage_daily');
select pg_temp.denied(:'call');

-- A teacher: reviews the questions, signed by the session, and sees no registrations.
set role authenticated;
set request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000d';
:review;
select pg_temp.check_that('the review is signed', (select reviewed_by::text like '%d' from public.content_reviews));
insert into public.content_reviews (item_key, content_hash, verdict, comment) values ('a1-g1', repeat('b', 64), 'change', 'Fix')
  on conflict (item_key) do update set item_key = excluded.item_key, content_hash = excluded.content_hash, verdict = excluded.verdict, comment = excluded.comment;
select pg_temp.check_that('a new verdict replaces the old one', (select count(*) = 1 and min(verdict) = 'change' from public.content_reviews));
select pg_temp.denied('update public.content_reviews set reviewed_by = null');
select pg_temp.denied('delete from public.content_reviews');
select pg_temp.check_that('teacher sees no registrations', (select count(*) = 0 from public.leads));
select pg_temp.check_that('teacher sees no AI costs', (select count(*) = 0 from public.ai_usage_daily));
select pg_temp.denied(:'call');
select pg_temp.check_that('teacher sees one profile', (select count(*) = 1 from public.profiles));
select pg_temp.denied('update public.profiles set role = ''admin''');

-- A student: only their own profile, and no way to become more.
set role authenticated;
set request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000b';
select pg_temp.check_that('student sees one profile', (select count(*) = 1 from public.profiles));
select pg_temp.check_that('student sees no registrations', (select count(*) = 0 from public.leads));
select pg_temp.denied('update public.profiles set role = ''admin''');
select pg_temp.denied(:'lead');
select pg_temp.denied('select public.take_rate_limit(''x'', 1, 60)');
select pg_temp.check_that('student sees no AI costs', (select count(*) = 0 from public.ai_usage));
select pg_temp.denied(:'call');
select pg_temp.check_that('student sees no reviews', (select count(*) = 0 from public.content_reviews));
select pg_temp.denied(:'review');
update public.leads set status = 'lost';
delete from public.leads;

-- An admin who was switched off.
set request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000c';
select pg_temp.check_that('inactive admin sees no registrations', (select count(*) = 0 from public.leads));

-- An admin.
set request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000a';
select pg_temp.check_that('admin sees the untouched registration', (select count(*) = 1 and min(status) = 'new' from public.leads));
select pg_temp.check_that('admin sees the AI costs', (select calls = 2 and cost_micros = 80 and audio_seconds = 1.5 from public.ai_usage_daily where feature = 'exam_turn'));
select pg_temp.denied('delete from public.ai_usage');
select pg_temp.check_that('admin sees all profiles', (select count(*) = 4 from public.profiles));
update public.leads set status = 'contacted', notes = 'Called';
select pg_temp.check_that('admin changes the status', (select min(status) = 'contacted' from public.leads));
select pg_temp.denied('update public.leads set phone_e164 = ''+38344111111''');
select pg_temp.denied('update public.profiles set role = ''admin''');
delete from public.leads;
select pg_temp.check_that('admin deletes on request', (select count(*) = 0 from public.leads));

reset role;
select pg_temp.check_that('row level security is on everywhere',
  (select bool_and(relrowsecurity) from pg_class where relnamespace = 'public'::regnamespace and relkind = 'r'));
\echo 'Access checks passed'
