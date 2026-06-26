"use client";

import { useEffect } from "react";
import posthog from "posthog-js";
import { insforge } from "@/lib/insforge";
import { resetUser } from "@/lib/posthog-client";

export default function ProfilePage() {
  useEffect(() => {
    posthog.capture("page_viewed", { page: "profile" });
  }, []);
  const handleLogout = async () => {
    posthog.capture("user_logged_out");

    // 1. Clear InsForge session + SDK localStorage state
    //    Client-side signOut calls InsForge to invalidate the token
    //    AND clears localStorage (what AuthGuard checks).
    await insforge.auth.signOut();

    // 2. Reset PostHog identity
    resetUser();

    // 3. Navigate to homepage — hard reload to clear all in-memory state
    window.location.href = "/";
  };

  return (
    <div>
      <h1 className="text-base font-semibold leading-6 text-text-primary">
        Profile
      </h1>
      <p className="mt-2 text-sm text-text-secondary">
        Manage your profile, resume, and job preferences.
      </p>

      <div className="mt-6 border-t border-border pt-6">
        <button
          onClick={handleLogout}
          className="rounded-md bg-error px-4 py-2 text-sm font-medium text-error-foreground transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
        >
          Log out
        </button>
      </div>
    </div>
  );
}
