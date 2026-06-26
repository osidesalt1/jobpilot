"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import posthog from "posthog-js";

const navItems = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Find Jobs", href: "/find-jobs" },
  { label: "Profile", href: "/profile" },
] as const;

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 h-16 bg-surface border-b border-border">
      <nav className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <Image
            src="/logo.png"
            alt="JobPilot"
            width={36}
            height={36}
            className="rounded-[10px]"
          />
          <span className="text-[19px] font-bold leading-7 text-text-darkest">
            JobPilot
          </span>
        </Link>

        {/* Nav Links */}
        <div className="flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() =>
                  posthog.capture("nav_link_clicked", {
                    destination: item.href.replace("/", ""),
                    label: item.label,
                  })
                }
                className={`text-sm font-medium leading-5 transition-colors ${
                  isActive
                    ? "text-accent"
                    : "text-text-dark hover:text-text-primary"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* CTA */}
        <Link
          href="/login"
          onClick={() => posthog.capture("navbar_start_free_clicked")}
          className="rounded-md bg-overlay px-4 py-2 text-sm font-medium text-white transition-all duration-200 hover:bg-overlay-dark hover:-translate-y-0.5 hover:shadow-md"
        >
          Start for free
        </Link>
      </nav>
    </header>
  );
}
