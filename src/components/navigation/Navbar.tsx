"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/game", label: "Adventure" },
  { href: "/techniques", label: "Techniques" },
  { href: "/progress", label: "Progress" },
  { href: "/settings", label: "Settings" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-white/90 backdrop-blur-md py-3 shadow-[0_4px_24px_rgba(0,0,0,0.04)]"
          : "bg-transparent py-5"
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6">
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-[#111827] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a67c1e]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#a67c1e]/10 transition-colors group-hover:bg-[#a67c1e]/20">
            <Icon name="Compass" className="h-4 w-4 text-[#a67c1e]" />
          </span>
          <span className="font-display text-sm tracking-[0.2em] uppercase">
            Vedic Math Quest
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-xs font-medium tracking-[0.18em] uppercase transition-colors",
                  active
                    ? "text-[#a67c1e]"
                    : "text-[#111827]/70 hover:text-[#111827]"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="flex h-9 w-9 items-center justify-center rounded-full text-[#111827] md:hidden"
          aria-label="Toggle navigation menu"
        >
          <Icon name={mobileOpen ? "X" : "Menu"} className="h-5 w-5" />
        </button>
      </div>

      {mobileOpen && (
        <nav
          className="mx-4 mt-3 flex flex-col gap-2 rounded-2xl bg-white/95 p-4 backdrop-blur-md md:hidden"
          aria-label="Mobile"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "rounded-lg px-3 py-2 text-xs tracking-[0.18em] uppercase",
                pathname === item.href
                  ? "bg-[#a67c1e]/10 text-[#a67c1e]"
                  : "text-[#111827]/80 hover:bg-black/5"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
