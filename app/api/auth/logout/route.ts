import { createServerClient } from "@insforge/sdk/ssr";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { createPostHogServer } from "@/lib/posthog-server";

/**
 * Server-side logout — calls InsForge to invalidate the session, clears
 * the httpOnly cookie in the response, and redirects to the homepage.
 * More reliable than client-side signOut() because cookie clearance
 * happens atomically with the redirect response.
 */
export async function POST(request: Request) {
  const cookieStore = await cookies();
  const distinctId = request.headers.get("X-POSTHOG-DISTINCT-ID") ?? "anonymous";

  // Create server client with access to the browser's cookies
  const insforge = createServerClient({
    baseUrl: process.env.NEXT_PUBLIC_INSFORGE_BASE_URL!,
    anonKey: process.env.NEXT_PUBLIC_INSFORGE_ANON_KEY!,
    cookies: {
      get: (name: string) => {
        const cookie = cookieStore.get(name);
        return cookie?.value;
      },
    },
  });

  // Invalidate session on InsForge
  await insforge.auth.signOut();

  const posthog = createPostHogServer();
  posthog.capture({
    distinctId,
    event: "logout_completed",
    properties: { source: "api" },
  });
  await posthog.shutdown();

  // Redirect to homepage — the response clears the cookie atomically
  const response = NextResponse.redirect(new URL("/", process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"));

  // Explicitly clear the refresh token cookie
  response.cookies.set("insforge_refresh_token", "", {
    path: "/api/auth",
    expires: new Date(0),
    httpOnly: true,
    secure: true,
    sameSite: "none",
  });

  return response;
}
