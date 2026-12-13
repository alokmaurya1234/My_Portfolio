"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useRef, useState } from "react";
import { skillStatusLabels } from "@/content/skills";
import { DURATION, EASE_OUT_EXPO } from "@/lib/motion";
import type { SkillShelf, SkillStatus } from "@/types/content";
import BookDetail from "./BookDetail";
import Bookshelf, { bookColor } from "./Bookshelf";
import StatusMark from "./StatusMark";

interface SkillArchiveProps {
  organizers: SkillShelf[];
}

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * The interactive part of the Skills section: pick an organizer (category) from the index,
 * then take a book (technology) off the shelf to read about it.
 */
export default function SkillArchive({ organizers }: SkillArchiveProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [openFolder, setOpenFolder] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // put the book back and return keyboard focus to it
  const closeFolder = useCallback(() => {
    const name = openFolder;
    setOpenFolder(null);
    if (!name) return;
    requestAnimationFrame(() =>
      panelRef.current?.querySelector<HTMLButtonElement>(`[data-book="${CSS.escape(name)}"]`)?.focus(),
    );
  }, [openFolder]);

  const organizer = organizers[activeIndex];
  if (!organizer) return null;
  const openIndex = organizer.books.findIndex((folder) => folder.name === openFolder);
  const folder = organizer.books[openIndex];

  const selectOrganizer = (index: number) => {
    setActiveIndex(index);
    setOpenFolder(null);
  };

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
      {/* Index of organizers */}
      <div className="min-w-0 lg:col-span-4">
        <div
          role="tablist"
          aria-label="Skill categories"
          className="-mx-(--page-pad) flex gap-2 overflow-x-auto px-(--page-pad) pb-2 [scrollbar-width:none] lg:mx-0 lg:block lg:space-y-1 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {organizers.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`organizer-tab-${item.id}`}
                aria-selected={isActive}
                aria-controls="organizer-panel"
                onClick={() => selectOrganizer(index)}
                className={`group flex shrink-0 items-baseline gap-3 rounded-full border px-4 py-2 text-left transition-colors duration-300 lg:w-full lg:rounded-none lg:border-0 lg:border-t lg:px-0 lg:py-4 ${
                  isActive ? "border-paper bg-paper text-ink lg:bg-transparent lg:text-paper" : "border-line-light text-paper/60 hover:text-paper"
                } lg:border-line-light`}
              >
                <span className={`label-mono ${isActive ? "text-brand lg:text-brand-soft" : ""}`}>{pad(index + 1)}</span>
                <span className="whitespace-nowrap text-nav font-semibold lg:text-2xl lg:tracking-tight">{item.name}</span>
                <span className="label-mono ml-auto hidden text-paper/45 lg:inline">{pad(item.books.length)}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.p
            key={organizer.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: DURATION.fast, ease: EASE_OUT_EXPO }}
            className="mt-6 hidden text-paper/70 lg:block"
          >
            {organizer.focus}: {organizer.books.length} books. Pick one off the shelf.
          </motion.p>
        </AnimatePresence>

        {/* legend: shape + word, never colour alone */}
        <ul className="label-mono mt-8 hidden space-y-2 text-paper/65 lg:block">
          {(Object.keys(skillStatusLabels) as SkillStatus[]).map((status) => (
            <li key={status} className="flex items-center gap-3">
              <StatusMark status={status} className="text-paper" />
              <span className="text-paper">{skillStatusLabels[status].label}</span>
              <span>— {skillStatusLabels[status].description}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* The organizer box */}
      <div ref={panelRef} id="organizer-panel" role="tabpanel" aria-labelledby={`organizer-tab-${organizer.id}`} className="relative min-w-0 lg:col-span-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={organizer.id}
            initial={{ opacity: 0, x: 60, rotate: 1.5 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            exit={{ opacity: 0, x: -60, rotate: -1.5 }}
            transition={{ duration: DURATION.base, ease: EASE_OUT_EXPO }}
          >
            <Bookshelf organizer={organizer} number={pad(activeIndex + 1)} openBook={openFolder} onOpen={setOpenFolder} />
          </motion.div>
        </AnimatePresence>

        <AnimatePresence>
          {folder && (
            <BookDetail
              key={folder.name}
              book={folder}
              color={bookColor(openIndex)}
              categoryLabel={`${pad(activeIndex + 1)} — ${organizer.name}`}
              onClose={closeFolder}
            />
          )}
        </AnimatePresence>

        <p className="label-mono mt-6 text-center text-paper/55 lg:hidden">Tap a book to open it</p>
      </div>
    </div>
  );
}
