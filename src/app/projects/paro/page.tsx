import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Clock, Github, ShieldCheck } from "lucide-react";
import { PARO_AI_LAB, PARO_FEATURES, PROFILE } from "@/data/portfolio";
import { ParoInteractiveDemo } from "@/components/ParoInteractiveDemo";
import { ChapterShell } from "@/components/cinematic/ChapterShell";

export const metadata: Metadata = {
  title: "PARO — Personal AI Companion",
  description: "Dedicated AI world for PARO, a privacy-first personal AI companion built with Node.js, persistent memory, Voice UI, NVIDIA API, and local Ollama fallback.",
};

export default function ParoCaseStudyPage() {
  return (
    <ChapterShell
      mode="paro"
      chapterNumber="05"
      eyebrow="AI Companion Environment"
      title="PARO —"
      highlight="Personal AI Companion"
      description="Your everyday AI companion — built from scratch in Node.js with persistent memory, voice interaction, NVIDIA cloud speed, and local Ollama fallback."
      backHref="/projects"
      backLabel="04 · All Projects"
      nextHref="/projects/calldesk"
      nextLabel="06 · PARO CallDesk"
    >
      <div className="space-y-10">
        <div className="flex flex-wrap gap-3">
          <a
            href={PROFILE.links.paroRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
            style={{ background: "var(--accent)", color: "var(--accent-contrast)" }}
          >
            <Github className="h-4 w-4" />
            View on GitHub
          </a>
          <Link
            href="/projects/calldesk"
            className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium glass-panel hover:border-[var(--border-strong)] transition-colors"
          >
            Explore PARO CallDesk
          </Link>
        </div>

        <ParoInteractiveDemo />

        <section className="rounded-3xl p-6 sm:p-8 glass-panel-strong">
          <h2 className="text-2xl font-bold mb-6">System Architecture</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { title: "1. Interfaces", items: ["Terminal CLI (readline)", "Browser Voice UI (Web Speech API)", "Local HTTP Server (127.0.0.1:3000)"] },
              { title: "2. Core Brain & Safety", items: ["processInput() router", "memoryManager.js selective recall", "Explicit yes/no confirmation gates"] },
              { title: "3. Models & Workflows", items: ["NVIDIA API (primary) + Ollama (backup)", "WhatsApp drafts & Gmail read-only", "LinkedIn planner & workspace files"] },
            ].map((col) => (
              <div key={col.title} className="rounded-2xl border border-[var(--border)] p-5" style={{ background: "var(--bg-elevated)" }}>
                <h3 className="text-sm font-mono-tech font-semibold mb-3" style={{ color: "var(--accent)" }}>
                  {col.title}
                </h3>
                <ul className="space-y-2 text-sm" style={{ color: "var(--text-muted)" }}>
                  {col.items.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl p-6 sm:p-8 glass-panel-strong">
            <h2 className="flex items-center gap-2 text-xl font-bold mb-5">
              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              Implemented Features
            </h2>
            <ul className="space-y-3 text-sm" style={{ color: "var(--text-muted)" }}>
              {PARO_FEATURES.implemented.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl p-6 sm:p-8 glass-panel-strong">
            <h2 className="flex items-center gap-2 text-xl font-bold mb-5">
              <Clock className="h-5 w-5" style={{ color: "var(--accent-secondary)" }} />
              Planned Features
            </h2>
            <ul className="space-y-3 text-sm" style={{ color: "var(--text-muted)" }}>
              {PARO_FEATURES.planned.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: "var(--accent-secondary)" }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 rounded-2xl border border-[var(--border)] p-4" style={{ background: "var(--bg-elevated)" }}>
              <p className="flex items-center gap-2 text-xs font-mono-tech uppercase mb-1.5" style={{ color: "var(--accent)" }}>
                <ShieldCheck className="h-4 w-4" />
                Privacy Design Note
              </p>
              <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
                API keys, OAuth tokens, drafts, and memory files stay strictly local and are excluded from Git. PARO never sends emails or WhatsApp messages autonomously.
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-3xl p-6 sm:p-8 glass-panel">
          <h2 className="text-2xl font-bold">{PARO_AI_LAB.title} — Connected Research Track</h2>
          <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
            {PARO_AI_LAB.description}
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {PARO_AI_LAB.focusAreas.map((a) => (
              <div key={a.title} className="rounded-xl border border-[var(--border)] p-4" style={{ background: "var(--bg-elevated)" }}>
                <p className="text-sm font-semibold">{a.title}</p>
                <p className="mt-1 text-xs" style={{ color: "var(--text-muted)" }}>{a.detail}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </ChapterShell>
  );
}
