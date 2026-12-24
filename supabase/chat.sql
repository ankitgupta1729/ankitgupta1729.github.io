-- Polymath chat: community rooms and private messages.
-- Paste into the Supabase SQL editor and run. It can be run again safely.
-- Clients can only read, and only what the policies allow. Every change goes through a function that checks it.

create table if not exists public.chat_channels (
  id uuid primary key default gen_random_uuid(),
  slug text unique,                       -- rooms only
  dm_key text unique,                     -- private chats only: both people's ids, in order
  name text, about text, sort int not null default 100,
  last_at timestamptz not null default now(),
  check ((slug is null) <> (dm_key is null))
);
create table if not exists public.chat_members (
  channel_id uuid not null references public.chat_channels on delete cascade,
  user_id uuid not null references auth.users on delete cascade,
  state text not null default 'open' check (state in ('open', 'request', 'hidden')),
  read_at timestamptz not null default now(),
  primary key (channel_id, user_id)
);
create index if not exists chat_members_user on public.chat_members (user_id);
create table if not exists public.chat_messages (
  id bigint generated always as identity primary key,
  channel_id uuid not null references public.chat_channels on delete cascade,
  user_id uuid not null references auth.users on delete cascade,
  body text not null check (char_length(body) <= 4000),
  reply_to bigint references public.chat_messages on delete set null,
  created_at timestamptz not null default now(),
  edited_at timestamptz, deleted_at timestamptz
);
create index if not exists chat_messages_channel on public.chat_messages (channel_id, id desc);
create index if not exists chat_messages_user on public.chat_messages (user_id, created_at desc);
create index if not exists chat_messages_reply on public.chat_messages (reply_to);
create table if not exists public.chat_reactions (
  message_id bigint not null references public.chat_messages on delete cascade,
  user_id uuid not null references auth.users on delete cascade,
  emoji text not null check (emoji in ('👍', '❤️', '😂', '🎉', '🤔', '🙏')),
  primary key (message_id, user_id, emoji)
);
create table if not exists public.chat_blocks (
  blocker uuid not null references auth.users on delete cascade,
  blocked uuid not null references auth.users on delete cascade,
  primary key (blocker, blocked), check (blocker <> blocked)
);
create index if not exists chat_blocks_blocked on public.chat_blocks (blocked);
create table if not exists public.chat_reports (
  id bigint generated always as identity primary key,
  message_id bigint not null references public.chat_messages on delete cascade,
  reporter uuid not null references auth.users on delete cascade,
  reason text not null check (char_length(reason) between 1 and 500),
  copy text not null,                     -- the words as they stood when reported
  created_at timestamptz not null default now(), done_at timestamptz,
  unique (message_id, reporter)
);
create table if not exists public.chat_people (  -- settings, and who moderates or is muted
  user_id uuid primary key references auth.users on delete cascade,
  accepts boolean not null default true, moderator boolean not null default false, muted_until timestamptz
);

insert into public.chat_channels (slug, name, about, sort) values
  ('lobby', 'Community', 'Say hello, share a thought, ask anything', 1),
  ('ideas', 'Ideas', 'Things worth building, testing or arguing about', 2),
  ('updates', 'Updates', 'What you learned, made or finished', 3),
  ('help', 'Help and issues', 'Stuck, or something on the site is broken', 4),
  ('exams', 'Exam preparation', 'GATE, JEE, NEET, ISI, CMI, TIFR and the rest', 5),
  ('interviews', 'Interviews and jobs', 'Questions, practice partners and experiences', 6),
  ('ai', 'AI and code', 'Models, papers, bugs and projects', 7)
on conflict (slug) do update set name = excluded.name, about = excluded.about, sort = excluded.sort;

-- Checks used by the policies
create or replace function public.chat_can_read(c uuid) returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.chat_channels where id = c and slug is not null)
      or exists (select 1 from public.chat_members where channel_id = c and user_id = (select auth.uid())) $$;
