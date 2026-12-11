-- ============================================================================
-- Dashboard Musobaqasi -- December 2026 (chess) season
-- ============================================================================
-- Run this ONCE in the Supabase SQL editor BEFORE deploying the new site code.
-- It is safe to run a second time. It deletes NOTHING: every September entry,
-- vote and file stays exactly where it is.
--
-- What it changes:
--   1. Entries may now be built with any tool ("other" joins excel / powerbi).
--   2. The "one entry per student PER PLATFORM" rule is removed, so that
--      September participants can enter again. In its place: one entry per
--      student for this season, whatever the tool.
--   3. Entries get an optional link (Tableau Public, Looker Studio, ...).
--   4. The dashboards bucket accepts PDF / zip files as well.
--
-- Everything runs in one transaction: if any step fails, nothing is changed.
-- ============================================================================

begin;

do $$
declare
  col_type regtype;
  is_enum  boolean;
  c        record;
begin
  select a.atttypid::regtype, t.typtype = 'e'
    into col_type, is_enum
  from pg_attribute a
  join pg_type t on t.oid = a.atttypid
  where a.attrelid = 'public.submissions'::regclass
    and a.attname = 'competition'
    and not a.attisdropped;

  if col_type is null then
    raise exception 'Column public.submissions.competition was not found.';
  end if;

  -- 1a. Remove the old rules that only knew about excel and powerbi.
  for c in
    select conname, pg_get_constraintdef(oid) as def
    from pg_constraint
    where conrelid = 'public.submissions'::regclass
      and contype = 'c'
      and pg_get_constraintdef(oid) ilike '%competition%'
  loop
    execute format('alter table public.submissions drop constraint %I', c.conname);
    raise notice 'Removed old rule %: %', c.conname, c.def;
  end loop;

  -- 1b. Allow "other".
  if is_enum then
    execute format('alter type %s add value if not exists %L', col_type, 'other');
  else
    alter table public.submissions
      add constraint submissions_competition_allowed
      check (competition in ('excel', 'powerbi', 'other'));
  end if;

  -- 2. Remove "one entry per student per platform" -- but ONLY a rule on
  --    exactly (competition, owner_telegram_id). The unique rule on
  --    (id, owner_telegram_id) that the votes table relies on is not touched.
  for c in
    select con.conname
    from pg_constraint con
    where con.conrelid = 'public.submissions'::regclass
      and con.contype = 'u'
      and (select array_agg(a.attname::text order by a.attname::text)
           from pg_attribute a
           where a.attrelid = con.conrelid and a.attnum = any (con.conkey))
          = array['competition', 'owner_telegram_id']
  loop
    execute format('alter table public.submissions drop constraint %I', c.conname);
    raise notice 'Removed one-per-platform rule %', c.conname;
  end loop;

  for c in
    select i.indexrelid::regclass::text as index_name
    from pg_index i
    where i.indrelid = 'public.submissions'::regclass
      and i.indisunique
      and not i.indisprimary
      and not exists (select 1 from pg_constraint k where k.conindid = i.indexrelid)
      and (select array_agg(a.attname::text order by a.attname::text)
           from pg_attribute a
           where a.attrelid = i.indrelid and a.attnum = any (i.indkey::int2[]))
          = array['competition', 'owner_telegram_id']
  loop
    execute format('drop index %s', c.index_name);
    raise notice 'Removed one-per-platform index %', c.index_name;
  end loop;
end $$;

-- 1c. Rules that replace the ones removed above. They apply to new entries;
--     "not valid" means existing September rows are not re-examined.
alter table public.submissions drop constraint if exists submissions_embed_only_powerbi;
alter table public.submissions
  add constraint submissions_embed_only_powerbi
  check (embed_url is null or competition::text = 'powerbi') not valid;

alter table public.submissions drop constraint if exists submissions_embed_host_powerbi;
alter table public.submissions
  add constraint submissions_embed_host_powerbi
  check (embed_url is null or embed_url ~* '^https://([a-z0-9-]+\.)*powerbi\.com/') not valid;

-- 2b. One entry per student for THIS season. The date must stay equal to
--     SEASON_START_UTC in lib/phase.ts. If the database cannot build this
--     index the site still enforces the rule by itself, so a failure here is
--     reported and skipped rather than stopping the script.
do $$
begin
  create unique index if not exists submissions_one_per_owner_2026_12
    on public.submissions (owner_telegram_id)
    where created_at >= timestamptz '2026-12-01 00:00:00+00';
exception when others then
  raise notice 'Season index skipped (the site still enforces one entry each): %', sqlerrm;
end $$;

-- 3. Optional link for entries built with another tool.
alter table public.submissions add column if not exists link_url text;

alter table public.submissions drop constraint if exists submissions_link_url_https;
alter table public.submissions
  add constraint submissions_link_url_https
  check (link_url is null or (link_url ~* '^https://' and char_length(link_url) <= 2000));

-- 4. Let the private dashboards bucket take PDF / zip / Tableau files too.
--    The site itself still checks the file extension and the 50 MB limit.
update storage.buckets
   set allowed_mime_types = null
 where name = 'dashboards'
   and allowed_mime_types is not null;

commit;

-- ============================================================================
-- Report -- look at the result table after running.
-- ============================================================================
select 'competition rule' as item,
       coalesce(
         (select string_agg(pg_get_constraintdef(oid), '  |  ')
            from pg_constraint
           where conrelid = 'public.submissions'::regclass
             and conname = 'submissions_competition_allowed'),
         'enum type (value "other" added)') as value
union all
select 'link_url column',
       case when exists (select 1 from information_schema.columns
                          where table_schema = 'public' and table_name = 'submissions'
                            and column_name = 'link_url')
            then 'present' else 'MISSING' end
union all
select 'one entry per student this season (database rule)',
       case when exists (select 1 from pg_indexes
                          where schemaname = 'public'
                            and indexname = 'submissions_one_per_owner_2026_12')
            then 'present' else 'not created - the site enforces it alone' end
union all
select 'create_submission function names a platform',
       case when exists (select 1 from pg_proc
                          where proname = 'create_submission'
                            and (prosrc ilike '%excel%' or prosrc ilike '%powerbi%'))
            then 'YES - test an "other" upload; if it is refused, send the error text'
            else 'no - nothing to check' end
union all
select 'September entries kept',
       (select count(*)::text from public.submissions
         where created_at < timestamptz '2026-12-01 00:00:00+00');

-- ============================================================================
-- Handy while testing (run separately, one at a time)
-- ============================================================================
-- Open uploads early:        update phase_settings set forced_phase = 'upload' where id = 1;
-- Try the voting stage:      update phase_settings set forced_phase = 'voting' where id = 1;
-- Try the winners stage:     update phase_settings set forced_phase = 'after'  where id = 1;
-- Back to the real dates:    update phase_settings set forced_phase = null     where id = 1;
--
-- Test entries made before 14 December count as part of this season, so
-- remove them before the real start. This lists them -- check the list first:
--     select id, title, competition, created_at from submissions
--      where created_at >= timestamptz '2026-12-01 00:00:00+00';
