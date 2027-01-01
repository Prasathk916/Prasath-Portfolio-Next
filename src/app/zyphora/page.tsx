import type { Metadata } from "next";
import Link from "next/link";
import { Cpu, Instagram, MapPin, Rocket, Users } from "lucide-react";
import { ZYPHORA } from "@/data/portfolio";
import { ChapterShell } from "@/components/cinematic/ChapterShell";

export const metadata: Metadata = {
  title: "Zyphora Creations — Digital Solutions Studio",
  description: "The founding journey of Zyphora Creations (formerly Zyphora Studios), an MSME-registered digital solutions studio co-founded in Madurai.",
};

export default function ZyphoraPage() {
  return (
    <ChapterShell
      mode="zyphora"
      chapterNumber="08"
      eyebrow={ZYPHORA.identity}
      title="Zyphora"
      highlight="Creations"
      description={ZYPHORA.summary}
      backHref="/projects/polyglot-cortex-trainer"
      backLabel="07 · Polyglot Cortex"
      nextHref="/experience"
      nextLabel="09 · Experience & Leadership"
    >
      <div className="space-y-8">
        <div className="grid gap-5 md:grid-cols-12 items-center">
          <div className="md:col-span-4 flex justify-center">
            <div className="flex h-44 w-44 items-center justify-center rounded-[2rem] bg-white p-5 shadow-2xl">
              <img
                src="/images/zyphora-logo.png"
                alt="Zyphora Creations Logo"
                className="h-full w-full object-contain"
              />
            </div>
          </div>
          <div className="md:col-span-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl p-5 glass-panel-strong">
              <Rocket className="h-4 w-4 mb-2" style={{ color: "var(--accent)" }} />
              <p className="text-xs font-mono-tech uppercase" style={{ color: "var(--text-subtle)" }}>Founded</p>
              <p className="mt-1 font-bold">{ZYPHORA.founded}</p>
            </div>
            <div className="rounded-2xl p-5 glass-panel-strong">
              <Users className="h-4 w-4 mb-2" style={{ color: "var(--accent)" }} />
              <p className="text-xs font-mono-tech uppercase" style={{ color: "var(--text-subtle)" }}>Co-Founders</p>
              <p className="mt-1 font-bold">{ZYPHORA.founders.join(" & ")}</p>
            </div>
            <div className="rounded-2xl p-5 glass-panel-strong">
              <MapPin className="h-4 w-4 mb-2" style={{ color: "var(--accent)" }} />
              <p className="text-xs font-mono-tech uppercase" style={{ color: "var(--text-subtle)" }}>Location</p>
              <p className="mt-1 font-bold">{ZYPHORA.location}</p>
            </div>
          </div>
        </div>

        <section className="rounded-3xl p-6 sm:p-8 glass-panel-strong">
          <h2 className="text-2xl font-bold mb-6">Evolution: Zyphora Studios → Zyphora Creations</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {ZYPHORA.evolution.map((step) => (
              <div key={step.phase} className="rounded-2xl border border-[var(--border)] p-5" style={{ background: "var(--bg-elevated)" }}>
                <p className="text-xs font-mono-tech mb-2" style={{ color: "var(--accent)" }}>{step.date}</p>
                <h3 className="font-bold">{step.phase}</h3>
                <p className="mt-2 text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>{step.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl p-6 sm:p-8 glass-panel">
          <h2 className="text-2xl font-bold mb-3">My Role as Co-Founder</h2>
          <p className="text-sm sm:text-base leading-relaxed" style={{ color: "var(--text-muted)" }}>
            {ZYPHORA.myRole}
          </p>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ZYPHORA.services.map((s) => (
            <div key={s.title} className="rounded-2xl p-5 glass-panel-strong">
              <Cpu className="h-4 w-4 mb-2.5" style={{ color: "var(--accent)" }} />
              <h3 className="font-bold">{s.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>{s.description}</p>
            </div>
          ))}
        </section>

        <div className="flex flex-wrap gap-3">
          <a
            href={ZYPHORA.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
            style={{ background: "var(--accent)", color: "var(--accent-contrast)" }}
          >
            <Instagram className="h-4 w-4" />
            Follow @zyphora_creations
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium glass-panel hover:border-[var(--border-strong)] transition-colors"
          >
            Work With Us
          </Link>
        </div>
      </div>
    </ChapterShell>
  );
}
