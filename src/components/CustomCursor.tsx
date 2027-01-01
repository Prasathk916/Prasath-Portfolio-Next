"use client";

import { useEffect, useState } from "react";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(target?.closest("a, button, input, textarea, [role='button']"));
      setExpanded(isInteractive);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[999] hidden md:block transition-[width,height,background-color,border-color,opacity] duration-200 ease-out"
      style={{
        transform: `translate(${pos.x}px, ${pos.y}px) translate(-50%, -50%)`,
        width: expanded ? 44 : 18,
        height: expanded ? 44 : 18,
        borderRadius: "9999px",
        border: expanded ? "1px solid var(--accent)" : "1.5px solid var(--border-strong)",
        backgroundColor: expanded ? "var(--accent-soft)" : "transparent",
        opacity: pos.x < 0 ? 0 : 0.9,
      }}
    />
  );
}
