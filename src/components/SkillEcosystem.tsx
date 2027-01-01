"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SKILL_GROUPS } from "@/data/portfolio";

export function SkillEcosystem() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const categories = ["All", ...SKILL_GROUPS.map((g) => g.category)];

  const visibleGroups =
    activeCategory === "All"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.category === activeCategory);

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className="rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer"
              style={{
                background: active ? "var(--accent)" : "var(--surface)",
                color: active ? "var(--accent-contrast)" : "var(--text-muted)",
                border: `1px solid ${active ? "var(--accent)" : "var(--border)"}`,
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visibleGroups.map((group) => (
          <motion.div
            layout
            key={group.category}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="rounded-2xl p-6 glass-panel transition-colors hover:border-[var(--border-strong)]"
          >
            <h3 className="text-lg font-semibold">{group.category}</h3>
            <p className="mt-1.5 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              {group.description}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full px-3 py-1 text-xs font-mono-tech transition-colors"
                  style={{
                    background: "var(--bg-elevated)",
                    border: "1px solid var(--border)",
                    color: "var(--text)",
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
