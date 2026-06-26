# Progress Tracker

Update this file after every completed feature. Any AI agent reading this should immediately know what is done, what is in progress, and what is next.

---

## Current Status

**Phase:** 1 — Foundation
**Last completed:** 04 Database Schema
**Next:** 05 Profile Page — Full UI
**Current blocker:** None

---

## Progress

### Phase 1 — Foundation

- [x] 01 Homepage
- [x] 02 Auth
- [x] 03 PostHog Initialization
- [x] 04 Database Schema

### Phase 2 — Profile Page

- [ ] 05 Profile Page — Full UI
- [ ] 06 Profile Save Logic
- [ ] 07 AI Profile Extraction from Resume
- [ ] 08 Resume PDF Generation from Profile

### Phase 3 — Find Jobs Page

- [ ] 09 Find Jobs Page — Full UI
- [ ] 10 Adzuna Job Discovery
- [ ] 11 Filter + Sort + Pagination

### Phase 4 — Job Details Page

- [ ] 12 Job Details Page — Full UI
- [ ] 13 Company Research Agent

### Phase 5 — Dashboard

- [ ] 14 Dashboard Page — Full UI
- [ ] 15 Stats Bar — Real Data
- [ ] 16 Recent Activity — Real Data
- [ ] 17 Analytics Charts — PostHog Data

---

## Decisions Made During Build

- Navbar is a client component (`usePathname` for active link state) placed in root layout via NavbarWrapper
- Footer moved to root layout via FooterWrapper
- Navbar + Footer now visible on all pages including `/login`
- Hero gradient defined as `.hero-gradient` CSS class in globals.css — uses soft pastel tones matching `--color-accent-light` / `--color-info-lightest` family
- All homepage section images loaded from `public/images/` via `next/image` with explicit width/height
- Dashboard mockup browser chrome recreated in CSS (not part of the screenshot) for the URL bar effect
- Auth via `@insforge/sdk` (not `@insforge/ssr`) — `createClient()` for browser, `createServerClient()` for server, `updateSession()` in proxy.ts
- proxy.ts protects `/dashboard`, `/profile`, `/find-jobs` (Next.js 16 deprecated middleware.ts)
- Login page at `app/(auth)/login/page.tsx` — Google + GitHub OAuth via `signInWithOAuth()`
- InsForge backend: `https://urwkid29.us-east.insforge.app` — Google + GitHub providers configured
- OAuth auto-handles callback exchange — no manual callback route needed
- PostHog wrapped at root layout level via `PostHogProvider` — wraps entire app (including `/login`)  
- `PostHogIdentify` component available for authenticated pages — call `identifyUser(userId)` on mount
- `resetUser()` exported from `lib/posthog-client.ts` — wire to logout when implemented
- Server client: `createPostHogServer()` in `lib/posthog-server.ts` — always requires `await client.shutdown()`
- `@insforge/sdk/ssr`'s `createBrowserClient()` has restricted auth surface: only `getCurrentUser`, `getProfile`, `getPublicAuthConfig` — no signIn/signOut. Use `createClient` from root `@insforge/sdk` for browser auth.
- Logout uses server-side route (`POST /api/auth/logout`) — InsForge signOut + cookie clearance happen atomically in one response, avoiding the race condition where client-side `window.location.href` fires before the browser processes the `Set-Cookie` header
- `proxy.ts` now redirects unauthenticated users to `/login` — `updateSession` returns `{accessToken}`; when null, the proxy issues `NextResponse.redirect` instead of letting the page render without auth
- Feature 04 database schema applied to InsForge: 4 tables (profiles, agent_runs, jobs, agent_logs) + 1 private storage bucket (resumes)
- `profiles` — 24 columns, PK `id` REFERENCES `auth.users(id)` ON DELETE CASCADE, RLS: 4 policies (SELECT/INSERT/UPDATE/DELETE via `auth.uid() = id`)
- `agent_runs` — 8 columns, `user_id` FK to auth.users, RLS: 3 policies (SELECT/INSERT/UPDATE via `auth.uid() = user_id`)
- `jobs` — 23 columns including `company_research jsonb` and `source CHECK ('search','url')`, FKs to agent_runs (SET NULL) and auth.users (CASCADE), RLS: 4 policies
- `agent_logs` — 7 columns, FKs to agent_runs (CASCADE) and jobs (SET NULL), RLS: 2 policies (SELECT/INSERT)
- `resumes` bucket — private (isPublic=false), path convention: `resumes/{user_id}/resume.pdf`
- All controlled-value columns have CHECK constraints (status, source, job_type, level, experience_level, etc.)
- No feature-04-schema.sql file was used — tables were created directly via `mcp_insforge_run_raw_sql`

---

## Notes

- `next build` passes cleanly (0 errors, 0 warnings)
- All components use named exports per code-standards.md
- No hardcoded hex values in components — all colors use `@theme` token classes
- Logo image (`public/logo.png`) is a purple squircle icon with "JobPilot" wordmark
- InsForge env vars: `NEXT_PUBLIC_INSFORGE_BASE_URL` + `NEXT_PUBLIC_INSFORGE_ANON_KEY`
- Feature 04 complete — all 4 tables + resumes bucket verified via `get_backend_metadata` + per-table `get_table_schema`
