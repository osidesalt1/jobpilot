# Memory — Database Schema (Feature 04)

Last updated: Friday, June 26, 2026

## What was built

- `profiles` table — 24 columns on InsForge. PK `id` refs `auth.users(id)` ON DELETE CASCADE. RLS: 4 policies (CRUD via `auth.uid() = id`). CHECKs on experience_level, remote_preference, cover_letter_tone, work_authorization.
- `agent_runs` table — 8 columns. FK `user_id` to auth.users. RLS: 3 policies (SELECT/INSERT/UPDATE). CHECK on status (running/completed/failed).
- `jobs` table — 23 columns including `company_research jsonb`, `match_score` (0-100), `source` CHECK (search/url), `job_type` CHECK. FKs to agent_runs (SET NULL) and auth.users (CASCADE). RLS: 4 policies (CRUD).
- `agent_logs` table — 7 columns. FKs to agent_runs (CASCADE) and jobs (SET NULL). RLS: 2 policies (SELECT/INSERT). CHECK on level (info/success/warning/error).
- `resumes` storage bucket — private (isPublic=false). Path convention: `resumes/{user_id}/resume.pdf`.
- `context/progress-tracker.md` — updated: Feature 04 marked complete, blocker removed, next feature set to 05 Profile Page.

## Decisions made

- Tables created directly via `mcp_insforge_run_raw_sql` — no SQL artifact file. The MCP tool is the canonical way to mutate InsForge infrastructure.
- `profiles.id` IS the auth user ID. No separate profile PK — one-to-one with auth.users. ON DELETE CASCADE keeps them in sync.
- All user-owned tables carry `user_id` with FK to `auth.users(id)`. RLS filters on `auth.uid() = user_id` for SELECT/INSERT/UPDATE on every table.
- `agent_logs` intentionally has no UPDATE/DELETE policies — logs are append-only. Only SELECT and INSERT.
- `jobs.run_id` uses ON DELETE SET NULL — deleting an agent run preserves the discovered jobs.
- `agent_logs.run_id` uses ON DELETE CASCADE — logs are meaningless without their run.
- Controlled values use PostgreSQL CHECK constraints rather than enums — easier to extend later.
- `resumes` bucket is private — all access requires authentication.

## Problems solved

- None. Schema creation was straightforward — backend was clean (0 tables, 0 buckets), all SQL applied via MCP without errors. All schemas verified via `get_table_schema` per table.

## Current state

- Feature 01 Homepage — complete ✅
- Feature 02 Auth — complete ✅
- Feature 03 PostHog — complete ✅
- Feature 04 Database Schema — complete ✅ (4 tables + 1 bucket live on InsForge)
- Dashboard, Find Jobs, Profile — stub pages (heading + description)
- `next build` passes with 0 errors, 0 warnings
- 6 routes: `/`, `/login`, `/dashboard`, `/find-jobs`, `/profile`, `/_not-found`
- InsForge backend: `https://urwkid29.us-east.insforge.app`

## Next session starts with

Feature **05 Profile Page — Full UI** (Phase 2 begins):
1. Read context files in AGENTS.md order
2. Load `insforge-integration` skill for SDK patterns
3. Build the profile form UI: ProfileForm, ResumeUpload, ResumePreview, CompletionIndicator
4. All form fields map to `profiles` table columns (full_name through work_authorization)
5. Profile page at `app/(app)/profile/page.tsx` — already a client component with PostHog page_viewed event

## Open questions

None.
