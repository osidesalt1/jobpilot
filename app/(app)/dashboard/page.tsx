"use client";

import { useEffect } from "react";
import posthog from "posthog-js";

export default function DashboardPage() {
  useEffect(() => {
    posthog.capture("page_viewed", { page: "dashboard" });
  }, []);

  return (
    <div>
      <h1 className="text-base font-semibold leading-6 text-text-primary">
        Dashboard
      </h1>
      <p className="mt-2 text-sm text-text-secondary">
        Your stats, recent activity, and analytics will appear here.
      </p>
    </div>
  );
}
