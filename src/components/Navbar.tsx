"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  // the name on the left already links home, so hide this on small phones
  { href: "/", label: "Home", className: "hidden sm:inline-flex" },
  { href: "/#work", label: "Work", className: "" },
  { href: "/about", label: "About", className: "" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[rgba(204,190,177,0.42)] bg-white/65 shadow-[0_1px_0_rgba(255,255,255,0.65)_inset,0_18px_50px_rgba(102,73,48,0.08)] backdrop-blur-2xl backdrop-saturate-150 pt-[env(safe-area-inset-top)]">
      <nav
        aria-label="Main"
        className="mx-auto flex h-[var(--nav-height)] max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        <Link
          href="/"
          className="font-serif text-xl tracking-tight text-[var(--foreground)] hover:text-[var(--espresso)] transition-colors"
        >
          Daniel Seog
        </Link>

        <div className="flex items-center gap-1 sm:gap-2 text-sm">
          {links.map(({ href, label, className }) => {
            const active = href === pathname;
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`${className} rounded-full px-3 py-2 transition-colors ${
                  active
                    ? "bg-white/70 text-[var(--espresso)] shadow-sm"
                    : "text-[var(--muted)] hover:text-[var(--espresso)] hover:bg-white/50"
                }`}
              >
                {label}
              </Link>
            );
          })}
          <a
            href="#contact"
            className="ml-1 rounded-full bg-[var(--foreground)] px-4 py-2 text-white transition-colors hover:bg-[var(--accent-dark)]"
          >
            Contact
          </a>
        </div>
      </nav>
    </header>
  );
}
