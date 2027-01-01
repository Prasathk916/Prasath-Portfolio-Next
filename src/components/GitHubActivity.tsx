"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, GitBranch, Github, Star } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface Repo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
}

const FALLBACK_REPOS: Repo[] = [
  {
    id: 1,
    name: "PARO",
    description: "Personal AI companion built with Node.js, persistent memory, Voice UI, NVIDIA API + Ollama fallback, and modular workflows.",
    html_url: PROFILE.links.paroRepo,
    language: "JavaScript",
    stargazers_count: -1,
    forks_count: -1,
    updated_at: "",
  },
  {
    id: 2,
    name: "polyglot-cortex-trainer",
    description: "AI-powered multilingual learning and mindmap-based exam preparation trainer.",
    html_url: PROFILE.links.polyglotRepo,
    language: "JavaScript",
    stargazers_count: -1,
    forks_count: -1,
    updated_at: "",
  },
];

export function GitHubActivity() {
  const [repos, setRepos] = useState<Repo[]>(FALLBACK_REPOS);
  const [liveLoaded, setLiveLoaded] = useState(false);

  useEffect(() => {
    const username = process.env.NEXT_PUBLIC_GITHUB_USERNAME || "Prasathk916";
    let cancelled = false;

    fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("GitHub API error"))))
      .then((data: Repo[]) => {
        if (!cancelled && Array.isArray(data) && data.length > 0) {
          setRepos(data);
          setLiveLoaded(true);
        }
      })
      .catch(() => {
        // Keep verified fallback repositories silently
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="rounded-3xl p-6 sm:p-8 glass-panel">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl accent-pill">
            <Github className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-semibold">Public GitHub Repositories</h3>
            <p className="text-xs font-mono-tech" style={{ color: "var(--text-subtle)" }}>
              {liveLoaded
                ? "Synced live from api.github.com/users/Prasathk916"
                : "Featured public repos • Live counts load when GitHub API is reachable"}
            </p>
          </div>
        </div>
        <a
          href={PROFILE.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium glass-panel hover:border-[var(--border-strong)] transition-colors"
        >
          View @Prasathk916
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {repos.map((repo) => (
          <a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-2xl border border-[var(--border)] p-4 transition-all hover:border-[var(--border-strong)]"
            style={{ background: "var(--bg-elevated)" }}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-mono-tech text-sm font-semibold truncate group-hover:text-[var(--accent)] transition-colors">
                  {repo.name}
                </h4>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-60 group-hover:opacity-100" />
              </div>
              <p className="mt-2 text-xs leading-relaxed line-clamp-3" style={{ color: "var(--text-muted)" }}>
                {repo.description || "Public repository by Kasi Prasath K."}
              </p>
            </div>
            <div className="mt-4 flex items-center gap-4 text-[11px] font-mono-tech" style={{ color: "var(--text-subtle)" }}>
              {repo.language && <span>{repo.language}</span>}
              {repo.stargazers_count >= 0 && (
                <span className="inline-flex items-center gap-1">
                  <Star className="h-3 w-3" /> {repo.stargazers_count}
                </span>
              )}
              {repo.forks_count >= 0 && (
                <span className="inline-flex items-center gap-1">
                  <GitBranch className="h-3 w-3" /> {repo.forks_count}
                </span>
              )}
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
