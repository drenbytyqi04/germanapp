-- What every AI call cost, and the daily budget that stops new ones.
-- Holds no text, no audio and nothing about the visitor.

create table public.ai_usage (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  finished_at timestamptz,
  session_ref uuid not null,
  feature text not null check (feature in ('exam_transcription', 'exam_turn', 'exam_evaluation', 'exam_speech')),
  provider text not null,
  model text not null,
  input_units integer not null default 0 check (input_units >= 0),
  output_units integer not null default 0 check (output_units >= 0),
  audio_seconds numeric(8, 2) not null default 0 check (audio_seconds >= 0),
  -- Millionths of a euro. Until the call ends this is the most it can cost.
  cost_estimate_micros bigint not null check (cost_estimate_micros >= 0)
);

create index ai_usage_created_at on public.ai_usage (created_at);

alter table public.ai_usage enable row level security;
revoke all on public.ai_usage from anon, authenticated, service_role;
grant select on public.ai_usage to authenticated;

create policy "Admins read the AI usage"
on public.ai_usage for select to authenticated
using ((select private.is_admin()));

-- The school's day, not the server's.
create function private.school_day(moment timestamptz)
returns date
language sql
stable
set search_path = ''
as $$ select (moment at time zone 'Europe/Belgrade')::date $$;

revoke all on function private.school_day(timestamptz) from public;
grant execute on function private.school_day(timestamptz) to authenticated;

-- Sets the money aside before the call. Returns null when the day's budget does not cover it.
create function public.start_ai_call(
  p_feature text,
  p_session_ref uuid,
  p_provider text,
  p_model text,
  p_max_cost_micros bigint,
  p_daily_budget_micros bigint
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  spent bigint;
  call_id uuid;
begin
  -- One at a time, so that calls made together cannot pass the budget.
  perform pg_advisory_xact_lock(hashtext('ai_budget'));

  select coalesce(sum(cost_estimate_micros), 0) into spent
  from public.ai_usage
  where created_at >= private.school_day(now())::timestamp at time zone 'Europe/Belgrade';

  if p_max_cost_micros > 0 and spent + p_max_cost_micros > p_daily_budget_micros then
    return null;
  end if;

  insert into public.ai_usage (feature, session_ref, provider, model, cost_estimate_micros)
  values (p_feature, p_session_ref, p_provider, p_model, p_max_cost_micros)
  returning id into call_id;
  return call_id;
end;
$$;

-- Replaces the amount set aside with what the call really used. Works once per call.
create function public.finish_ai_call(
  p_id uuid,
  p_input_units integer,
  p_output_units integer,
  p_audio_seconds numeric,
  p_cost_micros bigint
)
returns void
language sql
security definer
set search_path = ''
as $$
  update public.ai_usage
  set finished_at = now(),
      input_units = p_input_units,
      output_units = p_output_units,
      audio_seconds = p_audio_seconds,
      cost_estimate_micros = p_cost_micros
  where id = p_id and finished_at is null;
$$;

revoke all on function public.start_ai_call(text, uuid, text, text, bigint, bigint) from public, anon, authenticated;
revoke all on function public.finish_ai_call(uuid, integer, integer, numeric, bigint) from public, anon, authenticated;
grant execute on function public.start_ai_call(text, uuid, text, text, bigint, bigint) to service_role;
grant execute on function public.finish_ai_call(uuid, integer, integer, numeric, bigint) to service_role;

-- One line per day and feature for the panel. The caller's own rights apply.
create view public.ai_usage_daily with (security_invoker = true) as
select
  private.school_day(created_at) as day,
  feature,
  count(*)::integer as calls,
  sum(audio_seconds)::double precision as audio_seconds,
  sum(cost_estimate_micros)::bigint as cost_micros
from public.ai_usage
group by 1, 2;

revoke all on public.ai_usage_daily from anon, authenticated, service_role;
grant select on public.ai_usage_daily to authenticated;
