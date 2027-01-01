"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { AnimatedSignature } from "./AnimatedSignature";

/**
 * In-memory flag:
 * - Resets on fresh page load or browser refresh -> intro plays automatically every entry/refresh
 * - Persists across Next.js client-side route transitions -> never replays on internal navigation
 */
let hasAutoPlayedThisLoad = false;

export function CinematicIntro({
  active,
  introProgressRef,
  onStart,
  onComplete,
}: {
  active: boolean;
  introProgressRef?: React.MutableRefObject<number>;
  onStart?: () => void;
  onComplete: () => void;
}) {
  const [mounted, setMounted] = useState(false);
  const runningRef = useRef(false);

  // Trigger automatic playback once on initial document load (never on internal navigation)
  useEffect(() => {
    setMounted(true);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!hasAutoPlayedThisLoad && !reduced) {
      hasAutoPlayedThisLoad = true;
      onStart?.();
    } else if (!hasAutoPlayedThisLoad && reduced) {
      hasAutoPlayedThisLoad = true;
      if (introProgressRef) introProgressRef.current = 1;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Lock body scroll & drive the live 3D Sun ignition timeline while active
  useEffect(() => {
    if (!mounted || !active) {
      runningRef.current = false;
      return;
    }

    if (runningRef.current) return;
    runningRef.current = true;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (introProgressRef) introProgressRef.current = 0;

    const start = performance.now();
    const totalMs = 6200;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const sunPhase = Math.max(0, Math.min((elapsed - 1400) / 3000, 1));
      if (introProgressRef) {
        introProgressRef.current = sunPhase;
      }
      if (elapsed < totalMs) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);

    const endTimer = setTimeout(() => {
      finish();
    }, totalMs);

    return () => {
      runningRef.current = false;
      cancelAnimationFrame(rafId);
      clearTimeout(endTimer);
      document.body.style.overflow = prevOverflow;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mounted, active]);

  const finish = () => {
    if (introProgressRef) introProgressRef.current = 1;
    document.body.style.overflow = "";
    onComplete();
  };

  return (
    <AnimatePresence>
      {mounted && active && (
        <motion.div
          key="signature-solar-intro"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04, filter: "blur(10px)" }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center px-6 text-white overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Signature and solar cinematic introduction"
        >
          {/* Darkness veil lifting so ONLY the real 3D Sun ignites behind (homepage is hidden) */}
          <motion.div
            initial={{ opacity: 0.99 }}
            animate={{ opacity: [0.99, 0.96, 0.42, 0.18, 0.28] }}
            transition={{ duration: 4.8, times: [0, 0.32, 0.62, 0.85, 1], ease: "easeInOut" }}
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 50%, rgba(4,6,12,0.12) 0%, rgba(3,5,10,0.92) 66%, rgba(2,3,8,0.99) 100%)",
            }}
          />

          {/* Subtle film grain */}
          <div className="film-grain pointer-events-none absolute inset-0 opacity-[0.04]" />

          {/* BEAT 1: Signature Photo + Handwritten SVG Signature ("Kasi Prasath") */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{
              opacity: [0, 1, 1, 0],
              scale: [0.97, 1, 1.02, 1.05],
              filter: ["blur(4px)", "blur(0px)", "blur(0px)", "blur(8px)"],
            }}
            transition={{ duration: 2.85, times: [0, 0.14, 0.78, 1], ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none relative z-10 flex flex-col items-center"
          >
            <div className="relative h-40 w-40 sm:h-48 sm:w-48 overflow-hidden rounded-full border border-amber-300/35 shadow-[0_24px_80px_rgba(245,158,11,0.22)] mb-4">
              <img
                src="/images/kasi-signature-photo.jpg"
                alt="Kasi Prasath"
                className="h-full w-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background: "radial-gradient(circle, transparent 48%, rgba(3,5,10,0.55) 100%)",
                }}
              />
            </div>

            <AnimatedSignature className="w-[290px] sm:w-[440px] md:w-[500px] h-auto" durationScale={0.95} />
          </motion.div>

          {/* BEAT 2: Solar ignition spark & eruption burst */}
          <motion.div
            initial={{ scale: 0.15, opacity: 0 }}
            animate={{ scale: [0.15, 1.2, 2.3], opacity: [0, 0.85, 0] }}
            transition={{ duration: 2.2, delay: 2.2, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute h-72 w-72 rounded-full blur-[90px]"
            style={{
              background:
                "radial-gradient(circle, rgba(255,244,200,0.85) 0%, rgba(255,148,40,0.5) 42%, transparent 72%)",
            }}
          />

          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: [0, 1.15, 0.85], opacity: [0, 0.72, 0] }}
            transition={{ duration: 1.8, delay: 2.9, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-gradient-to-r from-transparent via-amber-200/90 to-transparent"
          />

          {/* BEAT 3: Kinetic Identity Reveal */}
          <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-6">
            <motion.p
              initial={{ opacity: 0, letterSpacing: "0.5em" }}
              animate={{ opacity: [0, 0.85], letterSpacing: "0.34em" }}
              transition={{ duration: 0.8, delay: 3.4, ease: [0.22, 1, 0.36, 1] }}
              className="text-[11px] font-mono-tech uppercase text-amber-200/90 mb-5 drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]"
            >
              A Digital World By
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20, letterSpacing: "0.28em", filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, letterSpacing: "0.14em", filter: "blur(0px)" }}
              transition={{ duration: 1.0, delay: 3.7, ease: [0.22, 1, 0.36, 1] }}
              className="text-3xl sm:text-5xl md:text-7xl font-bold tracking-[0.14em] text-white drop-shadow-[0_8px_36px_rgba(0,0,0,0.9)]"
            >
              KASI PRASATH K
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 0.92, y: 0 }}
              transition={{ duration: 0.75, delay: 4.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 text-xs sm:text-sm font-mono-tech uppercase tracking-[0.24em] text-cyan-200 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]"
            >
              Software Engineer in the Making
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 0.78, y: 0 }}
              transition={{ duration: 0.75, delay: 4.65, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 text-[11px] sm:text-xs font-mono-tech tracking-[0.16em] text-white/80 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]"
            >
              Full-Stack Developer &nbsp;|&nbsp; AI Builder &nbsp;|&nbsp; Founder
            </motion.p>
          </div>

          {/* Skip Intro */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.9 }}
            whileHover={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            type="button"
            onClick={finish}
            className="absolute bottom-7 right-6 sm:bottom-8 sm:right-10 inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/40 px-4 py-2 text-[11px] font-mono-tech uppercase tracking-[0.2em] backdrop-blur-md transition-colors hover:bg-white hover:text-black cursor-pointer"
          >
            Skip Intro
            <ArrowRight className="h-3.5 w-3.5" />
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
