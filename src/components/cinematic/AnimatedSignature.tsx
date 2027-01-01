"use client";

import { motion } from "framer-motion";

interface AnimatedSignatureProps {
  className?: string;
  strokeColor?: string;
  durationScale?: number;
}

/**
 * Reusable vector handwritten signature for "Kasi Prasath".
 * Uses progressive SVG stroke-dashoffset pen animation with subtle golden glow.
 */
export function AnimatedSignature({
  className = "w-full max-w-[440px]",
  strokeColor = "url(#kp-sig-grad)",
  durationScale = 1,
}: AnimatedSignatureProps) {
  const ease = [0.35, 0, 0.2, 1] as const;

  return (
    <svg
      viewBox="0 0 640 160"
      fill="none"
      role="img"
      aria-label="Kasi Prasath signature"
      className={className}
    >
      <defs>
        <linearGradient id="kp-sig-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#f59e0b" />
          <stop offset="45%" stopColor="#fde68a" />
          <stop offset="80%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#ea580c" />
        </linearGradient>
        <filter id="kp-sig-glow" x="-15%" y="-30%" width="130%" height="160%">
          <feGaussianBlur stdDeviation="2.4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* K */}
      <motion.path
        d="M42 112 C48 82 58 48 68 24 M108 32 C84 52 62 66 50 74 C68 82 88 98 106 112"
        stroke={strokeColor}
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#kp-sig-glow)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.42 * durationScale, delay: 0.08, ease }}
      />

      {/* asi */}
      <motion.path
        d="M116 96 C108 106 96 108 98 92 C100 76 118 70 124 84 C122 98 124 106 134 102 C146 96 154 78 164 78 C172 78 156 96 168 104 C178 108 188 94 192 84 C194 94 196 104 206 100"
        stroke={strokeColor}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#kp-sig-glow)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.52 * durationScale, delay: 0.36 * durationScale, ease }}
      />

      {/* i dot */}
      <motion.circle
        cx="196"
        cy="63"
        r="2.8"
        fill="#fde68a"
        filter="url(#kp-sig-glow)"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.18 * durationScale, delay: 0.8 * durationScale }}
      />

      {/* P */}
      <motion.path
        d="M250 118 C258 84 268 48 278 24 C296 16 322 22 320 44 C318 64 290 72 268 70"
        stroke={strokeColor}
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#kp-sig-glow)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.38 * durationScale, delay: 0.72 * durationScale, ease }}
      />

      {/* rasath */}
      <motion.path
        d="M312 104 C318 90 326 76 336 78 C340 80 338 96 348 102 C358 106 374 88 370 80 C364 74 348 90 356 102 C364 108 380 92 388 82 C398 74 412 80 400 98 C392 108 404 106 416 96 C428 84 442 74 438 94 C436 104 446 104 456 94 C468 76 478 46 488 26 C480 58 474 86 478 100 C482 108 494 98 506 82 C516 62 526 38 532 24 C522 58 514 88 518 100 C522 88 536 74 544 84 C548 92 544 104 556 100"
        stroke={strokeColor}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#kp-sig-glow)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.78 * durationScale, delay: 0.96 * durationScale, ease }}
      />

      {/* t crossbar */}
      <motion.path
        d="M466 56 C484 52 504 50 520 50"
        stroke={strokeColor}
        strokeWidth="2.8"
        strokeLinecap="round"
        filter="url(#kp-sig-glow)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.24 * durationScale, delay: 1.56 * durationScale, ease }}
      />

      {/* Signature underline flourish */}
      <motion.path
        d="M84 128 C210 116 390 112 580 120"
        stroke={strokeColor}
        strokeWidth="2.4"
        strokeLinecap="round"
        filter="url(#kp-sig-glow)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.9 }}
        transition={{ duration: 0.45 * durationScale, delay: 1.66 * durationScale, ease }}
      />
    </svg>
  );
}