create or replace function public.chat_is_mod() returns boolean language sql stable security definer set search_path = '' as $$
  select coalesce((select moderator from public.chat_people where user_id = (select auth.uid())), false) $$;
create or replace function public.chat_topic_ok(t text, sending boolean) returns boolean language plpgsql stable security definer set search_path = '' as $$
begin  -- chat:<channel> and user:<me> only ever carry what the database sends; live:<channel> carries who is here and typing
  if (select auth.uid()) is null then return false; end if;
  if t = 'user:' || (select auth.uid())::text then return not sending; end if;
  if t ~ '^chat:[0-9a-f-]{36}$' then return not sending and public.chat_can_read(substr(t, 6)::uuid); end if;
  if t ~ '^live:[0-9a-f-]{36}$' then return public.chat_can_read(substr(t, 6)::uuid); end if;
  return false;
exception when others then return false;
end $$;

alter table public.chat_channels enable row level security;
alter table public.chat_members enable row level security;
alter table public.chat_messages enable row level security;
alter table public.chat_reactions enable row level security;
alter table public.chat_blocks enable row level security;
alter table public.chat_reports enable row level security;
alter table public.chat_people enable row level security;
revoke all on public.chat_channels, public.chat_members, public.chat_messages, public.chat_reactions, public.chat_blocks, public.chat_reports, public.chat_people from anon, authenticated;
grant select on public.chat_channels, public.chat_messages, public.chat_reactions to anon, authenticated;
grant select on public.chat_members, public.chat_blocks, public.chat_reports, public.chat_people to authenticated;

drop policy if exists "read channels" on public.chat_channels;
create policy "read channels" on public.chat_channels for select using (public.chat_can_read(id));
drop policy if exists "read messages" on public.chat_messages;
create policy "read messages" on public.chat_messages for select using (public.chat_can_read(channel_id));
drop policy if exists "read reactions" on public.chat_reactions;
create policy "read reactions" on public.chat_reactions for select using (exists (select 1 from public.chat_messages m where m.id = message_id));
drop policy if exists "read own membership" on public.chat_members;
create policy "read own membership" on public.chat_members for select to authenticated using (user_id = (select auth.uid()));
drop policy if exists "read own blocks" on public.chat_blocks;
create policy "read own blocks" on public.chat_blocks for select to authenticated using (blocker = (select auth.uid()));
drop policy if exists "moderators read reports" on public.chat_reports;
create policy "moderators read reports" on public.chat_reports for select to authenticated using (public.chat_is_mod());
drop policy if exists "read own settings" on public.chat_people;
create policy "read own settings" on public.chat_people for select to authenticated using (user_id = (select auth.uid()));

-- Live delivery
create or replace function public.chat_push(t text, e text, p jsonb) returns void language plpgsql security definer set search_path = '' as $$
begin perform realtime.send(p, e, t, true); exception when others then null; end $$;  -- a message is saved even if live delivery is down
create or replace function public.chat_on_message() returns trigger language plpgsql security definer set search_path = '' as $$
declare m record;
begin
  perform public.chat_push('chat:' || new.channel_id, 'message', to_jsonb(new));
  if tg_op = 'INSERT' then
    update public.chat_channels set last_at = new.created_at where id = new.channel_id;
    for m in select user_id from public.chat_members where channel_id = new.channel_id and user_id <> new.user_id and state <> 'hidden' loop
      perform public.chat_push('user:' || m.user_id, 'inbox', jsonb_build_object('channel_id', new.channel_id));
    end loop;
  end if;
  return null;
end $$;
drop trigger if exists chat_message_live on public.chat_messages;
create trigger chat_message_live after insert or update on public.chat_messages for each row execute function public.chat_on_message();

drop policy if exists "chat receive" on realtime.messages;
create policy "chat receive" on realtime.messages for select to authenticated using (extension in ('broadcast', 'presence') and public.chat_topic_ok((select realtime.topic()), false));
drop policy if exists "chat live send" on realtime.messages;
create policy "chat live send" on realtime.messages for insert to authenticated with check (extension in ('broadcast', 'presence') and public.chat_topic_ok((select realtime.topic()), true));

