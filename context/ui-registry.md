# UI Registry

Living document. Updated after every component is built. Read this before building any new component — match existing patterns exactly before inventing new ones.

---

## How to Use

Before building any component:

1. Check if a similar component already exists here
2. If yes — match its exact classes
3. If no — build it following ui-rules.md and ui-tokens.md, then add it here

After building any component — update this file with the component name, file path, and exact classes used.

---

## Components

### Feature 04 Database Schema
- **File:** `database/feature-04-schema.sql`
- **Type:** Backend schema artifact
- **Classes:** None — no UI components were added.
- **Notes:** Database-only feature. No visual patterns changed.

### Navbar
- **File:** `components/layout/Navbar.tsx`
- **Type:** Client component (`usePathname`)
- **Classes:**
  - Header: `sticky top-0 z-50 h-16 bg-surface border-b border-border`
  - Container: `mx-auto flex h-full max-w-[1440px] items-center justify-between px-6`
  - Logo text: `text-[19px] font-bold leading-7 text-text-darkest`
  - Nav links (inactive): `text-sm font-medium leading-5 transition-colors text-text-dark hover:text-text-primary`
  - Nav links (active): `text-accent`
  - CTA button: `rounded-md bg-overlay px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-overlay-dark`
- **Notes:** Active state via `usePathname() === item.href`, no underline

### Hero
- **File:** `components/homepage/Hero.tsx`
- **Type:** Server component
- **Classes:**
  - Section: `hero-gradient relative overflow-hidden`
  - Container: `mx-auto flex max-w-[1440px] flex-col items-center px-6 pb-16 pt-24 text-center`
  - Headline: `max-w-3xl text-[44px] font-bold leading-tight tracking-tight text-text-primary`
  - Sub-headline: `mt-6 max-w-2xl text-base leading-relaxed text-text-secondary`
  - Primary CTA: `inline-flex items-center gap-2 rounded-md bg-overlay px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-overlay-dark`
  - Secondary CTA: `rounded-md border border-border bg-surface px-5 py-2.5 text-sm font-medium text-text-primary transition-colors hover:bg-surface-secondary`
  - Mockup card: `overflow-hidden rounded-xl border border-border bg-surface shadow-lg`
  - Browser chrome bar: `flex items-center gap-2 border-b border-border bg-surface-secondary px-4 py-2.5`
  - URL bar: `mx-auto flex items-center gap-1.5 rounded-md bg-surface px-3 py-1 text-xs text-text-muted`
  - Traffic lights: `h-3 w-3 rounded-full` with `bg-error`, `bg-warning`, `bg-success`
- **Notes:** Hero gradient defined as `.hero-gradient` class in globals.css

### HowItWorks
- **File:** `components/homepage/HowItWorks.tsx`
- **Type:** Server component
- **Classes:**
  - Section: `bg-surface`
  - Container: `mx-auto max-w-[1440px] px-6 py-20`
  - Grid: `grid items-center gap-16 lg:grid-cols-2`
  - Heading: `text-[30px] font-bold leading-tight text-text-primary`
  - Feature title: `text-base font-semibold text-text-primary`
  - Feature description: `mt-2 text-sm leading-relaxed text-text-secondary`
  - Image card: `overflow-hidden rounded-xl border border-border bg-surface shadow-lg`
- **Notes:** Left text + right image layout. Three feature items.

### Features (Agent Log Section)
- **File:** `components/homepage/Features.tsx`
- **Type:** Server component
- **Classes:**
  - Section: `bg-surface-secondary`
  - Container: `mx-auto max-w-[1440px] px-6 py-20`
  - Grid: `grid items-center gap-16 lg:grid-cols-2`
  - Heading: `text-[30px] font-bold leading-tight text-text-primary`
  - Feature title: `text-base font-semibold text-text-primary`
  - Feature description: `mt-2 text-sm leading-relaxed text-text-secondary`
  - Terminal window: `overflow-hidden rounded-xl border border-border bg-overlay shadow-lg`
  - Terminal chrome: `flex items-center gap-2 border-b border-border-muted px-4 py-2.5`
  - Terminal body: `bg-overlay-dark p-5`
  - Traffic lights: `h-3 w-3 rounded-full` with `bg-error`, `bg-warning`, `bg-success`
  - File label: `ml-3 text-xs text-text-muted`
- **Notes:** Left agent log image + right text layout. Three feature items.

### TestimonialSection
- **File:** `components/homepage/TestimonialSection.tsx`
- **Type:** Server component
- **Classes:**
  - Section: `bg-surface`
  - Container: `mx-auto max-w-[1440px] px-6 py-20`
  - Inner: `mx-auto max-w-2xl text-center`
  - Success label: `text-xs font-semibold uppercase tracking-wider text-accent`
  - Quote: `mt-6 text-xl leading-relaxed text-text-primary`
  - Author name: `text-sm font-semibold text-text-primary`
  - Author title: `text-xs text-text-muted`
