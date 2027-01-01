import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Clock, Database, Github } from "lucide-react";
import { CALLDESK_MODULES, PROFILE } from "@/data/portfolio";
import { ChapterShell } from "@/components/cinematic/ChapterShell";

export const metadata: Metadata = {
  title: "PARO CallDesk — CRM & Calling Workflow",
  description: "Dedicated CRM environment showcase for PARO CallDesk, a local SQLite customer management and call preparation system.",
};

export default function CallDeskCaseStudyPage() {
  return (
    <ChapterShell
      mode="calldesk"
      chapterNumber="06"
      eyebrow="Local SQLite CRM Environment"
      title="PARO"
      highlight="CallDesk"
      description="A modular CRM and calling workflow system built inside the PARO ecosystem — prioritizing structured customer records, consent tracking, call prep, and local-first data ownership."
      backHref="/projects/paro"
      backLabel="05 · PARO Core"
      nextHref="/projects/polyglot-cortex-trainer"
      nextLabel="07 · Polyglot Cortex Trainer"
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
            PARO Repository
          </a>
          <Link
            href="/projects/paro"
            className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium glass-panel hover:border-[var(--border-strong)] transition-colors"
          >
            Back to PARO Core
          </Link>
        </div>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CALLDESK_MODULES.map((mod) => {
            const isImplemented = mod.status === "Implemented";
            return (
              <div key={mod.name} className="rounded-2xl p-5 glass-panel-strong">
                <div className="flex items-center justify-between gap-2 mb-3">
                  {isImplemented ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Clock className="h-4 w-4" style={{ color: "var(--accent-secondary)" }} />
                  )}
                  <span
                    className="rounded-full px-2.5 py-0.5 text-[10px] font-mono-tech"
                    style={{
                      background: isImplemented ? "rgba(52,211,153,0.12)" : "var(--accent-soft)",
                      color: isImplemented ? "#34d399" : "var(--accent-secondary)",
                    }}
                  >
                    {mod.status}
                  </span>
                </div>
                <h2 className="text-base font-bold">{mod.name}</h2>
                <p className="mt-1.5 text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  {mod.detail}
                </p>
              </div>
            );
          })}
        </section>

        <section className="rounded-3xl p-6 sm:p-8 glass-panel-strong">
          <div className="flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider mb-3" style={{ color: "var(--accent)" }}>
            <Database className="h-4 w-4" />
            Module Architecture
          </div>
          <p className="text-sm leading-relaxed mb-5" style={{ color: "var(--text-muted)" }}>
            Single-responsibility Node.js modules layered over local SQLite migrations:
          </p>
          <div className="flex flex-wrap gap-2">
            {[
              "calldeskDb.js",
              "calldeskApi.js",
              "customerManager.js",
              "phoneManager.js",
              "consentManager.js",
              "customerActivityManager.js",
              "followupManager.js",
              "scheduleManager.js",
              "callPrepManager.js",
              "calldeskImport.js",
              "csvParser.js",
              "excelParser.js",
              "reportsManager.js",
            ].map((file) => (
              <span
                key={file}
                className="rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs font-mono-tech"
                style={{ background: "var(--bg-elevated)", color: "var(--accent)" }}
              >
                {file}
              </span>
            ))}
          </div>
        </section>
      </div>
    </ChapterShell>
  );
}
