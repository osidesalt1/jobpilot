"use client";

import Link from "next/link";
import Image from "next/image";
import posthog from "posthog-js";

export function Hero() {
  return (
    <section className="hero-gradient relative overflow-hidden">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center px-6 pb-16 pt-24 text-center">
        {/* Headline */}
        <h1 className="max-w-3xl text-[52px] font-extrabold leading-tight tracking-tight text-text-primary">
          Job hunting is hard.
          <br />
          Your tools shouldn&rsquo;t be.
        </h1>

        {/* Sub-headline */}
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-text-secondary">
          Stop applying blind. JobPilot finds the jobs, researches the
          companies, and gives you everything you need to stand out.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex items-center gap-4">
          <Link
            href="/login"
            onClick={() => posthog.capture("get_started_clicked", { location: "hero" })}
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
            onClick={() => posthog.capture("find_first_match_clicked", { location: "hero" })}
            className="rounded-md border border-border bg-surface px-5 py-2.5 text-sm font-medium text-text-primary transition-all duration-200 hover:bg-surface-secondary hover:-translate-y-0.5 hover:shadow-sm"
          >
            Find Your First Match
          </Link>
        </div>

        {/* Dashboard Mockup */}
        <div className="mt-16 w-full max-w-4xl">
          <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-lg">
            {/* Browser chrome */}
            <div className="flex items-center gap-2 border-b border-border bg-surface-secondary px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-full bg-error" />
                <span className="h-3 w-3 rounded-full bg-warning" />
                <span className="h-3 w-3 rounded-full bg-success" />
              </div>
              <div className="mx-auto flex items-center gap-1.5 rounded-md bg-surface px-3 py-1 text-xs text-text-muted">
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    x="1.5"
                    y="1.5"
                    width="9"
                    height="9"
                    rx="2"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                </svg>
                jobpilot.ai/dashboard
              </div>
            </div>
            {/* Screenshot */}
            <Image
              src="/images/dashboard-demo.png"
              alt="JobPilot dashboard showing stats, recent activity, and analytics charts"
              width={896}
              height={560}
              className="w-full"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
