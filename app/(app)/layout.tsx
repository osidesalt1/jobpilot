"use client";

import { AuthGuard } from "@/components/AuthGuard";
import { SessionBridgeWrapper } from "@/components/SessionBridge";

/**
 * Protected app layout.
 *
 * SessionBridgeWrapper: awaits OAuth code exchange before rendering children.
 * AuthGuard: checks getCurrentUser() to verify authentication.
 *
 * Both run on every protected page — SessionBridgeWrapper handles the
 * initial OAuth callback, AuthGuard handles subsequent auth checks.
 */
export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="mx-auto w-full max-w-[1440px] px-8 py-8">
      <SessionBridgeWrapper>
        <AuthGuard>{children}</AuthGuard>
      </SessionBridgeWrapper>
    </main>
  );
}
