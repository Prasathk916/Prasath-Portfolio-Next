import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Cpu, Instagram, MapPin, Rocket, Users } from "lucide-react";
import { ZYPHORA } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Zyphora Creations — Founder Story",
  description: "The founding journey of Zyphora Creations (formerly Zyphora Studios), an MSME-registered digital solutions studio co-founded in Madurai.",
};

export default function ZyphoraCaseStudyPage() {
  return (
    <article className="px-4 pt-28 pb-20 sm:px-6 sm:pt-36">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/#zyphora"
          className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider mb-8 hover:text-[var(--accent)] transition-colors"
          style={{ color: "var(--text-muted)" }}
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Portfolio
        </Link>

        <div className="flex flex-wrap items-center gap-5 mb-8">
          <div className="h-20 w-20 overflow-hidden rounded-2xl bg-white p-2 shadow-lg shrink-0">
            <img
              src="/images/zyphora-logo.png"
              alt="Zyphora Creations Logo"
              className="h-full w-full object-contain"
            />
          </div>
          <div>
            <span className="rounded-full px-3 py-1 text-xs font-mono-tech accent-pill inline-block mb-2">
              {ZYPHORA.identity}
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
              {ZYPHORA.name}
            </h1>
          </div>
        </div>

        <p className="text-lg sm:text-xl leading-relaxed max-w-3xl" style={{ color: "var(--text-muted)" }}>
          {ZYPHORA.summary}
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl p-5 glass-panel">
            <Rocket className="h-4 w-4 mb-2" style={{ color: "var(--accent)" }} />
            <p className="text-xs font-mono-tech uppercase" style={{ color: "var(--text-subtle)" }}>Founded</p>
            <p className="mt-1 font-bold">{ZYPHORA.founded}</p>
          </div>
          <div className="rounded-2xl p-5 glass-panel">
            <Users className="h-4 w-4 mb-2" style={{ color: "var(--accent)" }} />
            <p className="text-xs font-mono-tech uppercase" style={{ color: "var(--text-subtle)" }}>Co-Founders</p>
            <p className="mt-1 font-bold">{ZYPHORA.founders.join(" & ")}</p>
          </div>
          <div className="rounded-2xl p-5 glass-panel">
            <MapPin className="h-4 w-4 mb-2" style={{ color: "var(--accent)" }} />
            <p className="text-xs font-mono-tech uppercase" style={{ color: "var(--text-subtle)" }}>Headquarters</p>
            <p className="mt-1 font-bold">{ZYPHORA.location}</p>
          </div>
        </div>

        {/* Evolution timeline */}
        <section className="mt-12 rounded-3xl p-6 sm:p-8 glass-panel">
          <h2 className="text-2xl font-bold mb-6">Evolution: From Zyphora Studios to Zyphora Creations</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {ZYPHORA.evolution.map((step) => (
              <div
                key={step.phase}
                className="rounded-2xl border border-[var(--border)] p-5"
                style={{ background: "var(--bg-elevated)" }}
              >
                <p className="text-xs font-mono-tech mb-2" style={{ color: "var(--accent)" }}>
                  {step.date}
                </p>
                <h3 className="font-bold">{step.phase}</h3>
                <p className="mt-2 text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* My role */}
        <section className="mt-8 rounded-3xl p-6 sm:p-8 glass-panel">
          <h2 className="text-2xl font-bold mb-3">My Role as Co-Founder</h2>
          <p className="text-sm sm:text-base leading-relaxed" style={{ color: "var(--text-muted)" }}>
            {ZYPHORA.myRole}
          </p>
        </section>

        {/* Services */}
        <section className="mt-8">
          <h2 className="text-2xl font-bold mb-6">Services &amp; Capabilities</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ZYPHORA.services.map((s) => (
              <div key={s.title} className="rounded-2xl p-5 glass-panel">
                <Cpu className="h-4 w-4 mb-2.5" style={{ color: "var(--accent)" }} />
                <h3 className="font-bold">{s.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-10 flex flex-wrap gap-3">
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
            href="/#contact"
            className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium glass-panel hover:border-[var(--border-strong)] transition-colors"
          >
            Work With Us
          </Link>
        </div>
      </div>
    </article>
  );
}
