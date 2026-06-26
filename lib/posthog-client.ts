import posthog from "posthog-js";

/**
 * Call after a user successfully signs in to link PostHog events
 * to the authenticated user.
 */
export function identifyUser(userId: string) {
  posthog.identify(userId);
}

/**
 * Call on logout to reset PostHog identity.
 */
export function resetUser() {
  posthog.reset();
}
