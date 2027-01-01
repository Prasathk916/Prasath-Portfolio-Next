"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, Mail, MessageSquare, Mic, Share2, Volume2 } from "lucide-react";

type CompanionState = "idle" | "listening" | "thinking" | "speaking";
type ModuleTab = "memory" | "whatsapp" | "gmail" | "linkedin";

const STATE_INFO: Record<
  CompanionState,
  { label: string; caption: string; color: string }
> = {
  idle: {
    label: "Ready",
    caption: "PARO waits locally on 127.0.0.1:3000 with NVIDIA primary & Ollama backup.",
    color: "var(--accent)",
  },
  listening: {
    label: "Listening",
    caption: "Browser Web Speech API captures speech into an editable input box before sending.",
    color: "#38bdf8",
  },
  thinking: {
    label: "Thinking",
    caption: "Recalls matching snippets from memory.json and routes through processInput().",
    color: "var(--accent-secondary)",
  },
  speaking: {
    label: "Speaking",
    caption: "Delivers response visually and speaks aloud via speechSynthesis when unmuted.",
    color: "#34d399",
  },
};

const MODULE_PREVIEWS: Record<
  ModuleTab,
  { title: string; badge: string; lines: string[]; note: string }
> = {
  memory: {
    title: "memoryManager.js",
    badge: "Implemented",
    lines: [
      "Category: projects -> \"Building PARO locally in Node.js\"",
      "Recall: Selective keyword matching injects only relevant snippets",
      "Safety: Blocks API keys & secrets; confirms sensitive entries",
    ],
    note: "Backed up automatically if JSON corruption is detected.",
  },
  whatsapp: {
    title: "whatsappManager.js",
    badge: "Stage 1–3 Implemented",
    lines: [
      "Command: whatsapp inbox / unread / read: <contact>",
      "Security: HMAC-SHA256 webhook signature verification",
      "Drafting: Suggests replies in whatsapp_drafts.json",
    ],
    note: "Draft-only locally. No outbound messages are sent automatically.",
  },
  gmail: {
    title: "gmailManager.js",
    badge: "Read-Only OAuth",
    lines: [
      "Scope: gmail.readonly (strictly no send/modify permissions)",
      "Commands: gmail summarize / ask / suggest reply",
      "Safety: Wraps email text as untrusted <email_data>",
    ],
    note: "Suggestions stored locally in gmail_suggestions.json.",
  },
  linkedin: {
    title: "linkedinManager.js",
    badge: "Planner + Generator",
    lines: [
      "Schedule: 4-day manual weekly English planner (Mon/Wed/Fri/Sun)",
      "Drafts: Unique draftId per generation without overwriting",
      "Quality: Rejects truncated responses & avoids fabricated facts",
    ],
    note: "Generated via active AI provider after explicit yes/no consent.",
  },
};

export function ParoInteractiveDemo() {
  const [state, setState] = useState<CompanionState>("listening");
  const [tab, setTab] = useState<ModuleTab>("memory");

  const activeState = STATE_INFO[state];
  const activeModule = MODULE_PREVIEWS[tab];

  return (
    <div className="rounded-3xl glass-panel-strong overflow-hidden border border-[var(--border-strong)]">
      {/* Mock window header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] px-5 py-3.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          <span className="ml-2 text-xs font-mono-tech" style={{ color: "var(--text-muted)" }}>
            paro://local-companion-preview
          </span>
        </div>
        <span className="rounded-full px-2.5 py-0.5 text-[11px] font-mono-tech accent-pill">
          Interactive UI Mockup
        </span>
      </div>

      <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-12">
        {/* Left: Mascot & voice states */}
        <div className="lg:col-span-5 flex flex-col items-center justify-between rounded-2xl border border-[var(--border)] p-5 text-center" style={{ background: "var(--bg-elevated)" }}>
          <div className="relative mb-4">
            <motion.div
              animate={
                state === "listening"
                  ? { scale: [1, 1.12, 1], opacity: [0.35, 0.7, 0.35] }
                  : state === "thinking"
                  ? { rotate: [0, 360] }
                  : state === "speaking"
                  ? { scale: [1, 1.08, 1], opacity: [0.4, 0.85, 0.4] }
                  : { opacity: 0.25 }
              }
              transition={{
                duration: state === "thinking" ? 6 : 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -inset-2.5 rounded-full blur-md"
              style={{ background: activeState.color }}
            />
            <img
              src="/images/paro-mascot.jpg"
              alt="PARO Companion Mascot"
              className="relative z-10 h-28 w-28 sm:h-32 sm:w-32 rounded-full object-cover border-2"
              style={{ borderColor: activeState.color }}
            />
          </div>

          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-widest mb-1.5" style={{ color: activeState.color }}>
              {state === "listening" && <Mic className="h-3.5 w-3.5" />}
              {state === "thinking" && <Brain className="h-3.5 w-3.5" />}
              {state === "speaking" && <Volume2 className="h-3.5 w-3.5" />}
              <span>{activeState.label} State</span>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed max-w-xs mx-auto" style={{ color: "var(--text-muted)" }}>
              {activeState.caption}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap justify-center gap-1.5">
            {(["idle", "listening", "thinking", "speaking"] as CompanionState[]).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setState(s)}
                className="rounded-full px-3 py-1.5 text-xs font-medium capitalize transition-all cursor-pointer"
                style={{
                  background: state === s ? "var(--accent)" : "var(--surface)",
                  color: state === s ? "var(--accent-contrast)" : "var(--text-muted)",
                  border: "1px solid var(--border)",
                }}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Right: Modular workflows */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="flex flex-wrap gap-2 mb-4">
            {[
              { id: "memory" as ModuleTab, label: "Memory", icon: <Brain className="h-3.5 w-3.5" /> },
              { id: "whatsapp" as ModuleTab, label: "WhatsApp", icon: <MessageSquare className="h-3.5 w-3.5" /> },
              { id: "gmail" as ModuleTab, label: "Gmail (RO)", icon: <Mail className="h-3.5 w-3.5" /> },
              { id: "linkedin" as ModuleTab, label: "LinkedIn", icon: <Share2 className="h-3.5 w-3.5" /> },
            ].map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer"
                  style={{
                    background: active ? "var(--accent-soft)" : "var(--bg-elevated)",
                    borderColor: active ? "var(--border-strong)" : "var(--border)",
                    borderWidth: "1px",
                    borderStyle: "solid",
                    color: active ? "var(--accent)" : "var(--text-muted)",
                  }}
                >
                  {item.icon}
                  {item.label}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="flex-1 rounded-2xl border border-[var(--border)] p-5"
              style={{ background: "var(--bg-elevated)" }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <h4 className="font-mono-tech text-sm font-semibold">{activeModule.title}</h4>
                <span className="rounded-full px-2.5 py-0.5 text-[11px] font-mono-tech accent-pill">
                  {activeModule.badge}
                </span>
              </div>

              <div className="space-y-2.5">
                {activeModule.lines.map((line) => (
                  <div
                    key={line}
                    className="rounded-xl border border-[var(--border)] px-3.5 py-2.5 text-xs sm:text-sm font-mono-tech"
                    style={{ background: "var(--surface)", color: "var(--text)" }}
                  >
                    <span style={{ color: "var(--accent)" }}>&gt; </span>
                    {line}
                  </div>
                ))}
              </div>

              <p className="mt-4 text-xs" style={{ color: "var(--text-subtle)" }}>
                {activeModule.note}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
