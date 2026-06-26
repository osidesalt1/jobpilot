"use client";

import Link from "next/link";
import posthog from "posthog-js";

export function BottomCTA() {
  return (
    <section className="hero-gradient">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center px-6 py-24 text-center">
        {/* Headline */}
        <h2 className="max-w-2xl text-[36px] font-extrabold leading-tight text-text-primary">
          Your next job search can feel a lot less overwhelming
        </h2>

        {/* Sub-headline */}
        <p className="mt-4 max-w-xl text-base leading-relaxed text-text-secondary">
          Set up your profile, upload your resume, and start finding matches in
          minutes.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex items-center gap-4">
          <Link
            href="/login"
            onClick={() => posthog.capture("bottom_cta_get_started_clicked", { location: "bottom_cta" })}
            className="inline-flex items-center gap-2 rounded-md bg-overlay px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-overlay-dark hover:-translate-y-0.5 hover:shadow-md"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5 3.5L11 8L5 12.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Get Started
          </Link>
          <Link
            href="/find-jobs"
            onClick={() => posthog.capture("bottom_cta_find_first_match_clicked", { location: "bottom_cta" })}
            className="rounded-md border border-border bg-surface px-5 py-2.5 text-sm font-medium text-text-primary transition-all duration-200 hover:bg-surface-secondary hover:-translate-y-0.5 hover:shadow-sm"
          >
            Find Your First Match
          </Link>
        </div>
      </div>
    </section>
  );
}
