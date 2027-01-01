"use client";

import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "./ThemeProvider";
import { CinematicNav } from "./cinematic/CinematicNav";
import { CommandPalette } from "./CommandPalette";
import { CustomCursor } from "./CustomCursor";
import { Footer } from "./Footer";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      } else if (e.key === "Escape") {
        setPaletteOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <CustomCursor />
        <CinematicNav onOpenPalette={() => setPaletteOpen(true)} />
        <main className="relative z-10 min-h-screen">{children}</main>
        <div className="relative z-10">
          <Footer />
        </div>
        <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      </ThemeProvider>
    </MotionConfig>
  );
}
