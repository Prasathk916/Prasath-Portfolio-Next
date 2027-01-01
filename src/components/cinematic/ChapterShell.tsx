"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CinematicCanvas, type SceneMode } from "./CinematicCanvas";

interface ChapterShellProps {
  mode?: SceneMode;
  chapterNumber: string;
  eyebrow: string;
  title: string;
  highlight?: string;
  description: string;
  backHref?: string;
  backLabel?: string;
  nextHref?: string;
  nextLabel?: string;
  children: React.ReactNode;
}

export function ChapterShell({
  mode = "chapter",
  chapterNumber,
  eyebrow,
  title,
  highlight,
  description,
  backHref = "/",
  backLabel = "Return to World",
  nextHref,
  nextLabel,
  children,
}: ChapterShellProps) {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <CinematicCanvas mode={mode} />

      <div className="relative z-10 px-4 pt-28 pb-20 sm:px-6 md:pt-36 md:pb-28">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <Link
              href={backHref}
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-mono-tech uppercase tracking-[0.18em] glass-panel hover:border-[var(--border-strong)] transition-colors"
              style={{ color: "var(--text-muted)" }}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {backLabel}
            </Link>

            <span className="text-xs font-mono-tech uppercase tracking-[0.22em]" style={{ color: "var(--accent)" }}>
              Chapter {chapterNumber}
            </span>
          </div>

          <motion.header
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl mb-14"
          >
            <div className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-mono-tech uppercase tracking-[0.2em] accent-pill mb-5">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--accent)" }} />
              {eyebrow}
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.03]">
              {title}{" "}
              {highlight && <span className="text-gradient">{highlight}</span>}
            </h1>

            <p className="mt-5 text-lg sm:text-xl leading-relaxed max-w-2xl" style={{ color: "var(--text-muted)" }}>
              {description}
            </p>
          </motion.header>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            {children}
          </motion.div>

          {nextHref && nextLabel && (
            <div className="mt-20 pt-10 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs font-mono-tech uppercase tracking-[0.2em]" style={{ color: "var(--text-subtle)" }}>
                Next Chapter
              </span>
              <Link
                href={nextHref}
                className="group inline-flex items-center gap-3 rounded-full px-6 py-3 text-sm font-semibold glass-panel-strong hover:border-[var(--border-strong)] transition-all"
              >
                <span>{nextLabel}</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" style={{ color: "var(--accent)" }} />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
