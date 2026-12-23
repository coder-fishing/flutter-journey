create table public.lesson_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id text not null,
  status text not null check (status in ('not_started', 'in_progress', 'completed')),
  completed_at timestamptz,
  last_visited_at timestamptz,
  primary key (user_id, lesson_id),
  check ((status = 'completed') = (completed_at is not null))
);

create table public.personal_notes (
  user_id uuid not null references auth.users(id) on delete cascade,
  id uuid not null,
  lesson_id text not null,
  title text not null check (char_length(title) <= 200),
  content text not null check (char_length(content) <= 100000),
  created_at timestamptz not null,
  updated_at timestamptz not null,
  primary key (user_id, id)
);

create index personal_notes_user_lesson_updated_idx
  on public.personal_notes (user_id, lesson_id, updated_at desc);

create table public.user_preferences (
  user_id uuid primary key references auth.users(id) on delete cascade,
  preferences jsonb not null check (jsonb_typeof(preferences) = 'object')
);

alter table public.lesson_progress enable row level security;
alter table public.personal_notes enable row level security;
alter table public.user_preferences enable row level security;

create policy "Own progress" on public.lesson_progress for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "Own notes" on public.personal_notes for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "Own preferences" on public.user_preferences for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

grant select, insert, update, delete on public.lesson_progress, public.personal_notes, public.user_preferences to authenticated;

create function public.read_journey_snapshot()
returns jsonb
language sql stable security invoker set search_path = ''
as $$
  select jsonb_build_object(
    'progress', coalesce((select jsonb_agg(to_jsonb(p) - 'user_id') from public.lesson_progress p where p.user_id = (select auth.uid())), '[]'::jsonb),
    'notes', coalesce((select jsonb_agg(to_jsonb(n) - 'user_id') from public.personal_notes n where n.user_id = (select auth.uid())), '[]'::jsonb),
    'preferences', (select to_jsonb(pref) - 'user_id' from public.user_preferences pref where pref.user_id = (select auth.uid()))
  );
$$;

create function public.write_journey_snapshot(snapshot jsonb)
returns void
language plpgsql security invoker set search_path = ''
as $$
declare
  actor uuid := auth.uid();
begin
  if actor is null then
    raise exception 'An authenticated user is required';
  end if;

  if snapshot->>'version' is distinct from '1'
     or jsonb_typeof(snapshot->'preferences') is distinct from 'object'
     or jsonb_typeof(snapshot->'progress') is distinct from 'object'
     or jsonb_typeof(snapshot->'notes') is distinct from 'array' then
    raise exception 'Invalid snapshot';
  end if;

  -- This row serializes full snapshot replacements for the same user.
  insert into public.user_preferences (user_id, preferences)
    values (actor, snapshot->'preferences')
    on conflict (user_id) do update set preferences = excluded.preferences;

  delete from public.lesson_progress where user_id = actor;
  insert into public.lesson_progress (user_id, lesson_id, status, completed_at, last_visited_at)
    select actor, item->>'lessonId', item->>'status', (item->>'completedAt')::timestamptz, (item->>'lastVisitedAt')::timestamptz
    from jsonb_each(snapshot->'progress') as progress(lesson_id, item);

  delete from public.personal_notes where user_id = actor;
  insert into public.personal_notes (user_id, id, lesson_id, title, content, created_at, updated_at)
    select actor, (item->>'id')::uuid, item->>'lessonId', item->>'title', item->>'content', (item->>'createdAt')::timestamptz, (item->>'updatedAt')::timestamptz
    from jsonb_array_elements(snapshot->'notes') as note(item);
end;
$$;

revoke all on function public.read_journey_snapshot() from public, anon;
revoke all on function public.write_journey_snapshot(jsonb) from public, anon;
grant execute on function public.read_journey_snapshot() to authenticated;
grant execute on function public.write_journey_snapshot(jsonb) to authenticated;
