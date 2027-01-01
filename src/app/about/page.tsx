import type { Metadata } from "next";
import { MapPin, Sparkles } from "lucide-react";
import { JOURNEY_STEPS, PROFILE } from "@/data/portfolio";
import { ChapterShell } from "@/components/cinematic/ChapterShell";

export const metadata: Metadata = {
  title: "About",
  description: "About Kasi Prasath K — B.Tech IT student, software developer, AI builder, and co-founder of Zyphora Creations.",
};

export default function AboutPage() {
  return (
    <ChapterShell
      mode="chapter"
      chapterNumber="01"
      eyebrow="Identity"
      title="About"
      highlight="Kasi Prasath K"
      description={PROFILE.aboutLead}
      nextHref="/education"
      nextLabel="02 · Education"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-5">
          <div className="overflow-hidden rounded-3xl glass-panel-strong p-3 border border-[var(--border-strong)] shadow-[0_30px_80px_rgba(0,0,0,0.4)]">
            <div className="relative overflow-hidden rounded-2xl aspect-[4/5]">
              <img
                src="/images/kasi-portrait.jpg"
                alt={PROFILE.name}
                className="cinematic-photo h-full w-full object-cover object-top"
              />
              <div aria-hidden="true" className="film-grain pointer-events-none absolute inset-0 opacity-[0.04]" />
            </div>
          </div>
          <div className="rounded-2xl p-5 glass-panel flex items-center gap-3 text-sm">
            <MapPin className="h-4 w-4 shrink-0" style={{ color: "var(--accent)" }} />
            <span>{PROFILE.location}</span>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-3xl p-6 sm:p-8 glass-panel-strong">
            <h2 className="text-2xl font-bold mb-4">My Story</h2>
            <p className="text-base leading-relaxed" style={{ color: "var(--text-muted)" }}>
              {PROFILE.aboutStory}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {PROFILE.identities.map((id) => (
                <span key={id} className="rounded-full px-3 py-1 text-xs font-mono-tech accent-pill">
                  {id}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-3xl p-6 sm:p-8 glass-panel">
            <div className="flex items-center gap-2 text-xs font-mono-tech uppercase tracking-widest mb-5" style={{ color: "var(--accent)" }}>
              <Sparkles className="h-4 w-4" />
              Personal Timeline
            </div>
            <div className="space-y-4">
              {JOURNEY_STEPS.map((step) => (
                <div key={step.title} className="rounded-2xl border border-[var(--border)] p-4" style={{ background: "var(--bg-elevated)" }}>
                  <span className="text-[11px] font-mono-tech" style={{ color: "var(--accent)" }}>
                    {step.year}
                  </span>
                  <h3 className="text-base font-bold mt-0.5">{step.title}</h3>
                  <p className="text-xs sm:text-sm mt-1 leading-relaxed" style={{ color: "var(--text-muted)" }}>
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </ChapterShell>
  );
}
