import type { Metadata } from "next";
import { SkillEcosystem } from "@/components/SkillEcosystem";
import { ChapterShell } from "@/components/cinematic/ChapterShell";

export const metadata: Metadata = {
  title: "Skills Ecosystem",
  description: "Technical stack of Kasi Prasath K across programming, frontend, backend, databases, AI automation, and analytics.",
};

export default function SkillsPage() {
  return (
    <ChapterShell
      mode="chapter"
      chapterNumber="03"
      eyebrow="Technical Stack"
      title="Skills"
      highlight="Ecosystem"
      description="Tools, languages, databases, and AI workflows I actively use to build software — presented honestly with no invented proficiency percentages."
      backHref="/education"
      backLabel="02 · Education"
      nextHref="/projects"
      nextLabel="04 · All Projects"
    >
      <SkillEcosystem />
    </ChapterShell>
  );
}