- **Notes:** Centered quote with circular avatar below

### BottomCTA
- **File:** `components/homepage/BottomCTA.tsx`
- **Type:** Server component
- **Classes:**
  - Section: `hero-gradient`
  - Container: `mx-auto flex max-w-[1440px] flex-col items-center px-6 py-24 text-center`
  - Headline: `max-w-2xl text-[30px] font-bold leading-tight text-text-primary`
  - Sub-headline: `mt-4 max-w-xl text-base leading-relaxed text-text-secondary`
  - Primary CTA: same as Hero primary CTA
  - Secondary CTA: same as Hero secondary CTA
- **Notes:** Reuses Hero gradient and button styles

### Footer
- **File:** `components/layout/Footer.tsx`
- **Type:** Server component
- **Classes:**
  - Footer: `bg-surface border-t border-border`
  - Container: `mx-auto flex max-w-[1440px] items-center justify-between px-6 py-8`
  - Logo text: `text-sm font-semibold text-text-primary`
  - Links: `text-sm font-medium text-text-secondary transition-colors hover:text-text-primary`
- **Notes:** Logo left, three nav links right

### LoginPage
- **File:** `app/(auth)/login/page.tsx`
- **Type:** Client component
- **Classes:**
  - Container: `flex min-h-screen items-center justify-center bg-background px-4`
  - Card: `w-full max-w-sm rounded-2xl border border-border bg-surface p-8 shadow-sm`
  - Heading: `text-[30px] font-bold leading-tight text-text-primary`
  - Subtitle: `mt-2 text-sm leading-relaxed text-text-secondary`
  - Google button: `inline-flex w-full items-center justify-center gap-3 rounded-md border border-border bg-surface px-4 py-2.5 text-sm font-medium text-text-primary transition-colors hover:bg-surface-secondary`
  - GitHub button: `inline-flex w-full items-center justify-center gap-3 rounded-md border border-border bg-overlay px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-overlay-dark`
- **Notes:** Two OAuth buttons (Google + GitHub) via `insforge.auth.signInWithOAuth()`. Google uses inline SVG icon, GitHub uses filled SVG icon.

### AuthGuard
- **File:** `components/AuthGuard.tsx`
- **Type:** Client component
- **Pattern:** Wraps protected page content. Calls `getCurrentUser()` → `router.replace("/login")` if unauthenticated.
- **Classes:**
  - Spinner container: `flex min-h-[50vh] items-center justify-center`
  - Spinner: `h-6 w-6 animate-spin rounded-full border-2 border-border border-t-accent`
- **Notes:** Client-side auth — proxy cannot enforce cross-origin. Reads from SDK localStorage.

### SessionBridge / SessionBridgeWrapper
- **File:** `components/SessionBridge.tsx`
- **Type:** Client component
- **Pattern:** Exchanges `?insforge_code` via `exchangeOAuthCode()`. `SessionBridgeWrapper` coordinates with `AuthGuard` — shows spinner until exchange completes.
- **Classes:** Same spinner as AuthGuard.
- **Notes:** No spinner shown when there's no OAuth code (renders children immediately).

### PostHogProvider
- **File:** `components/PostHogProvider.tsx`
- **Type:** Client component
- **Pattern:** Initializes `posthog-js` in `useEffect`, wraps children in `PostHogProvider` from `posthog-js/react`.
- **Notes:** Placed in root layout. `capture_pageview: false`.

### PostHogIdentify
- **File:** `components/PostHogIdentify.tsx`
- **Type:** Client component
- **Pattern:** Takes `userId` prop, calls `identifyUser(userId)`. Renders `null`.
- **Notes:** Drop into authenticated layouts. `resetUser()` called on logout.

### DashboardPage
- **File:** `app/(app)/dashboard/page.tsx`
- **Type:** Server component
- **Notes:** Stub page — heading + description text.

### ProfilePage
- **File:** `app/(app)/profile/page.tsx`
- **Type:** Client component
- **Classes:**
  - Heading: `text-base font-semibold leading-6 text-text-primary`
  - Subtitle: `mt-2 text-sm text-text-secondary`
  - Logout button: `rounded-md bg-error px-4 py-2 text-sm font-medium text-error-foreground transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md`
- **Notes:** Logout calls `insforge.auth.signOut()` → `resetUser()` → `window.location.href = "/"`.

### FindJobsPage
- **File:** `app/(app)/find-jobs/page.tsx`
- **Type:** Server component
- **Notes:** Stub page — heading + description text.

### NavbarWrapper
- **File:** `components/layout/NavbarWrapper.tsx`
- **Type:** Client component
- **Notes:** Wraps Navbar — visible on all pages including `/login`.

### FooterWrapper
- **File:** `components/layout/FooterWrapper.tsx`
- **Type:** Client component
- **Notes:** Wraps Footer — visible on all pages including `/login`.
