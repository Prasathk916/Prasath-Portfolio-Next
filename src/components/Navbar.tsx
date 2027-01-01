"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { ThemeSwitcher } from "./ThemeSwitcher";

const NAV_ITEMS = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "PARO", href: "/#paro" },
  { label: "Zyphora", href: "/#zyphora" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar({ onOpenPalette }: { onOpenPalette: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2.5 sm:px-5 transition-all duration-300 ${
          scrolled ? "glass-panel-strong shadow-lg shadow-black/20" : "glass-panel"
        }`}
      >
        <Link
          href="/"
          className="flex items-center gap-2.5 font-semibold tracking-tight whitespace-nowrap"
        >
          <span
            className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-mono-tech font-bold"
            style={{
              background: "var(--accent)",
              color: "var(--accent-contrast)",
            }}
          >
            {PROFILE.initials}
          </span>
          <span className="text-sm sm:text-base">{PROFILE.shortName}</span>
        </Link>

        <div className="hidden lg:flex items-center gap-6">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium transition-colors hover:opacity-100 opacity-80"
              style={{ color: "var(--text)" }}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette"
            className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium glass-panel transition-colors cursor-pointer hover:border-[var(--border-strong)]"
            style={{ color: "var(--text-muted)" }}
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden md:inline rounded px-1.5 py-0.5 text-[10px] font-mono-tech border border-[var(--border)]">
              Ctrl K
            </kbd>
          </button>

          <div className="hidden sm:block">
            <ThemeSwitcher compact />
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-full glass-panel cursor-pointer"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-6xl rounded-3xl p-5 glass-panel-strong shadow-2xl lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-base font-medium transition-colors hover:bg-[var(--accent-soft)]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-[var(--border)] flex items-center justify-between gap-3">
              <span className="text-xs font-mono-tech uppercase tracking-wider" style={{ color: "var(--text-subtle)" }}>
                Theme
              </span>
              <ThemeSwitcher />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
