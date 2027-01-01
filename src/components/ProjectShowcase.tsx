"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { FEATURED_PROJECTS, type ProjectItem } from "@/data/portfolio";

const FILTERS: Array<"All" | ProjectItem["category"]> = [
  "All",
  "AI & Agents",
  "Full-Stack",
  "Web",
  "Analytics",
];

export function ProjectShowcase() {
  const [filter, setFilter] = useState<"All" | ProjectItem["category"]>("All");

  const filtered =
    filter === "All"
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category === filter);

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-8">
        {FILTERS.map((f) => {
          const active = filter === f;
          return (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className="rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer"
              style={{
                background: active ? "var(--accent)" : "var(--surface)",
                color: active ? "var(--accent-contrast)" : "var(--text-muted)",
                border: `1px solid ${active ? "var(--accent)" : "var(--border)"}`,
              }}
            >
              {f}
            </button>
          );
        })}
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project, idx) => (
          <motion.article
            layout
            key={project.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: Math.min(idx * 0.05, 0.2) }}
            className={`group flex flex-col justify-between rounded-3xl p-6 glass-panel transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)] ${
              project.featured && filter === "All" && idx === 0 ? "lg:col-span-2" : ""
            }`}
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="rounded-full px-2.5 py-0.5 text-[11px] font-mono-tech accent-pill">
                  {project.category}
                </span>
                <span className="text-[11px] font-mono-tech" style={{ color: "var(--text-subtle)" }}>
                  {project.status}
                </span>
              </div>

              <h3 className="text-xl font-bold tracking-tight group-hover:text-[var(--accent)] transition-colors">
                {project.name}
              </h3>
              <p className="mt-1 text-sm font-medium" style={{ color: "var(--accent-ice)" }}>
                {project.tagline}
              </p>
              <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                {project.description}
              </p>

              <ul className="mt-4 space-y-1.5 text-xs" style={{ color: "var(--text-muted)" }}>
                {project.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full" style={{ background: "var(--accent)" }} />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-5 border-t border-[var(--border)]">
              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md px-2 py-0.5 text-[11px] font-mono-tech"
                    style={{ background: "var(--bg-elevated)", color: "var(--text-muted)", border: "1px solid var(--border)" }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {project.caseStudyUrl && (
                  <Link
                    href={project.caseStudyUrl}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold transition-colors hover:underline"
                    style={{ color: "var(--accent)" }}
                  >
                    Case Study
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium transition-colors hover:text-[var(--accent)]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium transition-colors hover:text-[var(--accent)]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