-- What people can do
create or replace function public.chat_me() returns uuid language plpgsql stable security definer set search_path = '' as $$
declare u uuid := auth.uid();
begin if u is null then raise exception 'Sign in to chat.'; end if; return u; end $$;
create or replace function public.chat_blocked(a uuid, b uuid) returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.chat_blocks where (blocker = a and blocked = b) or (blocker = b and blocked = a)) $$;

create or replace function public.chat_send(channel uuid, message text, reply bigint default null) returns public.chat_messages language plpgsql security definer set search_path = '' as $$
declare me uuid := public.chat_me(); r public.chat_messages; c public.chat_channels; other public.chat_members; t text := btrim(message, E' \n\r\t');
begin
  perform pg_advisory_xact_lock(hashtext('chat' || me::text));  -- one at a time, so the limits below hold
  select * into c from public.chat_channels where id = channel;
  if c.id is null or not public.chat_can_read(channel) then raise exception 'You can''t write here.'; end if;
  if t is null or t = '' then raise exception 'Write something first.'; end if;
  if char_length(t) > 4000 then raise exception 'That message is too long. The limit is 4,000 characters.'; end if;
  if exists (select 1 from public.chat_people where user_id = me and muted_until > now()) then raise exception 'A moderator has paused your messages for now.'; end if;
  if (select count(*) from public.chat_messages where user_id = me and created_at > now() - interval '10 seconds') >= 6
    or (select count(*) from public.chat_messages where user_id = me and created_at > now() - interval '1 hour') >= 200 then raise exception 'You''re sending messages very quickly. Wait a moment.'; end if;
  if reply is not null and not exists (select 1 from public.chat_messages where id = reply and channel_id = channel) then reply := null; end if;
  if c.dm_key is not null then
    select * into other from public.chat_members where channel_id = channel and user_id <> me;
    if other.user_id is null then raise exception 'This person has left Polymath.'; end if;
    if public.chat_blocked(me, other.user_id) then raise exception 'You can''t message this person.'; end if;
    if other.state = 'request' and (select count(*) from public.chat_messages where channel_id = channel and user_id = me) >= 3 then raise exception 'They haven''t accepted your request yet. You can write again once they do.'; end if;
    if other.state = 'hidden' then
      if exists (select 1 from public.chat_messages where channel_id = channel and user_id = other.user_id) then update public.chat_members set state = 'open' where channel_id = channel and user_id = other.user_id;
      elsif (select count(*) from public.chat_messages where channel_id = channel and user_id = me) >= 3 then raise exception 'They haven''t accepted your request yet. You can write again once they do.'; end if;  -- a declined request stays declined
    end if;
    update public.chat_members set state = 'open' where channel_id = channel and user_id = me;  -- answering accepts a request
  end if;
  insert into public.chat_messages (channel_id, user_id, body, reply_to) values (channel, me, t, reply) returning * into r;
  update public.chat_members set read_at = r.created_at where channel_id = channel and user_id = me;
  return r;
end $$;

create or replace function public.chat_edit(message bigint, words text) returns void language plpgsql security definer set search_path = '' as $$
declare me uuid := public.chat_me(); t text := btrim(words, E' \n\r\t');
begin
  if t is null or t = '' or char_length(t) > 4000 then raise exception 'A message needs 1 to 4,000 characters.'; end if;
  if exists (select 1 from public.chat_people where user_id = me and muted_until > now()) then raise exception 'A moderator has paused your messages for now.'; end if;
  if exists (select 1 from public.chat_messages m join public.chat_members o on o.channel_id = m.channel_id where m.id = message and o.user_id <> me and public.chat_blocked(me, o.user_id)) then raise exception 'You can''t message this person.'; end if;
  update public.chat_messages set body = t, edited_at = now() where id = message and user_id = me and deleted_at is null and created_at > now() - interval '1 day';
  if not found then raise exception 'This message can no longer be changed.'; end if;
