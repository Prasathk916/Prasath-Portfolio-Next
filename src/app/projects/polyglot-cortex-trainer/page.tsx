import type { Metadata } from "next";
import { Github, Globe, Network, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { ChapterShell } from "@/components/cinematic/ChapterShell";

export const metadata: Metadata = {
  title: "Polyglot Cortex Trainer",
  description: "Neural mindmap environment for Polyglot Cortex Trainer — an AI-powered multilingual learning and exam preparation project.",
};

export default function PolyglotCaseStudyPage() {
  return (
    <ChapterShell
      mode="polyglot"
      chapterNumber="07"
      eyebrow="Neural Mindmap Environment"
      title="Polyglot"
      highlight="Cortex Trainer"
      description="An AI-powered multilingual learning and mindmap-based exam preparation project — transforming dense syllabus topics into connected visual knowledge networks."
      backHref="/projects/calldesk"
      backLabel="06 · PARO CallDesk"
      nextHref="/zyphora"
      nextLabel="08 · Zyphora Creations"
    >
      <div className="space-y-10">
        <div>
          <a
            href={PROFILE.links.polyglotRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
            style={{ background: "var(--accent)", color: "var(--accent-contrast)" }}
          >
            <Github className="h-4 w-4" />
            View Repository on GitHub
          </a>
        </div>

        <section className="grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl p-6 glass-panel-strong">
            <Sparkles className="h-5 w-5 mb-3" style={{ color: "var(--accent)" }} />
            <h2 className="text-lg font-bold">Project Purpose</h2>
            <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              Students often struggle to revise large technical chapters from flat walls of text. Polyglot Cortex Trainer organizes concepts into digestible, interconnected nodes.
            </p>
          </div>
          <div className="rounded-3xl p-6 glass-panel-strong">
            <Network className="h-5 w-5 mb-3" style={{ color: "var(--accent)" }} />
            <h2 className="text-lg font-bold">Mindmap Organization</h2>
            <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              Visual hierarchy helps learners see parent concepts, subtopics, and relationships at a glance for faster recall during exam preparation.
            </p>
          </div>
          <div className="rounded-3xl p-6 glass-panel-strong">
            <Globe className="h-5 w-5 mb-3" style={{ color: "var(--accent)" }} />
            <h2 className="text-lg font-bold">Multilingual Direction</h2>
            <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              Designed around multilingual accessibility so learners can comprehend and review core ideas comfortably beyond English-only material.
            </p>
          </div>
        </section>

        <section className="rounded-3xl p-6 sm:p-8 glass-panel">
          <h2 className="text-xl font-bold mb-3">Repository &amp; Verification Note</h2>
          <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
            Live star and fork counts are fetched dynamically on the Projects Archive page when the GitHub API is reachable. To avoid displaying stale or unverified metrics, no static star count is hardcoded here.
          </p>
          <a
            href={PROFILE.links.polyglotRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-mono-tech hover:underline"
            style={{ color: "var(--accent)" }}
          >
            github.com/Prasathk916/polyglot-cortex-trainer
          </a>
        </section>
      </div>
    </ChapterShell>
  );
}
