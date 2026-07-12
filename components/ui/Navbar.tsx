"use client";

import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/reservations", label: "Reservations" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-brass/25 bg-ash/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-display text-xl italic tracking-tight text-ink">
          Ember <span className="text-ember">&amp;</span> Ash
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-mono text-xs uppercase tracking-widest2 text-smoke transition-colors hover:text-ember"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/reservations"
            className="rounded-sm bg-ember px-5 py-2 font-mono text-xs uppercase tracking-widest2 text-ash transition-colors hover:bg-ink"
          >
            Reserve
          </Link>
        </nav>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <span
            className={cn(
              "h-px w-6 bg-ink transition-transform",
              open && "translate-y-2 rotate-45"
            )}
          />
          <span
            className={cn("h-px w-6 bg-ink transition-opacity", open && "opacity-0")}
          />
          <span
            className={cn(
              "h-px w-6 bg-ink transition-transform",
              open && "-translate-y-2 -rotate-45"
            )}
          />
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-brass/25 bg-ash px-6 py-4 md:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="py-2 font-mono text-xs uppercase tracking-widest2 text-smoke hover:text-ember"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/reservations"
            onClick={() => setOpen(false)}
            className="mt-2 rounded-sm bg-ember px-5 py-2 text-center font-mono text-xs uppercase tracking-widest2 text-ash"
          >
            Reserve
          </Link>
        </nav>
      )}
    </header>
  );
}