end $$;

create or replace function public.chat_delete(message bigint) returns void language plpgsql security definer set search_path = '' as $$
declare me uuid := public.chat_me();
begin
  update public.chat_messages set body = '', deleted_at = now() where id = message and deleted_at is null
    and (user_id = me or (public.chat_is_mod() and (exists (select 1 from public.chat_channels c where c.id = channel_id and c.slug is not null) or exists (select 1 from public.chat_reports p where p.message_id = message))));
  if not found then raise exception 'You can''t delete this message.'; end if;
  delete from public.chat_reactions where message_id = message;
end $$;

create or replace function public.chat_react(message bigint, face text) returns void language plpgsql security definer set search_path = '' as $$
declare me uuid := public.chat_me(); c uuid;
begin
  select channel_id into c from public.chat_messages where id = message and deleted_at is null;
  if c is null or not public.chat_can_read(c) then raise exception 'That message is gone.'; end if;
  delete from public.chat_reactions where message_id = message and user_id = me and emoji = face;
  if not found then insert into public.chat_reactions values (message, me, face); end if;
  perform public.chat_push('chat:' || c, 'reaction', jsonb_build_object('message_id', message));
end $$;

create or replace function public.chat_open(person uuid) returns uuid language plpgsql security definer set search_path = '' as $$
declare me uuid := public.chat_me(); k text := least(me, person)::text || ':' || greatest(me, person)::text; c uuid;
begin
  if person = me then raise exception 'That''s you. Use the notebook for notes to yourself.'; end if;
  if not exists (select 1 from auth.users where id = person) then raise exception 'This person can''t be found.'; end if;
  select id into c from public.chat_channels where dm_key = k;
  if c is not null then update public.chat_members set state = 'open' where channel_id = c and user_id = me and state = 'hidden'; return c; end if;
  if public.chat_blocked(me, person) or not coalesce((select accepts from public.chat_people where user_id = person), true) then raise exception 'This person isn''t taking private messages.'; end if;
  perform pg_advisory_xact_lock(hashtext('chat' || me::text));
  -- people who write to many strangers are usually selling something
  if (select count(*) from public.chat_members m join public.chat_channels ch on ch.id = m.channel_id join public.chat_members o on o.channel_id = ch.id and o.user_id <> me
      where m.user_id = me and ch.dm_key is not null and o.state = 'request') >= 10 then raise exception 'You have 10 requests waiting for an answer. Try again when some are accepted.'; end if;
  insert into public.chat_channels (dm_key) values (k) on conflict (dm_key) do nothing returning id into c;
  if c is null then select id into c from public.chat_channels where dm_key = k; return c; end if;
  insert into public.chat_members (channel_id, user_id, state) values (c, me, 'open'), (c, person, 'request');
  return c;
end $$;

create or replace function public.chat_answer(channel uuid, action text) returns void language plpgsql security definer set search_path = '' as $$
declare me uuid := public.chat_me(); other uuid;
begin
  select o.user_id into other from public.chat_members o join public.chat_members m on m.channel_id = o.channel_id and m.user_id = me where o.channel_id = channel and o.user_id <> me;
  if action = 'accept' then update public.chat_members set state = 'open' where channel_id = channel and user_id = me;
  elsif action = 'hide' then update public.chat_members set state = 'hidden', read_at = now() where channel_id = channel and user_id = me;
  elsif action = 'block' and other is not null then insert into public.chat_blocks values (me, other) on conflict do nothing; update public.chat_members set state = 'hidden' where channel_id = channel and user_id = me;
  else raise exception 'Unknown action.'; end if;
