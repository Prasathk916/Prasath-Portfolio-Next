"use client";

import { useState } from "react";
import { CheckCircle2, Mail, MapPin, MessageSquare, Send } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

    if (endpoint) {
      try {
        await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, message }),
        });
        setSubmitted(true);
        return;
      } catch {
        // Fallback to mailto draft
      }
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello Kasi Prasath! I'm ${name || "reaching out from your portfolio"}.\n${message || "I would love to connect regarding a project or opportunity."}`
    );
    window.open(`https://wa.me/${PROFILE.whatsappNumber}?text=${text}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="lg:col-span-5 flex flex-col justify-between gap-6 rounded-3xl p-6 sm:p-8 glass-panel">
        <div>
          <h3 className="text-2xl font-bold tracking-tight">Let&apos;s build something meaningful.</h3>
          <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
            Open to software engineering internships, collaborative AI projects, student communities, and client engagements through Zyphora Creations.
          </p>

          <div className="mt-6 space-y-4 text-sm">
            <a href={`mailto:${PROFILE.email}`} className="flex items-center gap-3 hover:text-[var(--accent)] transition-colors">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl accent-pill shrink-0">
                <Mail className="h-4 w-4" />
              </span>
              <span className="break-all">{PROFILE.email}</span>
            </a>

            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl accent-pill shrink-0">
                <MapPin className="h-4 w-4" />
              </span>
              <span>{PROFILE.location}</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleWhatsApp}
          className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold glass-panel hover:border-[var(--border-strong)] transition-colors cursor-pointer"
        >
          <MessageSquare className="h-4 w-4" style={{ color: "var(--accent)" }} />
          Chat on WhatsApp
        </button>
      </div>

      <form onSubmit={handleSubmit} className="lg:col-span-7 rounded-3xl p-6 sm:p-8 glass-panel space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="block text-xs font-mono-tech uppercase tracking-wider mb-1.5" style={{ color: "var(--text-subtle)" }}>
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full rounded-xl border border-[var(--border)] px-4 py-3 text-sm outline-none focus:border-[var(--accent)] transition-colors"
              style={{ background: "var(--bg-elevated)" }}
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="block text-xs font-mono-tech uppercase tracking-wider mb-1.5" style={{ color: "var(--text-subtle)" }}>
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-[var(--border)] px-4 py-3 text-sm outline-none focus:border-[var(--accent)] transition-colors"
              style={{ background: "var(--bg-elevated)" }}
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-message" className="block text-xs font-mono-tech uppercase tracking-wider mb-1.5" style={{ color: "var(--text-subtle)" }}>
            Message
          </label>
          <textarea
            id="contact-message"
            required
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell me about your idea, role, or collaboration..."
            className="w-full rounded-xl border border-[var(--border)] px-4 py-3 text-sm outline-none focus:border-[var(--accent)] transition-colors resize-none"
            style={{ background: "var(--bg-elevated)" }}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-transform hover:scale-[1.02] cursor-pointer"
            style={{ background: "var(--accent)", color: "var(--accent-contrast)" }}
          >
            <Send className="h-4 w-4" />
            Send Message
          </button>

          {submitted && (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
              <CheckCircle2 className="h-4 w-4" />
              Ready! Your email draft has been opened.
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
