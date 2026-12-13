"use client";

import { motion } from "motion/react";
import { useEffect, useRef } from "react";
import { FiArrowUpRight, FiX } from "react-icons/fi";
import { skillStatusLabels } from "@/content/skills";
import { DURATION, EASE_OUT_EXPO } from "@/lib/motion";
import type { SkillBook } from "@/types/content";
import StatusMark from "./StatusMark";

interface BookDetailProps {
  book: SkillBook;
  /** tailwind bg-* class of the book */
  color: string;
  categoryLabel: string;
  onClose: () => void;
}

/** A book taken off the shelf and opened: what the technology is and where I used it. */
export default function BookDetail({ book: folder, color, categoryLabel, onClose }: BookDetailProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const status = skillStatusLabels[folder.status];

  // move focus into the open book, and let Escape close it
  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div
      id="skill-book-detail"
      role="region"
      aria-label={`${folder.name} details`}
      initial={{ opacity: 0, y: 90, rotate: -2 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      exit={{ opacity: 0, y: 60, rotate: 1 }}
      transition={{ duration: DURATION.base, ease: EASE_OUT_EXPO }}
      className={`absolute inset-x-2 top-0 z-[70] rounded-lg rounded-tl-sm p-6 text-ink shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] md:inset-x-6 md:p-8 ${color}`}
    >
      <span aria-hidden="true" className={`absolute -top-4 left-8 h-5 w-28 rounded-t-lg ${color}`} />

      <div className="flex items-start justify-between gap-4 border-b border-ink/15 pb-4">
        <div>
          <p className="label-mono text-ink/55">{categoryLabel}</p>
          <h3 className="mt-2 text-h3 font-semibold">{folder.name}</h3>
        </div>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={`Close ${folder.name} and put it back`}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink/25 transition-colors hover:bg-ink hover:text-paper"
        >
          <FiX />
        </button>
      </div>

      <p className="label-mono mt-4 flex items-center gap-2 text-ink/75">
        <StatusMark status={folder.status} />
        {status.label} — {status.description}
      </p>
      <p className="mt-4 max-w-lg text-lead text-ink/80">{folder.note}</p>

      <div className="mt-6">
        <p className="label-mono text-ink/55">Used in</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {folder.usedIn.map((usage) => {
            const isExternal = usage.href.startsWith("http");
            return (
              <li key={usage.label}>
                <a
                  href={usage.href}
                  {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="inline-flex items-center gap-1 rounded-full border border-ink/25 px-3 py-1.5 text-sm font-medium transition-colors hover:bg-ink hover:text-paper"
                >
                  {usage.label}
                  {isExternal && (
                    <>
                      <FiArrowUpRight aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </>
                  )}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </motion.div>
  );
}
