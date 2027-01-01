"use client";

import { motion } from "framer-motion";
import { THEMES, useTheme } from "./ThemeProvider";

export function ThemeSwitcher({ compact = false }: { compact?: boolean }) {
  const { theme, setTheme } = useTheme();

  return (
    <div
      className="inline-flex items-center gap-1 rounded-full p-1 glass-panel"
      role="group"
      aria-label="Select color theme"
    >
      {THEMES.map((t) => {
        const active = theme === t.id;
        return (
          <button
            key={t.id}
            type="button"
            onClick={() => setTheme(t.id)}
            title={t.name}
            aria-label={`Switch to ${t.name} theme`}
            aria-pressed={active}
            className="relative inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer"
            style={{ color: active ? "var(--text)" : "var(--text-muted)" }}
          >
            {active && (
              <motion.span
                layoutId={compact ? "theme-pill-compact" : "theme-pill"}
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-full"
                style={{
                  background: "var(--accent-soft)",
                  border: "1px solid var(--border-strong)",
                }}
              />
            )}
            <span
              className="relative z-10 h-2.5 w-2.5 rounded-full border border-white/30"
              style={{
                background: `linear-gradient(135deg, ${t.swatch} 30%, ${t.accent} 100%)`,
              }}
            />
            {!compact && <span className="relative z-10 hidden sm:inline">{t.name.split(" ")[0]}</span>}
          </button>
        );
      })}
    </div>
  );
}
