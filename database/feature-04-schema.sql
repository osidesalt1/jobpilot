-- Feature 04: JobPilot database schema
-- Apply with InsForge's raw SQL MCP after fetching current InsForge docs and
-- inspecting backend metadata. Storage bucket creation must use the InsForge
-- storage MCP because bucket infrastructure is outside this SQL surface.

create extension if not exists pgcrypto;

create or replace function public.current_user_id()
returns uuid
language sql
stable
as $$
  select nullif(
    coalesce(
      nullif(current_setting('request.jwt.claim.sub', true), ''),
      nullif(current_setting('request.jwt.claims', true), '')::jsonb ->> 'sub'
    ),
    ''
  )::uuid;
$$;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text,
  phone text,
  location text,
  current_title text,
  experience_level text,
  years_experience integer,
  skills text[] not null default '{}'::text[],
  industries text[] not null default '{}'::text[],
  work_experience jsonb not null default '[]'::jsonb,
  education jsonb not null default '{}'::jsonb,
  job_titles_seeking text[] not null default '{}'::text[],
  remote_preference text,
  preferred_locations text[] not null default '{}'::text[],
  salary_expectation text,
  cover_letter_tone text,
  linkedin_url text,
  portfolio_url text,
  work_authorization text,
  resume_pdf_url text,
  is_complete boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint profiles_experience_level_check
    check (experience_level is null or experience_level in ('junior', 'mid', 'senior', 'lead')),
  constraint profiles_years_experience_check
    check (years_experience is null or years_experience >= 0),
  constraint profiles_remote_preference_check
    check (remote_preference is null or remote_preference in ('remote', 'onsite', 'hybrid', 'any')),
  constraint profiles_cover_letter_tone_check
    check (cover_letter_tone is null or cover_letter_tone in ('formal', 'casual', 'enthusiastic')),
  constraint profiles_work_authorization_check
    check (
      work_authorization is null
      or work_authorization in ('citizen', 'permanent_resident', 'visa_required')
    )
);

create table if not exists public.agent_runs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  status text not null default 'running',
  job_title_searched text,
  location_searched text,
  jobs_found integer not null default 0,
  started_at timestamptz not null default now(),
  completed_at timestamptz,
  constraint agent_runs_status_check
    check (status in ('running', 'completed', 'failed')),
  constraint agent_runs_jobs_found_check
    check (jobs_found >= 0),
  constraint agent_runs_completed_at_check
    check (completed_at is null or completed_at >= started_at)
);

create table if not exists public.jobs (
  id uuid primary key default gen_random_uuid(),
  run_id uuid references public.agent_runs(id) on delete set null,
  user_id uuid not null references public.profiles(id) on delete cascade,
  source text not null,
  source_url text,
  external_apply_url text,
  title text not null,
  company text not null,
  location text,
  salary text,
  job_type text,
  about_role text,
  responsibilities text[] not null default '{}'::text[],
  requirements text[] not null default '{}'::text[],
  nice_to_have text[] not null default '{}'::text[],
  benefits text[] not null default '{}'::text[],
  about_company text,
  match_score integer,
  match_reason text,
  matched_skills text[] not null default '{}'::text[],
  missing_skills text[] not null default '{}'::text[],
  company_research jsonb,
  found_at timestamptz not null default now(),
  constraint jobs_source_check
    check (source in ('search', 'url')),
  constraint jobs_match_score_check
    check (match_score is null or (match_score >= 0 and match_score <= 100)),
  constraint jobs_job_type_check
    check (job_type is null or job_type in ('fulltime', 'parttime', 'contract'))
);

