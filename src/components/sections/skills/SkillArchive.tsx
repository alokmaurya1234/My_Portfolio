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
  shelves: SkillShelf[];
}

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * The interactive part of the Skills section: pick a shelf (category) from the index,
 * then take a book (technology) off the shelf to read about it.
 */
export default function SkillArchive({ shelves }: SkillArchiveProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [openBook, setOpenBook] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // put the book back and return keyboard focus to it
  const closeBook = useCallback(() => {
    const name = openBook;
    setOpenBook(null);
    if (!name) return;
    requestAnimationFrame(() =>
      panelRef.current?.querySelector<HTMLButtonElement>(`[data-book="${CSS.escape(name)}"]`)?.focus(),
    );
  }, [openBook]);

  const shelf = shelves[activeIndex];
  if (!shelf) return null;
  const openIndex = shelf.books.findIndex((book) => book.name === openBook);
  const book = shelf.books[openIndex];

  const selectShelf = (index: number) => {
    setActiveIndex(index);
    setOpenBook(null);
  };

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
      {/* Index of shelves */}
      <div className="min-w-0 lg:col-span-4">
        <div
          role="tablist"
          aria-label="Skill categories"
          className="-mx-(--page-pad) flex gap-2 overflow-x-auto px-(--page-pad) pb-2 [scrollbar-width:none] lg:mx-0 lg:block lg:space-y-1 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {shelves.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`shelf-tab-${item.id}`}
                aria-selected={isActive}
                aria-controls="shelf-panel"
                onClick={() => selectShelf(index)}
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
            key={shelf.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: DURATION.fast, ease: EASE_OUT_EXPO }}
            className="mt-6 hidden text-paper/70 lg:block"
          >
            {shelf.focus}: {shelf.books.length} books. Pick one off the shelf.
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

      {/* The bookshelf */}
      <div ref={panelRef} id="shelf-panel" role="tabpanel" aria-labelledby={`shelf-tab-${shelf.id}`} className="relative min-w-0 lg:col-span-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={shelf.id}
            initial={{ opacity: 0, x: 60, rotate: 1.5 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            exit={{ opacity: 0, x: -60, rotate: -1.5 }}
            transition={{ duration: DURATION.base, ease: EASE_OUT_EXPO }}
          >
            <Bookshelf shelf={shelf} number={pad(activeIndex + 1)} openBook={openBook} onOpen={setOpenBook} />
          </motion.div>
        </AnimatePresence>

        <AnimatePresence>
          {book && (
            <BookDetail
              key={book.name}
              book={book}
              color={bookColor(openIndex)}
              categoryLabel={`${pad(activeIndex + 1)} — ${shelf.name}`}
              onClose={closeBook}
            />
          )}
        </AnimatePresence>

        <p className="label-mono mt-6 text-center text-paper/55 lg:hidden">Tap a book to open it</p>
      </div>
    </div>
  );
}
