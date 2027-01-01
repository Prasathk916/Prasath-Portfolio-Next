"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={align === "center" ? "text-center max-w-2xl mx-auto mb-12 md:mb-16" : "max-w-2xl mb-12 md:mb-16"}
    >
      <div
        className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-mono-tech uppercase tracking-[0.16em] accent-pill mb-4 ${
          align === "center" ? "mx-auto" : ""
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--accent)" }} />
        {eyebrow}
      </div>
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.1]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-lg leading-relaxed" style={{ color: "var(--text-muted)" }}>
          {description}
        </p>
      )}
    </motion.div>
  );
}
