import type { Metadata } from "next";
import { Briefcase, Users } from "lucide-react";
import { EXPERIENCE, LEADERSHIP } from "@/data/portfolio";
import { ChapterShell } from "@/components/cinematic/ChapterShell";

export const metadata: Metadata = {
  title: "Experience & Leadership",
  description: "Startup, internship, and campus leadership experience of Kasi Prasath K.",
};

export default function ExperiencePage() {
  return (
    <ChapterShell
      mode="chapter"
      chapterNumber="09"
      eyebrow="Track Record"
      title="Experience &"
      highlight="Leadership"
      description="Hands-on roles across startup building, full-stack and Python internships, and technical community leadership."
      backHref="/zyphora"
      backLabel="08 · Zyphora Creations"
      nextHref="/certifications"
      nextLabel="10 · Certifications"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-5">
          {EXPERIENCE.map((exp) => (
            <div key={`${exp.org}-${exp.role}`} className="rounded-3xl p-6 sm:p-8 glass-panel-strong">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-mono-tech accent-pill">
                  <Briefcase className="h-3.5 w-3.5" />
                  {exp.type}
                </span>
                <span className="text-xs font-mono-tech" style={{ color: "var(--text-subtle)" }}>
                  {exp.period}
                </span>
              </div>
              <h2 className="text-2xl font-bold">{exp.role}</h2>
              <p className="text-sm font-medium mt-1" style={{ color: "var(--accent-ice)" }}>
                {exp.org} · {exp.location}
              </p>
              <ul className="mt-4 space-y-2 text-sm" style={{ color: "var(--text-muted)" }}>
                {exp.points.map((p) => (
                  <li key={p} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: "var(--accent)" }} />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="lg:col-span-5 space-y-5">
          {LEADERSHIP.map((item) => (
            <div key={item.org} className="rounded-3xl p-6 sm:p-8 glass-panel-strong">
              <div className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-mono-tech accent-pill mb-4">
                <Users className="h-3.5 w-3.5" />
                Leadership
              </div>
              <h2 className="text-2xl font-bold">{item.role}</h2>
              <p className="text-sm font-medium mt-1" style={{ color: "var(--accent-ice)" }}>
                {item.org}
              </p>
              <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </ChapterShell>
  );
}
