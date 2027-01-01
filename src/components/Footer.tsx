import Link from "next/link";
import { Github, Instagram, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] px-4 sm:px-6 backdrop-blur-md" style={{ background: "var(--surface)" }}>
      <div className="mx-auto max-w-6xl py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img
                src="/images/kasi-portrait.jpg"
                alt={PROFILE.name}
                className="h-11 w-11 rounded-full object-cover border border-[var(--border-strong)]"
              />
              <div>
                <p className="font-semibold">{PROFILE.name}</p>
                <p className="text-xs font-mono-tech" style={{ color: "var(--text-muted)" }}>
                  {PROFILE.location}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              Interactive cinematic portfolio — software engineering, PARO AI ecosystem, and Zyphora Creations.
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              <a href={PROFILE.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="flex h-9 w-9 items-center justify-center rounded-full glass-panel hover:border-[var(--border-strong)] transition-colors">
                <Github className="h-4 w-4" />
              </a>
              <a href={PROFILE.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="flex h-9 w-9 items-center justify-center rounded-full glass-panel hover:border-[var(--border-strong)] transition-colors">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href={PROFILE.links.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-full glass-panel hover:border-[var(--border-strong)] transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
              <a href={`mailto:${PROFILE.email}`} aria-label="Email" className="flex h-9 w-9 items-center justify-center rounded-full glass-panel hover:border-[var(--border-strong)] transition-colors">
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-mono-tech uppercase tracking-widest mb-4" style={{ color: "var(--text-subtle)" }}>
              Chapters
            </h3>
            <ul className="space-y-2.5 text-sm" style={{ color: "var(--text-muted)" }}>
              <li><Link href="/about" className="hover:text-[var(--accent)] transition-colors">About</Link></li>
              <li><Link href="/education" className="hover:text-[var(--accent)] transition-colors">Education</Link></li>
              <li><Link href="/skills" className="hover:text-[var(--accent)] transition-colors">Skills</Link></li>
              <li><Link href="/experience" className="hover:text-[var(--accent)] transition-colors">Experience</Link></li>
              <li><Link href="/certifications" className="hover:text-[var(--accent)] transition-colors">Certifications</Link></li>
              <li><Link href="/contact" className="hover:text-[var(--accent)] transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-mono-tech uppercase tracking-widest mb-4" style={{ color: "var(--text-subtle)" }}>
              Project Worlds
            </h3>
            <ul className="space-y-2.5 text-sm" style={{ color: "var(--text-muted)" }}>
              <li><Link href="/projects" className="hover:text-[var(--accent)] transition-colors">All Projects</Link></li>
              <li><Link href="/projects/paro" className="hover:text-[var(--accent)] transition-colors">PARO — Personal AI Companion</Link></li>
              <li><Link href="/projects/calldesk" className="hover:text-[var(--accent)] transition-colors">PARO CallDesk CRM</Link></li>
              <li><Link href="/projects/polyglot-cortex-trainer" className="hover:text-[var(--accent)] transition-colors">Polyglot Cortex Trainer</Link></li>
              <li><Link href="/zyphora" className="hover:text-[var(--accent)] transition-colors">Zyphora Creations Studio</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[var(--border)] pt-6 text-xs" style={{ color: "var(--text-subtle)" }}>
          <p>© {new Date().getFullYear()} {PROFILE.name}. Built with Next.js, Three.js, GSAP &amp; Framer Motion.</p>
          <p className="font-mono-tech">Madurai, Tamil Nadu, India</p>
        </div>
      </div>
    </footer>
  );
}
