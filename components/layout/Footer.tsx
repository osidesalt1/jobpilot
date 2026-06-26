import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-surface border-t border-border">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo.png"
            alt="JobPilot"
            width={28}
            height={28}
            className="rounded-lg"
          />
          <span className="text-sm font-semibold text-text-primary">
            JobPilot
          </span>
        </Link>

        {/* Links */}
        <div className="flex items-center gap-6">
          <Link
            href="/dashboard"
            className="text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
          >
            Dashboard
          </Link>
          <Link
            href="#"
            className="text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
          >
            Privacy Policy
          </Link>
          <Link
            href="#"
            className="text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
          >
            Terms &amp; Condition
          </Link>
        </div>
      </div>
    </footer>
  );
}
