"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { FiX } from "react-icons/fi";
import { guideSteps } from "@/content/guide";
import useActiveSection from "@/hooks/useActiveSection";
import { DURATION, EASE_OUT_EXPO } from "@/lib/motion";
import Chibi from "./Chibi";

/** How long a tip stays open before it tucks itself away (ms) */
const TIP_VISIBLE_MS = 7000;
const SECTION_IDS = guideSteps.map((step) => step.sectionId);

/**
 * Mini Alok in the bottom-right corner. He tells visitors how to move through the site:
 * a new tip pops up for each section, then tucks away. Click him to see the tip again,
 * or close him with the × button.
 */
export default function ScrollGuide() {
  const activeId = useActiveSection(SECTION_IDS);
  const step = guideSteps.find((s) => s.sectionId === activeId) ?? guideSteps[0];
  const [hiddenFor, setHiddenFor] = useState<string | null>(null);
  const [isDismissed, setIsDismissed] = useState(false);

  const sectionId = step?.sectionId ?? null;
  const isTipOpen = sectionId !== null && hiddenFor !== sectionId;

  // tuck the tip away after a few seconds
  useEffect(() => {
    if (!isTipOpen) return;
    const timer = window.setTimeout(() => setHiddenFor(sectionId), TIP_VISIBLE_MS);
    return () => window.clearTimeout(timer);
  }, [isTipOpen, sectionId]);

  if (isDismissed || !step) return null;

  return (
    <div className="pointer-events-none fixed bottom-3 right-3 z-30 flex items-end gap-1 md:bottom-5 md:right-5">
      <AnimatePresence mode="wait">
        {isTipOpen && (
          <motion.div
            key={step.sectionId}
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.95 }}
            transition={{ duration: DURATION.fast, ease: EASE_OUT_EXPO }}
            className="pointer-events-auto relative mb-14 max-w-[13.5rem] origin-bottom-right rounded-2xl rounded-br-sm border border-line bg-paper px-4 py-3 text-sm leading-snug text-ink shadow-[0_12px_30px_-10px_rgba(17,17,17,0.3)] md:max-w-[16rem]"
          >
            {step.message}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="pointer-events-auto group relative">
        <button
          type="button"
          onClick={() => setHiddenFor(isTipOpen ? step.sectionId : null)}
          aria-label={isTipOpen ? "Hide the tip from mini Alok" : "Show a tip from mini Alok"}
          className="block w-16 transition-transform duration-300 ease-out-expo hover:-translate-y-1 md:w-20"
        >
          <motion.span
            key={step.pose}
            className="block"
            initial={{ y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: DURATION.fast, ease: EASE_OUT_EXPO }}
          >
            <Chibi pose={step.pose} className="sticker-outline h-auto w-full" />
          </motion.span>
        </button>
        <button
          type="button"
          onClick={() => setIsDismissed(true)}
          aria-label="Close the scroll guide"
          className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-ink text-paper opacity-80 transition-opacity hover:opacity-100 md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"
        >
          <FiX size={12} />
        </button>
      </div>
    </div>
  );
}
