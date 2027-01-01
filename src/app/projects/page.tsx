import type { Metadata } from "next";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { GitHubActivity } from "@/components/GitHubActivity";
import { ChapterShell } from "@/components/cinematic/ChapterShell";

export const metadata: Metadata = {
  title: "Projects",
  description: "All featured software, AI, full-stack, web, and analytics projects built by Kasi Prasath K.",
};

export default function ProjectsPage() {
  return (
    <ChapterShell
      mode="home"
      chapterNumber="04"
      eyebrow="Project Archive"
      title="Selected"
      highlight="Works"
      description="Explore every major build — from the PARO AI ecosystem to full-stack platforms, open-source tools, and live GitHub repositories."
      backHref="/skills"
      backLabel="03 · Skills"
      nextHref="/projects/paro"
      nextLabel="05 · PARO AI Companion"
    >
      <div className="space-y-12">
        <ProjectShowcase />
        <GitHubActivity />
      </div>
    </ChapterShell>
  );
}
