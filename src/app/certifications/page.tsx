import type { Metadata } from "next";
import { Award } from "lucide-react";
import { CERTIFICATIONS } from "@/data/portfolio";
import { ChapterShell } from "@/components/cinematic/ChapterShell";

export const metadata: Metadata = {
  title: "Certifications & Learning",
  description: "Verified certifications, bootcamps, and workshops completed by Kasi Prasath K.",
};

export default function CertificationsPage() {
  return (
    <ChapterShell
      mode="chapter"
      chapterNumber="10"
      eyebrow="Continuous Learning"
      title="Certifications &"
      highlight="Workshops"
      description="Courses and hands-on workshops across Generative AI, SQL, Power BI, n8n AI Agents, and web development."
      backHref="/experience"
      backLabel="09 · Experience"
      nextHref="/contact"
      nextLabel="11 · Contact"
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {CERTIFICATIONS.map((cert) => (
          <div key={cert.title} className="rounded-3xl p-6 glass-panel-strong flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <Award className="h-5 w-5" style={{ color: "var(--accent)" }} />
                <span className="text-xs font-mono-tech" style={{ color: "var(--text-subtle)" }}>
                  {cert.year}
                </span>
              </div>
              <h2 className="text-lg font-bold leading-snug">{cert.title}</h2>
              <p className="mt-2 text-sm" style={{ color: "var(--text-muted)" }}>
                {cert.issuer}
              </p>
            </div>
            {cert.image && (
              <a
                href={cert.image}
                target="_blank"
                rel="noopener noreferrer"
                className="block overflow-hidden rounded-2xl border border-[var(--border)] hover:border-[var(--border-strong)] transition-colors"
              >
                <img
                  src={cert.image}
                  alt={`${cert.title} certificate`}
                  className="h-40 w-full object-cover"
                />
              </a>
            )}
          </div>
        ))}
      </div>
    </ChapterShell>
  );
}