create table if not exists public.agent_logs (
  id uuid primary key default gen_random_uuid(),
  run_id uuid not null references public.agent_runs(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  message text not null,
  level text not null default 'info',
  job_id uuid references public.jobs(id) on delete set null,
  created_at timestamptz not null default now(),
  constraint agent_logs_level_check
    check (level in ('info', 'success', 'warning', 'error'))
);

drop trigger if exists set_profiles_updated_at on public.profiles;
create trigger set_profiles_updated_at
before update on public.profiles
for each row
execute function public.set_updated_at();

create index if not exists agent_runs_user_started_idx
  on public.agent_runs (user_id, started_at desc);

create index if not exists agent_runs_user_status_idx
  on public.agent_runs (user_id, status);

create index if not exists jobs_user_found_idx
  on public.jobs (user_id, found_at desc);

create index if not exists jobs_user_match_score_idx
  on public.jobs (user_id, match_score desc);

create index if not exists jobs_user_run_idx
  on public.jobs (user_id, run_id);

create index if not exists jobs_user_company_research_idx
  on public.jobs (user_id)
  where company_research is not null;

create index if not exists agent_logs_user_created_idx
  on public.agent_logs (user_id, created_at desc);

create index if not exists agent_logs_run_created_idx
  on public.agent_logs (run_id, created_at desc);

alter table public.profiles enable row level security;
alter table public.agent_runs enable row level security;
alter table public.jobs enable row level security;
alter table public.agent_logs enable row level security;

drop policy if exists profiles_select_own on public.profiles;
create policy profiles_select_own
on public.profiles
for select
using (id = public.current_user_id());

drop policy if exists profiles_insert_own on public.profiles;
create policy profiles_insert_own
on public.profiles
for insert
with check (id = public.current_user_id());

drop policy if exists profiles_update_own on public.profiles;
create policy profiles_update_own
on public.profiles
for update
using (id = public.current_user_id())
with check (id = public.current_user_id());

drop policy if exists profiles_delete_own on public.profiles;
create policy profiles_delete_own
on public.profiles
for delete
using (id = public.current_user_id());

drop policy if exists agent_runs_select_own on public.agent_runs;
create policy agent_runs_select_own
on public.agent_runs
for select
using (user_id = public.current_user_id());

drop policy if exists agent_runs_insert_own on public.agent_runs;
create policy agent_runs_insert_own
on public.agent_runs
for insert
with check (user_id = public.current_user_id());

drop policy if exists agent_runs_update_own on public.agent_runs;
create policy agent_runs_update_own
on public.agent_runs
for update
using (user_id = public.current_user_id())
with check (user_id = public.current_user_id());

drop policy if exists agent_runs_delete_own on public.agent_runs;
create policy agent_runs_delete_own
on public.agent_runs
for delete
using (user_id = public.current_user_id());

drop policy if exists jobs_select_own on public.jobs;
create policy jobs_select_own
on public.jobs
for select
using (user_id = public.current_user_id());

drop policy if exists jobs_insert_own on public.jobs;
create policy jobs_insert_own
on public.jobs
for insert
with check (user_id = public.current_user_id());

drop policy if exists jobs_update_own on public.jobs;
create policy jobs_update_own
on public.jobs
for update
using (user_id = public.current_user_id())
with check (user_id = public.current_user_id());

drop policy if exists jobs_delete_own on public.jobs;
create policy jobs_delete_own
on public.jobs
for delete
using (user_id = public.current_user_id());

drop policy if exists agent_logs_select_own on public.agent_logs;
create policy agent_logs_select_own
on public.agent_logs
for select
using (user_id = public.current_user_id());

drop policy if exists agent_logs_insert_own on public.agent_logs;
create policy agent_logs_insert_own
on public.agent_logs
for insert
with check (user_id = public.current_user_id());

drop policy if exists agent_logs_update_own on public.agent_logs;
create policy agent_logs_update_own
on public.agent_logs
for update
using (user_id = public.current_user_id())
with check (user_id = public.current_user_id());

drop policy if exists agent_logs_delete_own on public.agent_logs;
create policy agent_logs_delete_own
on public.agent_logs
for delete
using (user_id = public.current_user_id());

-- Storage MCP checklist:
-- 1. Fetch InsForge docs: mcp_insforge_fetch_docs("instructions"),
--    then the storage/database docs relevant to RLS and private buckets.
-- 2. Inspect state: mcp_insforge_get_backend_metadata.
-- 3. Create private bucket "resumes" if missing.
-- 4. Configure authenticated-only access where object key matches:
--      {authenticated_user_id}/resume.pdf
-- 5. Verify bucket metadata after creation.
