"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  Bot,
  Briefcase,
  Cpu,
  Download,
  GraduationCap,
  Mail,
  PhoneCall,
  Play,
  Rocket,
  Sparkles,
} from "lucide-react";
import { PROFILE, ZYPHORA } from "@/data/portfolio";
import { CinematicCanvas } from "@/components/cinematic/CinematicCanvas";
import { CinematicIntro } from "@/components/cinematic/CinematicIntro";

const SCENES = [
  { id: "scene-01", num: "01", label: "Opening" },
  { id: "scene-02", num: "02", label: "Identity" },
  { id: "scene-03", num: "03", label: "PARO AI" },
  { id: "scene-04", num: "04", label: "Zyphora" },
  { id: "scene-05", num: "05", label: "Works" },
  { id: "scene-06", num: "06", label: "Horizon" },
];

export default function CinematicHomePage() {
  const scrollProgressRef = useRef(0);
  const introProgressRef = useRef(1);
  const pageRef = useRef<HTMLDivElement | null>(null);
  const [activeScene, setActiveScene] = useState(0);
  const [introActive, setIntroActive] = useState(false);

  const handlePlayIntro = () => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    scrollProgressRef.current = 0;
    setIntroActive(true);
  };

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Sync total scroll progress directly into Three.js ref (zero React re-renders!)
      ScrollTrigger.create({
        trigger: pageRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
          const idx = Math.min(
            SCENES.length - 1,
            Math.floor(self.progress * SCENES.length)
          );
          setActiveScene(idx);
        },
      });

      // Cinematic reveal on each scene element
      gsap.utils.toArray<HTMLElement>("[data-cinematic-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 48, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const jumpToScene = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div ref={pageRef} className="relative overflow-x-clip">
      <CinematicIntro
        active={introActive}
        introProgressRef={introProgressRef}
        onStart={() => setIntroActive(true)}
        onComplete={() => setIntroActive(false)}
      />

      {/* Persistent full-screen interactive 3D shader world */}
      <CinematicCanvas
        mode="home"
        scrollProgressRef={scrollProgressRef}
        introProgressRef={introProgressRef}
      />

      {/* Homepage content fades/hides cleanly whenever the full-screen intro is active */}
      <div
        aria-hidden={introActive}
        className={`transition-opacity duration-500 ${
          introActive ? "opacity-0 pointer-events-none select-none invisible" : "opacity-100"
        }`}
      >

      {/* Minimal side scene indicator */}
      <aside
        aria-label="Scene progress indicator"
        className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 lg:flex"
      >
        {SCENES.map((s, idx) => {
          const active = activeScene === idx;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => jumpToScene(s.id)}
              className="group flex items-center gap-2.5 cursor-pointer"
              aria-label={`Jump to ${s.label} scene`}
            >
              <span
                className={`text-[10px] font-mono-tech uppercase tracking-[0.2em] transition-all ${
                  active ? "opacity-100 translate-x-0" : "opacity-0 translate-x-2 group-hover:opacity-70 group-hover:translate-x-0"
                }`}
                style={{ color: active ? "var(--accent)" : "var(--text-muted)" }}
              >
                {s.label}
              </span>
              <span
                className="block rounded-full transition-all duration-300"
                style={{
                  width: active ? 22 : 6,
                  height: 6,
                  background: active ? "var(--accent)" : "var(--border-strong)",
                }}
              />
            </button>
          );
        })}
      </aside>

      {/* SCENE 01 — OPENING TITLE FRAME */}
      <section
        id="scene-01"
        className="relative flex min-h-[100svh] flex-col items-center justify-center px-4 text-center sm:px-6"
      >
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-5xl"
        >
          <p
            className="text-xs font-mono-tech uppercase tracking-[0.35em] mb-6"
            style={{ color: "var(--accent)" }}
          >
            Madurai, India • Interactive 3D Portfolio
          </p>

          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[6.5rem] font-bold tracking-tight leading-[0.94] drop-shadow-2xl">
            <span className="block">KASI</span>
            <span className="block text-gradient">PRASATH K</span>
          </h1>

          <p
            className="mx-auto mt-7 max-w-2xl text-base sm:text-xl leading-relaxed"
            style={{ color: "var(--text-muted)" }}
          >
            Software Developer · AI Builder · Creator of{" "}
            <strong style={{ color: "var(--text)" }}>PARO</strong> · Co-Founder of{" "}
            <strong style={{ color: "var(--text)" }}>Zyphora Creations</strong>
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => jumpToScene("scene-02")}
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-transform hover:scale-[1.03] cursor-pointer"
              style={{
                background: "var(--accent)",
                color: "var(--accent-contrast)",
              }}
            >
              Begin Journey
              <ArrowDown className="h-4 w-4" />
            </button>

            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium glass-panel-strong hover:border-[var(--border-strong)] transition-colors"
            >
              Explore Chapters
              <ArrowRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={handlePlayIntro}
              aria-label="Replay opening title sequence"
              className="inline-flex items-center gap-2 rounded-full px-4 py-3.5 text-xs font-mono-tech uppercase tracking-wider glass-panel hover:border-[var(--border-strong)] transition-colors cursor-pointer"
              style={{ color: "var(--text-muted)" }}
            >
              <Play className="h-3.5 w-3.5" />
              Intro
            </button>
          </div>
        </motion.div>

        <div className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[10px] font-mono-tech uppercase tracking-[0.28em]" style={{ color: "var(--text-subtle)" }}>
          <span>Scroll To Explore</span>
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="h-6 w-[1px]"
            style={{ background: "var(--accent)" }}
          />
        </div>
      </section>

      {/* SCENE 02 — IDENTITY & BUILDER ETHOS */}
      <section
        id="scene-02"
        className="relative flex min-h-[100svh] items-center px-4 py-24 sm:px-6"
      >
        <div className="mx-auto w-full max-w-6xl">
          <div
            data-cinematic-reveal
            className="grid items-center gap-8 rounded-[2.5rem] p-6 sm:p-10 md:p-14 glass-panel-strong lg:grid-cols-12"
          >
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-xs overflow-hidden rounded-[2rem] border border-[var(--border-strong)] p-2 shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
                <div className="relative overflow-hidden rounded-[1.5rem] aspect-[4/5]">
                  <img
                    src="/images/kasi-portrait.jpg"
                    alt="Kasi Prasath K"
                    className="cinematic-photo h-full w-full object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="film-grain pointer-events-none absolute inset-0 opacity-[0.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(255,255,255,0.04) 0%, transparent 35%, rgba(3,5,10,0.48) 100%)",
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-mono-tech uppercase tracking-[0.28em] mb-4" style={{ color: "var(--accent)" }}>
                Scene 02 — The Builder
              </p>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08]">
                A student who refuses to stop at tutorials.
              </h2>
              <p className="mt-5 text-base sm:text-lg leading-relaxed" style={{ color: "var(--text-muted)" }}>
                {PROFILE.aboutLead}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
                  style={{ background: "var(--accent)", color: "var(--accent-contrast)" }}
                >
                  Open About Chapter
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/education"
                  className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium glass-panel hover:border-[var(--border-strong)] transition-colors"
                >
                  <GraduationCap className="h-4 w-4" />
                  Education
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SCENE 03 — PARO AI WORLD */}
      <section
        id="scene-03"
        className="relative flex min-h-[100svh] items-center px-4 py-24 sm:px-6"
      >
        <div className="mx-auto w-full max-w-6xl">
          <div
            data-cinematic-reveal
            className="grid items-center gap-10 rounded-[2.5rem] border border-[var(--border-strong)] p-6 sm:p-10 md:p-14 glass-panel-strong lg:grid-cols-12"
          >
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-mono-tech uppercase tracking-[0.2em] accent-pill mb-5">
                <Bot className="h-3.5 w-3.5" />
                Scene 03 — Flagship AI Ecosystem
              </div>
              <h2 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.04]">
                Enter <span className="text-gradient">PARO</span>
              </h2>
              <p className="mt-4 text-base sm:text-lg leading-relaxed max-w-xl" style={{ color: "var(--text-muted)" }}>
                Your everyday AI companion — built from scratch in Node.js with persistent categorized memory, browser Voice UI, NVIDIA cloud speed, local Ollama fallback, and modular CRM workflows in CallDesk.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/projects/paro"
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
                  style={{ background: "var(--accent)", color: "var(--accent-contrast)" }}
                >
                  Enter PARO World
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/projects/calldesk"
                  className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium glass-panel hover:border-[var(--border-strong)] transition-colors"
                >
                  <PhoneCall className="h-4 w-4" />
                  PARO CallDesk
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center">
              <div className="relative">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
                  className="absolute -inset-5 rounded-full border border-dashed"
                  style={{ borderColor: "var(--accent)" }}
                />
                <motion.div
                  animate={{ scale: [1, 1.08, 1], opacity: [0.3, 0.55, 0.3] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -inset-2 rounded-full blur-2xl"
                  style={{ background: "var(--accent)" }}
                />
                <img
                  src="/images/paro-mascot.jpg"
                  alt="PARO Mascot"
                  className="relative z-10 h-48 w-48 sm:h-60 sm:w-60 rounded-full object-cover border-2 shadow-2xl"
                  style={{ borderColor: "var(--accent)" }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SCENE 04 — ZYPHORA CREATIONS STUDIO */}
      <section
        id="scene-04"
        className="relative flex min-h-[100svh] items-center px-4 py-24 sm:px-6"
      >
        <div className="mx-auto w-full max-w-6xl">
          <div
            data-cinematic-reveal
            className="grid items-center gap-10 rounded-[2.5rem] border border-[var(--border-strong)] p-6 sm:p-10 md:p-14 glass-panel-strong lg:grid-cols-12"
          >
            <div className="lg:col-span-5 flex justify-center">
              <div className="flex h-48 w-48 sm:h-56 sm:w-56 items-center justify-center rounded-[2.25rem] bg-white p-6 shadow-2xl">
                <img
                  src="/images/zyphora-logo.png"
                  alt="Zyphora Creations"
                  className="h-full w-full object-contain"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-mono-tech uppercase tracking-[0.2em] accent-pill mb-5">
                <Rocket className="h-3.5 w-3.5" />
                Scene 04 — {ZYPHORA.identity}
              </div>
              <h2 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.04]">
                {ZYPHORA.name}
              </h2>
              <p className="mt-4 text-base sm:text-lg leading-relaxed max-w-xl" style={{ color: "var(--text-muted)" }}>
                Co-founded on {ZYPHORA.founded} with Rithishwaran in Madurai. Evolved from {ZYPHORA.formerName} into a creative technology studio delivering websites, apps, custom software, AI solutions, and brand identity.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/zyphora"
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
                  style={{ background: "var(--accent)", color: "var(--accent-contrast)" }}
                >
                  Enter Zyphora Studio
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={ZYPHORA.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium glass-panel hover:border-[var(--border-strong)] transition-colors"
                >
                  @zyphora_creations
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SCENE 05 — SELECTED WORKS STAGE */}
      <section
        id="scene-05"
        className="relative flex min-h-[100svh] items-center px-4 py-24 sm:px-6"
      >
        <div className="mx-auto w-full max-w-6xl">
          <div data-cinematic-reveal className="mb-10 max-w-2xl">
            <p className="text-xs font-mono-tech uppercase tracking-[0.28em] mb-3" style={{ color: "var(--accent)" }}>
              Scene 05 — Selected Works
            </p>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.06]">
              Explore every build in depth.
            </h2>
          </div>

          <div data-cinematic-reveal className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Polyglot Cortex Trainer",
                meta: "Neural Mindmap · AI",
                desc: "AI-powered multilingual learning and mindmap-based exam preparation trainer.",
                href: "/projects/polyglot-cortex-trainer",
              },
              {
                title: "AutoMart",
                meta: "Full-Stack · Live Demo",
                desc: "3-role car parts e-commerce platform built with React, TypeScript & Supabase.",
                href: "/projects",
              },
              {
                title: "Titans Hub & More",
                meta: "Archive · Open Source",
                desc: "Department portal, JS Holidays, Sales BI dashboard, and live GitHub repositories.",
                href: "/projects",
              },
            ].map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group flex flex-col justify-between rounded-3xl p-7 glass-panel-strong transition-all hover:-translate-y-1.5 hover:border-[var(--border-strong)]"
              >
                <div>
                  <span className="text-xs font-mono-tech uppercase tracking-wider" style={{ color: "var(--accent)" }}>
                    {item.meta}
                  </span>
                  <h3 className="mt-3 text-2xl font-bold tracking-tight group-hover:text-[var(--accent)] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                    {item.desc}
                  </p>
                </div>
                <div className="mt-8 inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider" style={{ color: "var(--accent)" }}>
                  Open Chapter
                  <ArrowUpRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SCENE 06 — THE HORIZON (PORTALS + CONTACT) */}
      <section
        id="scene-06"
        className="relative flex min-h-[100svh] items-center px-4 py-24 sm:px-6"
      >
        <div className="mx-auto w-full max-w-6xl">
          <div data-cinematic-reveal className="rounded-[2.5rem] p-6 sm:p-10 md:p-14 glass-panel-strong text-center">
            <p className="text-xs font-mono-tech uppercase tracking-[0.28em] mb-4" style={{ color: "var(--accent)" }}>
              Scene 06 — The Horizon
            </p>
            <h2 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.04] max-w-3xl mx-auto">
              Let&apos;s build what&apos;s <span className="text-gradient">next</span>.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base sm:text-lg" style={{ color: "var(--text-muted)" }}>
              Jump straight to any chapter or start a conversation about internships, AI collaborations, or Zyphora Creations.
            </p>

            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 text-left">
              {[
                { label: "Skills Ecosystem", href: "/skills", icon: <Cpu className="h-4 w-4" /> },
                { label: "Experience & Clubs", href: "/experience", icon: <Briefcase className="h-4 w-4" /> },
                { label: "Certifications", href: "/certifications", icon: <Award className="h-4 w-4" /> },
                { label: "All Projects", href: "/projects", icon: <Sparkles className="h-4 w-4" /> },
              ].map((p) => (
                <Link
                  key={p.href}
                  href={p.href}
                  className="flex items-center justify-between rounded-2xl border border-[var(--border)] px-5 py-4 transition-colors hover:border-[var(--border-strong)]"
                  style={{ background: "var(--bg-elevated)" }}
                >
                  <span className="flex items-center gap-2.5 text-sm font-semibold">
                    <span style={{ color: "var(--accent)" }}>{p.icon}</span>
                    {p.label}
                  </span>
                  <ArrowUpRight className="h-4 w-4 opacity-60" />
                </Link>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
                style={{ background: "var(--accent)", color: "var(--accent-contrast)" }}
              >
                <Mail className="h-4 w-4" />
                Contact Kasi Prasath
              </Link>
              <a
                href={PROFILE.resumePath}
                download="Kasi_Prasath_K_Resume.docx"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium glass-panel hover:border-[var(--border-strong)] transition-colors"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            </div>
          </div>
        </div>
      </section>
      </div>
    </div>
  );
}
