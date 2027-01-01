"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Download, Menu, Search, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { ThemeSwitcher } from "../ThemeSwitcher";

const CHAPTERS = [
  { num: "00", label: "Home — The World", href: "/" },
  { num: "01", label: "About", href: "/about" },
  { num: "02", label: "Education", href: "/education" },
  { num: "03", label: "Skills Ecosystem", href: "/skills" },
  { num: "04", label: "All Projects", href: "/projects" },
  { num: "05", label: "PARO — AI Companion", href: "/projects/paro" },
  { num: "06", label: "PARO CallDesk", href: "/projects/calldesk" },
  { num: "07", label: "Polyglot Cortex Trainer", href: "/projects/polyglot-cortex-trainer" },
  { num: "08", label: "Zyphora Creations", href: "/zyphora" },
  { num: "09", label: "Experience & Leadership", href: "/experience" },
  { num: "10", label: "Certifications", href: "/certifications" },
  { num: "11", label: "Contact", href: "/contact" },
];

export function CinematicNav({ onOpenPalette }: { onOpenPalette: () => void }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const current = CHAPTERS.find((c) => c.href === pathname) || CHAPTERS[0];

  return (
    <>
      {/* Minimal floating HUD bar */}
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-8 sm:pt-5 pointer-events-none">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link
            href="/"
            className="pointer-events-auto inline-flex items-center gap-3 rounded-full px-3.5 py-2 glass-panel transition-transform hover:scale-[1.02]"
          >
            <span
              className="flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-mono-tech font-bold"
              style={{ background: "var(--accent)", color: "var(--accent-contrast)" }}
            >
              {PROFILE.initials}
            </span>
            <span className="hidden sm:inline text-xs font-mono-tech uppercase tracking-[0.18em]">
              {current.href === "/" ? "HOME" : `${current.num} / ${current.label.split(" — ")[0]}`}
            </span>
          </Link>

          <div className="pointer-events-auto flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Open command palette"
              className="hidden sm:inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-mono-tech glass-panel hover:border-[var(--border-strong)] transition-colors cursor-pointer"
              style={{ color: "var(--text-muted)" }}
            >
              <Search className="h-3.5 w-3.5" />
              <span>Ctrl K</span>
            </button>

            <div className="hidden md:block">
              <ThemeSwitcher compact />
            </div>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open full-screen menu"
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-mono-tech uppercase tracking-[0.18em] glass-panel-strong hover:border-[var(--border-strong)] transition-colors cursor-pointer"
            >
              <Menu className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen cinematic chapter overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[110] flex flex-col justify-between overflow-y-auto px-5 py-6 sm:px-10 sm:py-8 backdrop-blur-2xl"
            style={{ background: "var(--surface-strong)" }}
            role="dialog"
            aria-modal="true"
            aria-label="Site chapters menu"
          >
            <div className="mx-auto flex w-full max-w-7xl items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono-tech uppercase tracking-[0.22em]" style={{ color: "var(--accent)" }}>
                  Chapter Index
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-mono-tech uppercase tracking-[0.18em] glass-panel hover:border-[var(--border-strong)] transition-colors cursor-pointer"
              >
                <span>Close</span>
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mx-auto my-8 grid w-full max-w-7xl gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {CHAPTERS.map((ch, idx) => {
                const active = pathname === ch.href;
                return (
                  <motion.div
                    key={ch.href}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.32, delay: idx * 0.025 }}
                  >
                    <Link
                      href={ch.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-center justify-between rounded-2xl border px-5 py-4 transition-all hover:-translate-y-0.5"
                      style={{
                        borderColor: active ? "var(--accent)" : "var(--border)",
                        background: active ? "var(--accent-soft)" : "var(--bg-elevated)",
                      }}
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="text-xs font-mono-tech" style={{ color: "var(--accent)" }}>
                          {ch.num}
                        </span>
                        <span className="text-lg sm:text-xl font-bold tracking-tight group-hover:text-[var(--accent)] transition-colors">
                          {ch.label}
                        </span>
                      </div>
                      <ArrowUpRight className="h-4 w-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-6">
              <div className="flex flex-wrap items-center gap-3">
                <ThemeSwitcher />
                <a
                  href={PROFILE.resumePath}
                  download="Kasi_Prasath_K_Resume.docx"
                  className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium glass-panel hover:border-[var(--border-strong)] transition-colors"
                >
                  <Download className="h-3.5 w-3.5" />
                  Resume
                </a>
              </div>
              <div className="flex items-center gap-5 text-xs font-mono-tech" style={{ color: "var(--text-muted)" }}>
                <a href={PROFILE.links.github} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent)]">
                  GitHub
                </a>
                <a href={PROFILE.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent)]">
                  LinkedIn
                </a>
                <a href={PROFILE.links.zyphoraInstagram} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent)]">
                  Zyphora
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
