"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type ThemeId = "midnight" | "arctic" | "obsidian";

export const THEMES: { id: ThemeId; name: string; swatch: string; accent: string }[] = [
  { id: "midnight", name: "Midnight Cyber", swatch: "#05070d", accent: "#22d3ee" },
  { id: "arctic", name: "Arctic Glass", swatch: "#f4f7fb", accent: "#0284c7" },
  { id: "obsidian", name: "Obsidian Pro", swatch: "#0b0b0e", accent: "#a78bfa" },
];

interface ThemeContextValue {
  theme: ThemeId;
  setTheme: (theme: ThemeId) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "midnight",
  setTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeId>("midnight");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("kp-theme") as ThemeId | null;
    if (saved && (saved === "midnight" || saved === "arctic" || saved === "obsidian")) {
      setThemeState(saved);
      document.documentElement.setAttribute("data-theme", saved);
    } else {
      document.documentElement.setAttribute("data-theme", "midnight");
    }
    setMounted(true);
  }, []);

  const setTheme = (next: ThemeId) => {
    setThemeState(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      window.localStorage.setItem("kp-theme", next);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <ThemeContext.Provider value={{ theme: mounted ? theme : "midnight", setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
