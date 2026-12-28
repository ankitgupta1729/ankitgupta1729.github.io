-- Polymath: reports from the whole site, and deleting your own account. Google Play asks for both.
-- Paste into the Supabase SQL editor and run it after chat.sql. It can be run again safely.

create table if not exists public.site_reports (
  id bigint generated always as identity primary key,
  kind text not null check (kind in ('question', 'answer', 'comment', 'post', 'profile', 'ai')),
  target text not null default '' check (char_length(target) <= 200),   -- the id of what was reported
  page text not null default '' check (char_length(page) <= 500),
  reason text not null check (char_length(reason) between 1 and 500),
  copy text not null default '' check (char_length(copy) <= 4000),      -- the words as they stood when reported
  reporter uuid references auth.users on delete set null,
  created_at timestamptz not null default now(), done_at timestamptz
);
alter table public.site_reports enable row level security;
revoke all on public.site_reports from anon, authenticated;  -- read them in the Supabase table editor

create or replace function public.site_report(kind text, target text, page text, reason text, copy text) returns void language plpgsql security definer set search_path = '' as $$
begin
  perform pg_advisory_xact_lock(hashtext('site_report'));  -- one at a time, so the limits below hold
  if auth.uid() is not null and (select count(*) from public.site_reports r where r.reporter = auth.uid() and r.created_at > now() - interval '1 hour') >= 20 then raise exception 'That''s a lot of reports in an hour. Try again later.'; end if;
  if (select count(*) from public.site_reports r where r.created_at > now() - interval '1 hour') >= 300 then raise exception 'Too many reports just now. Try again later.'; end if;
  insert into public.site_reports (kind, target, page, reason, copy, reporter)
    values (site_report.kind, left(coalesce(site_report.target, ''), 200), left(coalesce(site_report.page, ''), 500), left(site_report.reason, 500), left(coalesce(site_report.copy, ''), 4000), auth.uid());
  delete from public.site_reports r where r.done_at < now() - interval '90 days';
end $$;
revoke all on function public.site_report(text, text, text, text, text) from public;
grant execute on function public.site_report(text, text, text, text, text) to anon, authenticated;

-- Deletes the account of the person who asks, and only theirs. Chat tables empty themselves, because they follow auth.users.
create or replace function public.delete_my_account() returns void language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid(); t record;
begin
  if me is null then raise exception 'Sign in first.'; end if;
  -- Untie other people's rows first: a deleted question takes its answers with it, and replies to a deleted comment stay.
  if to_regclass('public.answers') is not null and to_regclass('public.questions') is not null then
    update public.questions set accepted_answer_id = null where accepted_answer_id in (select id from public.answers where author_id = me or question_id in (select id from public.questions where author_id = me));
    delete from public.answers where question_id in (select id from public.questions where author_id = me);
  end if;
  if to_regclass('public.comments') is not null then
    update public.comments set parent_id = null where parent_id in (select id from public.comments where author_id = me);
  end if;
  -- The site's own tables, whichever of them exist, by the column that says whose row it is.
  for t in
    select c.table_name, c.column_name from information_schema.columns c
      join information_schema.tables b on b.table_schema = c.table_schema and b.table_name = c.table_name and b.table_type = 'BASE TABLE'
     where c.table_schema = 'public' and c.table_name in ('answers', 'questions', 'comments', 'user_posts', 'feedback', 'bookmarks', 'quiz_attempts')
       and c.column_name in ('author_id', 'user_id') and c.data_type = 'uuid'
     order by array_position(array['answers', 'comments', 'bookmarks', 'quiz_attempts', 'feedback', 'user_posts', 'questions'], c.table_name::text)
  loop execute format('delete from public.%I where %I = $1', t.table_name, t.column_name) using me; end loop;
  delete from public.profiles where id = me;
  delete from auth.users where id = me;
end $$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
