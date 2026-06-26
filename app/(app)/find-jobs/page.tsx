"use client";

import { useEffect } from "react";
import posthog from "posthog-js";

export default function FindJobsPage() {
  useEffect(() => {
    posthog.capture("page_viewed", { page: "find_jobs" });
  }, []);

  return (
    <div>
      <h1 className="text-base font-semibold leading-6 text-text-primary">
        Find Jobs
      </h1>
      <p className="mt-2 text-sm text-text-secondary">
        Search and browse job listings powered by Adzuna.
      </p>
    </div>
  );
}
