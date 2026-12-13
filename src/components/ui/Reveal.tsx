"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { DURATION, EASE_OUT_EXPO, REVEAL_DISTANCE } from "@/lib/motion";

interface RevealProps {
  children: ReactNode;
  /** seconds to wait after the element scrolls into view */
  delay?: number;
  className?: string;
  /** fade: fade and lift. mask: wipe in from the bottom, for big headings */
  variant?: "fade" | "mask";
}

const VARIANTS = {
  fade: { hidden: { opacity: 0, y: REVEAL_DISTANCE }, shown: { opacity: 1, y: 0 } },
  // negative insets at the end keep italic overhangs and descenders visible
  mask: {
    hidden: { clipPath: "inset(0% -5% 100% -5%)", y: REVEAL_DISTANCE * 1.5 },
    shown: { clipPath: "inset(-20% -5% -25% -5%)", y: 0 },
  },
} as const;

/** Reveals its content once, when it scrolls into view. */
export default function Reveal({ children, delay = 0, className, variant = "fade" }: RevealProps) {
  const states = VARIANTS[variant];
  return (
    <motion.div
      className={className}
      initial={states.hidden}
      whileInView={states.shown}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: variant === "mask" ? DURATION.slow : DURATION.base, ease: EASE_OUT_EXPO, delay }}
    >
      {children}
    </motion.div>
  );
}
