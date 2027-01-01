import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection";
import { ChapterShell } from "@/components/cinematic/ChapterShell";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Kasi Prasath K for internships, AI collaborations, or Zyphora Creations projects.",
};

export default function ContactPage() {
  return (
    <ChapterShell
      mode="home"
      chapterNumber="11"
      eyebrow="Connect"
      title="Start a"
      highlight="Conversation"
      description="Open to software engineering internships, AI product collaborations, and digital studio projects through Zyphora Creations."
      backHref="/certifications"
      backLabel="10 · Certifications"
      nextHref="/"
      nextLabel="Return to Opening Scene"
    >
      <ContactSection />
    </ChapterShell>
  );
}
