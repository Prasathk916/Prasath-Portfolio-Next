"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Bot,
  Briefcase,
  Cpu,
  Download,
  ExternalLink,
  FolderGit2,
  GraduationCap,
  Home,
  Mail,
  Palette,
  PhoneCall,
  Rocket,
  Search,
  Sparkles,
  User,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { THEMES, useTheme } from "./ThemeProvider";

interface CommandItem {
  id: string;
  label: string;
  group: string;
  icon: React.ReactNode;
  action: () => void;
}

export function CommandPalette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const { setTheme } = useTheme();
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  const items: CommandItem[] = useMemo(
    () => [
      { id: "home", label: "Home — The Cinematic World", group: "Chapters", icon: <Home className="h-4 w-4" />, action: () => router.push("/") },
      { id: "about", label: "01 · About", group: "Chapters", icon: <User className="h-4 w-4" />, action: () => router.push("/about") },
      { id: "education", label: "02 · Education", group: "Chapters", icon: <GraduationCap className="h-4 w-4" />, action: () => router.push("/education") },
      { id: "skills", label: "03 · Skills Ecosystem", group: "Chapters", icon: <Cpu className="h-4 w-4" />, action: () => router.push("/skills") },
      { id: "projects", label: "04 · All Projects", group: "Chapters", icon: <FolderGit2 className="h-4 w-4" />, action: () => router.push("/projects") },
      { id: "experience", label: "09 · Experience & Leadership", group: "Chapters", icon: <Briefcase className="h-4 w-4" />, action: () => router.push("/experience") },
      { id: "certifications", label: "10 · Certifications", group: "Chapters", icon: <Award className="h-4 w-4" />, action: () => router.push("/certifications") },
      { id: "contact", label: "11 · Contact", group: "Chapters", icon: <Mail className="h-4 w-4" />, action: () => router.push("/contact") },

      { id: "case-paro", label: "PARO — Personal AI Companion", group: "Worlds", icon: <Bot className="h-4 w-4" />, action: () => router.push("/projects/paro") },
      { id: "case-calldesk", label: "PARO CallDesk", group: "Worlds", icon: <PhoneCall className="h-4 w-4" />, action: () => router.push("/projects/calldesk") },
      { id: "case-polyglot", label: "Polyglot Cortex Trainer", group: "Worlds", icon: <Sparkles className="h-4 w-4" />, action: () => router.push("/projects/polyglot-cortex-trainer") },
      { id: "case-zyphora", label: "Zyphora Creations Studio", group: "Worlds", icon: <Rocket className="h-4 w-4" />, action: () => router.push("/zyphora") },

      ...THEMES.map((t) => ({
        id: `theme-${t.id}`,
        label: `Switch Theme: ${t.name}`,
        group: "Themes",
        icon: <Palette className="h-4 w-4" />,
        action: () => setTheme(t.id),
      })),

      {
        id: "resume",
        label: "Download Resume (.docx)",
        group: "Actions",
        icon: <Download className="h-4 w-4" />,
        action: () => {
          const a = document.createElement("a");
          a.href = PROFILE.resumePath;
          a.download = "Kasi_Prasath_K_Resume.docx";
          a.click();
        },
      },
      {
        id: "github",
        label: "Open GitHub Profile",
        group: "External",
        icon: <ExternalLink className="h-4 w-4" />,
        action: () => window.open(PROFILE.links.github, "_blank", "noopener,noreferrer"),
      },
      {
        id: "linkedin",
        label: "Open LinkedIn Profile",
        group: "External",
        icon: <ExternalLink className="h-4 w-4" />,
        action: () => window.open(PROFILE.links.linkedin, "_blank", "noopener,noreferrer"),
      },
    ],
    [router, setTheme]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) => i.label.toLowerCase().includes(q) || i.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[130] flex items-start justify-center bg-black/65 px-4 pt-[14vh] backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl glass-panel-strong shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0" style={{ color: "var(--accent)" }} />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a chapter, project world, theme, or link..."
                className="w-full bg-transparent text-sm outline-none placeholder:opacity-60"
              />
              <kbd className="rounded border border-[var(--border)] px-1.5 py-0.5 text-[10px] font-mono-tech" style={{ color: "var(--text-subtle)" }}>
                ESC
              </kbd>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-8 text-center text-sm" style={{ color: "var(--text-muted)" }}>
                  No matching commands found.
                </p>
              ) : (
                filtered.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      item.action();
                      onClose();
                    }}
                    className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm transition-colors hover:bg-[var(--accent-soft)] cursor-pointer"
                  >
                    <span className="flex items-center gap-3">
                      <span style={{ color: "var(--accent)" }}>{item.icon}</span>
                      <span>{item.label}</span>
                    </span>
                    <span className="flex items-center gap-2 text-[11px] font-mono-tech" style={{ color: "var(--text-subtle)" }}>
                      {item.group}
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
