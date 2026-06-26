<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->

## Read Before Anything Else

Read in this exact order before any implementation:

1. context/project-overview.md
2. context/architecture.md
3. context/ui-tokens.md
4. context/ui-rules.md
5. context/ui-registry.md
6. context/code-standards.md
7. context/library-docs.md
8. context/build-plan.md
9. context/progress-tracker.md

## Rules That Never Change

- Never use hardcoded hex values or raw Tailwind color classes
- Update `progress-tracker.md` and `ui-registry.md` after every feature
- Before any third party library — load its installed skill first,
  then read `context/library-docs.md` for project-specific rules
- If the same problem persists after one corrective prompt —
  stop immediately and run /recover

## Available Skills

- `/architect` — before any complex feature. Think before building.
- `/imprint` — after any new UI component. Capture patterns.
- `/review` — before demo or when something feels off.
- `/recover` — when something breaks after one failed correction.
- `/remember save` — when a feature spans multiple sessions.
- `/remember restore` — when returning after a multi-session feature.

## InsForge — Backend Platform

### What it is

InsForge is a backend-as-a-service platform that provides everything this project needs behind one API. Think of it as Firebase but built for AI coding agents: every service is controllable through MCP tools (infrastructure) and an SDK (application code).

**What it provides:**
- **Authentication** — Google + GitHub OAuth, session management, user profiles
- **Database** — PostgreSQL with automatic REST API (PostgREST), row-level security
- **Storage** — file upload/download with access control
- **Edge Functions** — serverless functions running on Deno
- **Realtime** — WebSocket pub/sub for live data
- **AI** — OpenRouter key provisioning for OpenAI-compatible model access

Project backend: `https://urwkid29.us-east.insforge.app`

### Installation

The SDK is already installed. For a fresh project:

```bash
npm install @insforge/sdk@latest
```

Then add to `.env.local`:

```env
NEXT_PUBLIC_INSFORGE_BASE_URL=https://urwkid29.us-east.insforge.app
NEXT_PUBLIC_INSFORGE_ANON_KEY=anon_...
```

### How to use InsForge — workflow for every agent

When you need to work with InsForge, do these things in order:

1. **Always start with docs** — call `mcp_insforge_fetch_docs` with `"instructions"` first, then the specific doc type you need (`"auth-sdk"`, `"db-sdk"`, `"storage-sdk"`, etc.)
2. **Inspect current state** — call `mcp_insforge_get_backend_metadata` to see what already exists (tables, buckets, functions, auth config)
3. **Use MCP for infrastructure** — create tables with `mcp_insforge_run_raw_sql`, buckets with `mcp_insforge_create_bucket`, deploy functions with `mcp_insforge_create_function`
4. **Use SDK for app code** — auth, database CRUD, storage uploads, realtime subscriptions go through `@insforge/sdk` in your TypeScript code

**Rule:** never write raw HTTP calls to InsForge. MCP for infrastructure, SDK for application code.

### Available MCP tools

| Tool | Use |
|------|-----|
| `mcp_insforge_fetch_docs` | Get SDK docs — `"instructions"` (start here), `"auth-sdk"`, `"db-sdk"`, `"storage-sdk"`, `"functions-sdk"`, `"ai-integration-sdk"`, `"real-time"`, `"deployment"` |
| `mcp_insforge_fetch_sdk_docs` | SDK docs by feature + language — e.g. `sdkFeature: "auth"`, `sdkLanguage: "typescript"` |
| `mcp_insforge_get_backend_metadata` | Inspect auth config, storage buckets, tables, functions — always call first to understand current state |
| `mcp_insforge_get_table_schema` | Full schema for a table (RLS, indexes, constraints) |
| `mcp_insforge_run_raw_sql` | Run raw SQL — use for schema creation (Feature 04) |
| `mcp_insforge_get_anon_key` | Generate anonymous JWT for public access |
| `mcp_insforge_create_bucket` / `mcp_insforge_list_buckets` / `mcp_insforge_delete_bucket` | Storage bucket management |
| `mcp_insforge_bulk_upsert` | Import data from CSV/JSON |
| `mcp_insforge_create_function` / `mcp_insforge_get_function` / `mcp_insforge_update_function` / `mcp_insforge_delete_function` | Edge function lifecycle (Deno runtime) |
| `mcp_insforge_get_container_logs` | Debug with container logs |
| `mcp_insforge_create_deployment` | Deploy frontend to InsForge hosting |
| `mcp_insforge_download_template` | Scaffold new InsForge + Next.js project |

### SDK — Application Code

Three client types, already wired in `lib/insforge.ts` (browser) and `lib/insforge-server.ts` (server):

```typescript
// Browser — full auth API (signIn, signOut, getCurrentUser)
import { createClient } from "@insforge/sdk";
const insforge = createClient({ baseUrl, anonKey });

// Server — reads cookies, used in Server Components, API routes, agent code
import { createServerClient } from "@insforge/sdk/ssr";
import { cookies } from "next/headers";
const insforge = createServerClient({ baseUrl, anonKey, cookies: { get: ... } });

// Auth actions — safe auth for Server Actions (strips tokens from response)
import { createAuthActions } from "@insforge/sdk/ssr";
const auth = createAuthActions({ baseUrl, anonKey, cookies: ... });
```

**Route protection:** `proxy.ts` uses `updateSession()` from `@insforge/sdk/ssr/middleware`. Next.js 16 uses `export default async function proxy()` — the old `middleware.ts` is deprecated.

**Auth flow:** `insforge.auth.signInWithOAuth("google"|"github", { redirectTo })` — SDK auto-exchanges the `insforge_code` callback param. No manual callback route needed.

**Database queries — always scope to user:**
```typescript
const { data, error } = await insforge
  .from("jobs")
  .select("*")
  .eq("user_id", user.id)
  .order("found_at", { ascending: false });
```

**Invariants:**
- Never query without `user_id` filter — row-level security depends on it
- `source` in jobs table is always `"search"` or `"url"` — nothing else
- Storage paths: `resumes/{user_id}/resume.pdf`
- Always handle `{ data, error }` return — never assume success
