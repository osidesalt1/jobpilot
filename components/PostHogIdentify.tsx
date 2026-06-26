"use client";

import { useEffect } from "react";
import { identifyUser } from "@/lib/posthog-client";

/**
 * Place this component inside any authenticated layout or page.
 * It calls posthog.identify() with the given userId, linking
 * future PostHog events to this user.
 */
export function PostHogIdentify({ userId }: { userId: string }) {
  useEffect(() => {
    if (userId) {
      identifyUser(userId);
    }
  }, [userId]);

  return null;
}