end $$;
create or replace function public.chat_block(person uuid, yes boolean) returns void language plpgsql security definer set search_path = '' as $$
declare me uuid := public.chat_me();
begin if yes then insert into public.chat_blocks values (me, person) on conflict do nothing; else delete from public.chat_blocks where blocker = me and blocked = person; end if; end $$;
create or replace function public.chat_accepts(yes boolean) returns void language sql security definer set search_path = '' as $$
  insert into public.chat_people (user_id, accepts) values (public.chat_me(), yes) on conflict (user_id) do update set accepts = excluded.accepts $$;
create or replace function public.chat_read(channel uuid) returns void language sql security definer set search_path = '' as $$
  update public.chat_members set read_at = now() where channel_id = channel and user_id = public.chat_me() $$;

create or replace function public.chat_report(message bigint, why text) returns void language plpgsql security definer set search_path = '' as $$
declare me uuid := public.chat_me(); m public.chat_messages;
begin
  select * into m from public.chat_messages where id = message and deleted_at is null;
  if m.id is null or not public.chat_can_read(m.channel_id) then raise exception 'That message is gone.'; end if;
  if (select count(*) from public.chat_reports where reporter = me and created_at > now() - interval '1 day') >= 20 then raise exception 'You''ve sent many reports today. Thank you, they''re being read.'; end if;
  insert into public.chat_reports (message_id, reporter, reason, copy) values (message, me, left(coalesce(nullif(btrim(why), ''), 'No reason given'), 500), m.body) on conflict do nothing;
end $$;
create or replace function public.chat_moderate(report bigint, action text) returns void language plpgsql security definer set search_path = '' as $$
declare r public.chat_reports; who uuid;
begin
  if not public.chat_is_mod() then raise exception 'Only moderators can do this.'; end if;
  select * into r from public.chat_reports where id = report;
  select user_id into who from public.chat_messages where id = r.message_id;
  if action = 'remove' or action = 'mute' then update public.chat_messages set body = '', deleted_at = now() where id = r.message_id and deleted_at is null; end if;
  if action = 'mute' and who is not null then insert into public.chat_people (user_id, muted_until) values (who, now() + interval '7 days') on conflict (user_id) do update set muted_until = excluded.muted_until; end if;
  update public.chat_reports set done_at = now() where message_id = r.message_id;
end $$;

-- My private chats: the other person, the last message, and how many are unread
create or replace function public.chat_inbox() returns table (id uuid, state text, person uuid, waiting boolean, last_body text, last_mine boolean, last_at timestamptz, unread bigint, blocked boolean) language sql stable security definer set search_path = '' as $$
  select c.id, m.state, o.user_id, coalesce(o.state = 'request', false), case when l.deleted_at is null then left(l.body, 160) else null end, l.user_id = m.user_id, coalesce(l.created_at, c.last_at),
    (select count(*) from public.chat_messages x where x.channel_id = c.id and x.user_id <> m.user_id and x.created_at > m.read_at and x.deleted_at is null),
    exists (select 1 from public.chat_blocks b where b.blocker = m.user_id and b.blocked = o.user_id)
  from public.chat_members m join public.chat_channels c on c.id = m.channel_id
  left join public.chat_members o on o.channel_id = c.id and o.user_id <> m.user_id
  left join lateral (select * from public.chat_messages y where y.channel_id = c.id order by y.id desc limit 1) l on true
  where m.user_id = (select auth.uid()) and m.state <> 'hidden' and c.dm_key is not null and (l.id is not null or m.state = 'open')
  order by 7 desc limit 200 $$;

-- Signed-out visitors can call nothing here but the read checks
do $$ declare f record; begin
  for f in select p.oid::regprocedure s, p.proname n from pg_proc p where p.pronamespace = 'public'::regnamespace and p.proname like 'chat\_%' loop
    execute format('revoke all on function %s from public, anon, authenticated', f.s);
    if f.n not in ('chat_push', 'chat_on_message', 'chat_blocked') then execute format('grant execute on function %s to authenticated', f.s); end if;
    if f.n = 'chat_can_read' then execute format('grant execute on function %s to anon', f.s); end if;
  end loop; end $$;
