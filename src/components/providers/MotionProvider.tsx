"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/**
 * Applies global animation settings.
 * reducedMotion="user": if the visitor turned on "reduce motion" in their system,
 * Motion skips movement (opacity changes still happen).
 */
export default function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
