"use client";

import { useEffect, useRef, useState } from "react";
import posthog from "posthog-js";
import { insforge } from "@/lib/insforge";

function hasOAuthCode() {
  if (typeof window === "undefined") return false;
  return new URLSearchParams(window.location.search).has("insforge_code");
}

/**
 * Handles the OAuth callback on the client.
 *
 * The SDK's detectAuthCallback is private and runs during module init (SSR
 * where window is undefined). We call the public exchangeOAuthCode() here
 * during client hydration, reading ?insforge_code from the URL.
 */
function SessionBridge({ onReady }: { onReady: () => void }) {
  const ranRef = useRef(false);

  useEffect(() => {
    if (ranRef.current) return;
    ranRef.current = true;

    async function handle() {
      const params = new URLSearchParams(window.location.search);
      const code = params.get("insforge_code");

      if (code) {
        window.history.replaceState({}, "", window.location.pathname);

        const { error } = await insforge.auth.exchangeOAuthCode(code);
        if (error) {
          console.debug("OAuth code exchange failed:", error.message);
          posthog.capture("login_failed", {
            reason: "oauth_exchange_failed",
            error: error.message,
          });
        } else {
          posthog.capture("login_completed", {
            method: "oauth",
            provider: "insforge",
          });
        }
      }

      onReady();
    }

    handle();
  }, [onReady]);

  return null;
}

/**
 * Coordinates the OAuth callback with AuthGuard.
 *
 * - No OAuth code in URL: renders children immediately (no spinner).
 * - OAuth code present: shows spinner until exchange completes, then
 *   renders children so AuthGuard can verify getCurrentUser().
 */
export function SessionBridgeWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [ready, setReady] = useState(!hasOAuthCode());

  // If there's no OAuth code, we're already ready — don't even mount
  // SessionBridge to avoid an extra render cycle.
  if (ready && !hasOAuthCode()) {
    return <>{children}</>;
  }

  return (
    <>
      <SessionBridge onReady={() => setReady(true)} />
      {ready ? (
        children
      ) : (
        <div className="flex min-h-[50vh] items-center justify-center">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-border border-t-accent" />
        </div>
      )}
    </>
  );
}
