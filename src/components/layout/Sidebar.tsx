"use client";

import { motion } from "framer-motion";
import { GraduationCap, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { isNavActive, NAV_ITEMS } from "@/lib/navigation";

export function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navContent = (
    <>
      <header className="mb-8 flex items-center gap-3 px-2">
        <Link
          href="/"
          className="flex items-center gap-3"
          onClick={() => setMobileOpen(false)}
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500">
            <GraduationCap className="h-5 w-5 text-white" aria-hidden="true" />
          </div>
          <span className="hidden text-lg font-bold text-zinc-100 lg:block">
            NextGen
          </span>
          <span className="hidden text-lg font-bold text-zinc-100 md:block lg:hidden">
            NG
          </span>
        </Link>
      </header>

      <ul className="flex flex-1 flex-col gap-1 md:gap-2">
        {NAV_ITEMS.map(({ id, label, href, icon: Icon }) => {
          const isActive = isNavActive(pathname, href);
          return (
            <li key={id}>
              <Link
                href={href}
                onClick={() => setMobileOpen(false)}
                className="relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-400 transition-colors hover:text-zinc-100 md:justify-center lg:justify-start"
                aria-current={isActive ? "page" : undefined}
              >
                {isActive && (
                  <motion.span
                    layoutId="sidebar-highlight"
                    className="absolute inset-0 rounded-xl border border-violet-500/20 bg-violet-500/15"
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  />
                )}
                <Icon className="relative z-10 h-5 w-5 shrink-0" aria-hidden="true" />
                <span className="relative z-10 hidden lg:inline">{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        className="fixed left-4 top-4 z-50 flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/90 text-zinc-300 backdrop-blur-sm md:hidden"
        aria-label="Open navigation menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      <nav
        aria-label="Main navigation"
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-zinc-800/80 bg-zinc-950/95 px-4 py-2 backdrop-blur-md md:static md:flex md:h-screen md:w-16 md:flex-col md:border-r md:border-t-0 md:px-3 md:py-6 lg:w-56"
      >
        <div className="hidden md:flex md:flex-col md:flex-1">{navContent}</div>

        <ul className="flex items-center justify-around md:hidden">
          {NAV_ITEMS.map(({ id, label, href, icon: Icon }) => {
            const isActive = isNavActive(pathname, href);
            return (
              <li key={id}>
                <Link
                  href={href}
                  className="relative flex flex-col items-center gap-1 rounded-lg px-3 py-2 text-xs text-zinc-400"
                  aria-label={label}
                  aria-current={isActive ? "page" : undefined}
                >
                  {isActive && (
                    <motion.span
                      layoutId="mobile-nav-highlight"
                      className="absolute inset-0 rounded-lg bg-violet-500/15"
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    />
                  )}
                  <Icon className="relative z-10 h-5 w-5" aria-hidden="true" />
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation menu"
          />
          <aside className="absolute left-0 top-0 flex h-full w-64 flex-col border-r border-zinc-800 bg-zinc-950 p-6">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="mb-6 flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 hover:text-zinc-100"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
            {navContent}
          </aside>
        </div>
      )}
    </>
  );
}
