"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import posthog from "posthog-js";
import { insforge } from "@/lib/insforge";

/**
 * Client-side auth guard for protected pages.
 * The proxy can't enforce auth cross-origin (InsForge cookies live on
 * their domain, not localhost:3000). Instead, we check the SDK's
 * in-memory session (which reads from localStorage after OAuth exchange).
 * If not authenticated, redirect to /login.
 */
export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    insforge.auth.getCurrentUser().then(({ data }) => {
      if (!data?.user) {
        router.replace("/login");
      } else {
        posthog.identify(data.user.id, {
          email: data.user.email,
        });
        setReady(true);
      }
    });
  }, [router]);

  if (!ready) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-border border-t-accent" />
      </div>
    );
  }

  return <>{children}</>;
}
