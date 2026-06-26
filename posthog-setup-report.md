<wizard-report>
# PostHog post-wizard report

The wizard has completed a deep integration of PostHog analytics into JobPilot — an AI-powered job-hunting assistant built on Next.js 16 (App Router). PostHog is initialized via `instrumentation-client.ts` (the recommended approach for Next.js 15.3+), routed through a `/ingest` reverse proxy configured in `next.config.ts`, and wrapped in a `PostHogProvider` for React hook access. Eight events are captured across five client-side files and one server-side API route. Users are identified in `AuthGuard` immediately after their session is confirmed, linking all subsequent events to their PostHog profile.

| Event | Description | File |
|-------|-------------|------|
| `get_started_clicked` | User clicks the primary Get Started CTA on the hero section | `components/homepage/Hero.tsx` |
| `find_first_match_clicked` | User clicks the Find Your First Match CTA on the hero section | `components/homepage/Hero.tsx` |
| `bottom_cta_get_started_clicked` | User clicks the Get Started CTA in the bottom call-to-action section | `components/homepage/BottomCTA.tsx` |
| `bottom_cta_find_first_match_clicked` | User clicks the Find Your First Match link in the bottom CTA section | `components/homepage/BottomCTA.tsx` |
| `login_initiated` | User clicks a social login button (Google or GitHub) to begin authentication | `app/(auth)/login/page.tsx` |
| `user_logged_out` | User clicks the logout button on their profile page | `app/(app)/profile/page.tsx` |
| `navbar_start_free_clicked` | User clicks the Start for Free button in the navigation bar | `components/layout/Navbar.tsx` |
| `logout_completed` | Server confirms a successful logout after invalidating the user session | `app/api/auth/logout/route.ts` |

## Next steps

We've built some insights and a dashboard for you to keep an eye on user behavior, based on the events we just instrumented:

- [Analytics basics (wizard) dashboard](https://us.posthog.com/project/486091/dashboard/1761191)
- [Homepage CTA Clicks Over Time](https://us.posthog.com/project/486091/insights/RnugZ6WI)
- [Login Provider Breakdown](https://us.posthog.com/project/486091/insights/bznbRODb)
- [Homepage CTA to Login Funnel](https://us.posthog.com/project/486091/insights/I6p9EoAx)
- [Logouts Over Time](https://us.posthog.com/project/486091/insights/rSfvKZpa)
- [Unique Users Initiating Login](https://us.posthog.com/project/486091/insights/EZ5ofzgq)

## Verify before merging

- [ ] Run a full production build (the wizard only verified the files it touched) and fix any lint or type errors introduced by the generated code.
- [ ] Run the test suite — call sites that were rewritten or instrumented may need updated mocks or fixtures.
- [ ] Add `NEXT_PUBLIC_POSTHOG_KEY` and `NEXT_PUBLIC_POSTHOG_HOST` to `.env.example` and any monorepo/bootstrap scripts so collaborators know what to set.
- [ ] Wire source-map upload (`posthog-cli sourcemap` or your bundler's upload step) into CI so production stack traces de-minify.
- [ ] Confirm the returning-visitor path also calls `identify` — the current implementation identifies on every authenticated page load via `AuthGuard`, which covers returning sessions correctly. Verify this works end-to-end after an OAuth login.

### Agent skill

We've left an agent skill folder in your project. You can use this context for further agent development when using Claude Code. This will help ensure the model provides the most up-to-date approaches for integrating PostHog.

</wizard-report>
