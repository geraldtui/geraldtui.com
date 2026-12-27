"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site";

const navItems = [
  { label: "Focus", href: "/#focus" },
  { label: "Impact", href: "/#impact" },
  { label: "YouTube", href: "/#youtube" },
  { label: "Resume", href: "/resume" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-50 border-b border-white/10 bg-[#0B0B0B]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="group flex items-center gap-3 text-sm font-medium tracking-tight text-[#F5F5F5]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#141414] font-mono text-xs font-bold tracking-wider text-[#F5C451] transition-colors group-hover:border-[#F5C451]/60">
            GT
          </span>
          <span className="font-mono text-xs tracking-wide text-[#F5F5F5]/90 group-hover:text-white">
            {siteConfig.domain}
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => {
            const isActive = item.href === "/resume" && pathname === "/resume";
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm transition-colors ${
                  isActive
                    ? "text-[#F5C451]"
                    : "text-[#A1A1AA] hover:text-[#F5F5F5]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/#contact"
            className="rounded-lg bg-[#F5C451] px-4 py-2 text-sm font-semibold text-[#0B0B0B] transition-colors hover:bg-[#FFD26B]"
          >
            Get in Touch
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-lg border border-white/10 p-2 text-[#A1A1AA] hover:text-white md:hidden"
          aria-label="Toggle navigation menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="border-t border-white/10 bg-[#0F0F0F] px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-1.5 text-sm text-[#D4D4D8] hover:text-[#F5C451]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/#contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex justify-center rounded-lg bg-[#F5C451] px-4 py-2.5 text-sm font-semibold text-[#0B0B0B]"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
