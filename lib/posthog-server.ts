import { PostHog } from "posthog-node";

/**
 * Create a server-side PostHog client. Always call `await client.shutdown()`
 * in the same function after capturing events — events are lost without it.
 */
export function createPostHogServer() {
  return new PostHog(process.env.NEXT_PUBLIC_POSTHOG_KEY!, {
    host: process.env.NEXT_PUBLIC_POSTHOG_HOST!,
    flushAt: 1,
    flushInterval: 0,
  });
}
