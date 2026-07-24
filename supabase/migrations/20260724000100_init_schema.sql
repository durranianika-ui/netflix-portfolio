-- Anika Mehendiratta portfolio — content schema
--
-- Every table carries the same envelope so the generic repository in
-- src/services/repository.ts can read any of them:
--   id, sort_order, published, created_at, updated_at
--
-- Reads are public (anon SELECT on published rows only). Writes require an
-- authenticated session, so the anon key shipped to the browser can never
-- mutate content.

create extension if not exists "pgcrypto";

-- Shared trigger: keep updated_at honest.
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- Helper: apply the standard envelope columns to a table.
create or replace function public.apply_content_envelope(tbl regclass)
returns void
language plpgsql
as $$
begin
  execute format('alter table %s
      add column if not exists sort_order integer not null default 0,
      add column if not exists published boolean not null default true,
      add column if not exists created_at timestamptz not null default now(),
      add column if not exists updated_at timestamptz not null default now()', tbl);
end;
$$;

-- ---------------------------------------------------------------- profile
create table if not exists public.profile_banner (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  primary_positioning text not null,
  secondary_positioning text not null,
  location text not null,
  summary text not null,
  portrait_path text not null,
  resume_path text not null,
  linkedin_url text not null
);

-- ---------------------------------------------------------------- personas
create table if not exists public.personas (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  blurb text not null,
  avatar_from text not null,
  avatar_to text not null,
  background_path text,
  hero_kicker text not null,
  hero_line text not null,
  row_order text[] not null default '{}'
);

-- ------------------------------------------------------- navigation & rows
create table if not exists public.navigation_items (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  path text not null
);

create table if not exists public.homepage_rows (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  kind text not null,
  item_ids text[],
  href text
);

-- ------------------------------------------------------------- experience
create table if not exists public.experience (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  company text not null,
  role text not null,
  period text not null,
  start_year integer not null,
  location text not null,
  entity_label text,
  entities text[],
  summary text not null,
  is_current boolean not null default false,
  responsibilities text[] not null default '{}',
  achievements text[] not null default '{}',
  technologies text[] not null default '{}',
  impact text[] not null default '{}'
);

-- ----------------------------------------------------------- achievements
create table if not exists public.achievements (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  label text not null,
  value_from text,
  value_to text,
  value_single text,
  unit text not null,
  detail text not null,
  category text not null,
  constraint achievements_value_present
    check (value_single is not null or (value_from is not null and value_to is not null))
);

-- ----------------------------------------------------------- case studies
create table if not exists public.case_studies (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  category text not null,
  company text not null,
  period text not null,
  context text not null,
  challenge text not null,
  responsibilities text[] not null default '{}',
  strategy text[] not null default '{}',
  channels text[] not null default '{}',
  results text[] not null default '{}',
  metrics jsonb not null default '[]'::jsonb,
  visual_path text,
  source text not null default 'Final CV',
  poster_from text not null default '#7f1d1d',
  poster_to text not null default '#0a0a0a'
);

-- ------------------------------------------------------------ skills/tools
create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  blurb text not null,
  items text[] not null default '{}'
);

create table if not exists public.tools (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  tools jsonb not null default '[]'::jsonb
);

-- -------------------------------------------------- certifications & study
create table if not exists public.certifications (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  issuer text not null,
  status text not null default 'Completed',
  note text,
  constraint certifications_status_valid check (status in ('Completed', 'In Progress'))
);

create table if not exists public.education (
  id uuid primary key default gen_random_uuid(),
  degree text not null,
  institution text not null,
  location text not null,
  period text not null
);

create table if not exists public.languages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  level text not null
);

-- --------------------------------------------------------- creative assets
-- `publish` is deliberately separate from `published`:
--   published  = row is live in the CMS
--   publish    = media-conflict review passed (see MEDIA CONFLICT RULE)
-- An asset must satisfy BOTH to reach the UI.
create table if not exists public.creative_assets (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  src_path text not null,
  title text not null,
  category text not null,
  company text,
  approximate_period text,
  source_type text not null,
  purpose text not null,
  verified_claims text[] not null default '{}',
  conflicting_embedded_text text[] not null default '{}',
  remediation text not null default '',
  caption text not null default '',
  publish boolean not null default false
);

-- ------------------------------------------------------------------ contact
create table if not exists public.contact (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  location text not null,
  phone text not null,
  phone_href text not null,
  email text not null,
  linkedin text not null,
  linkedin_url text not null,
  relocation text not null,
  resume_path text not null
);

-- -------------------------------------------------------- assistant context
create table if not exists public.assistant_context (
  id uuid primary key default gen_random_uuid(),
  topic text not null,
  content text not null
);

-- ---------------------------------------------------------------- envelope
do $$
declare t text;
begin
  foreach t in array array[
    'profile_banner','personas','navigation_items','homepage_rows','experience',
    'achievements','case_studies','skills','tools','certifications','education',
    'languages','creative_assets','contact','assistant_context'
  ]
  loop
    perform public.apply_content_envelope(format('public.%I', t)::regclass);

    execute format(
      'create index if not exists %I on public.%I (published, sort_order)',
      t || '_published_sort_idx', t);

    execute format('drop trigger if exists %I on public.%I', t || '_touch', t);
    execute format(
      'create trigger %I before update on public.%I
         for each row execute function public.touch_updated_at()',
      t || '_touch', t);

    -- Public read of published rows; writes require an authenticated session.
    execute format('alter table public.%I enable row level security', t);

    execute format('drop policy if exists %I on public.%I', t || '_read', t);
    execute format(
      'create policy %I on public.%I for select to anon, authenticated using (published = true)',
      t || '_read', t);

    execute format('drop policy if exists %I on public.%I', t || '_write', t);
    execute format(
      'create policy %I on public.%I for all to authenticated using (true) with check (true)',
      t || '_write', t);
  end loop;
end;
$$;
