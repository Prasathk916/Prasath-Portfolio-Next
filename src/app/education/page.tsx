import type { Metadata } from "next";
import { GraduationCap, School } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { ChapterShell } from "@/components/cinematic/ChapterShell";

export const metadata: Metadata = {
  title: "Education",
  description: "Academic journey of Kasi Prasath K — B.Tech Information Technology at NPR College of Engineering and Technology.",
};

export default function EducationPage() {
  return (
    <ChapterShell
      mode="chapter"
      chapterNumber="02"
      eyebrow="Academic Foundation"
      title="Education &"
      highlight="Growth"
      description="Combining formal Information Technology engineering studies with continuous hands-on product building."
      backHref="/about"
      backLabel="01 · About"
      nextHref="/skills"
      nextLabel="03 · Skills Ecosystem"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-3xl p-7 sm:p-10 glass-panel-strong border border-[var(--border-strong)]">
          <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-mono-tech accent-pill mb-5">
            <GraduationCap className="h-3.5 w-3.5" />
            Undergraduate
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold">{PROFILE.education.degree}</h2>
          <p className="mt-2 text-lg font-medium" style={{ color: "var(--accent-ice)" }}>
            {PROFILE.education.college}
          </p>
          <p className="mt-1 text-sm" style={{ color: "var(--text-muted)" }}>
            {PROFILE.education.place} · {PROFILE.education.graduation}
          </p>

          <div className="mt-8 rounded-2xl border border-[var(--border)] p-5 flex items-center gap-5" style={{ background: "var(--bg-elevated)" }}>
            <span className="text-4xl font-bold font-mono-tech" style={{ color: "var(--accent)" }}>
              {PROFILE.education.cgpa}
            </span>
            <div>
              <p className="text-sm font-semibold">Current CGPA</p>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                {PROFILE.education.cgpaNote}
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="overflow-hidden rounded-3xl glass-panel p-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
            <div className="relative overflow-hidden rounded-2xl aspect-[4/3]">
              <img
                src="/images/kasi-signature-photo.jpg"
                alt="Kasi Prasath K"
                className="cinematic-photo h-full w-full object-cover object-top"
              />
              <div aria-hidden="true" className="film-grain pointer-events-none absolute inset-0 opacity-[0.04]" />
            </div>
          </div>

          <div className="rounded-3xl p-6 glass-panel-strong">
            <div className="flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider mb-3" style={{ color: "var(--accent)" }}>
              <School className="h-4 w-4" />
              Higher Secondary
            </div>
            <h3 className="text-xl font-bold">{PROFILE.education.school.level}</h3>
            <p className="mt-1 text-sm" style={{ color: "var(--text-muted)" }}>
              {PROFILE.education.school.name}
            </p>
            <p className="mt-2 text-xs font-mono-tech" style={{ color: "var(--accent)" }}>
              {PROFILE.education.school.period} · Score: {PROFILE.education.school.score}
            </p>
          </div>
        </div>
      </div>
    </ChapterShell>
  );
}
