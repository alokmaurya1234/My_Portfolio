"use client";

import type { CSSProperties } from "react";
import type { SkillShelf } from "@/types/content";
import StatusMark from "./StatusMark";

interface BookshelfProps {
  organizer: SkillShelf;
  /** "01", shown on the shelf's label plate */
  number: string;
  openBook: string | null;
  onOpen: (skillName: string) => void;
}

/** Cover colours, in the order books stand on the shelf */
export const BOOK_COLORS = [
  "bg-folder-1",
  "bg-folder-2",
  "bg-folder-3",
  "bg-folder-4",
  "bg-folder-5",
  "bg-folder-6",
  "bg-folder-7",
  "bg-folder-8",
] as const;

export const bookColor = (index: number) => BOOK_COLORS[index % BOOK_COLORS.length] ?? BOOK_COLORS[0];

/** Each book's height (% of the shelf) and thickness (in --unit), so the row looks hand-placed */
const SHAPES = [
  { h: 86, w: 3.4 },
  { h: 72, w: 2.8 },
  { h: 96, w: 3.8 },
  { h: 78, w: 3 },
  { h: 100, w: 3.5 },
  { h: 70, w: 2.7 },
  { h: 90, w: 3.2 },
  { h: 82, w: 3.6 },
] as const;

/** How far the last book leans onto its neighbour (degrees) */
const LEAN_DEG = 14;
const LEAN_TAN = Math.tan((LEAN_DEG * Math.PI) / 180);

/**
 * Gap the leaning book needs at its foot so it rests exactly on its neighbour's top corner.
 * The book pivots on its bottom-left corner; its left side touches the neighbour at
 * contact height c, so the foot sits c * tan(angle) away. Heights are % of the shelf.
 */
function leanGap(ownHeight: number, neighbourHeight: number) {
  const contact = Math.min(neighbourHeight, ownHeight * Math.cos((LEAN_DEG * Math.PI) / 180));
  return `calc(var(--shelf-h) * ${((contact / 100) * LEAN_TAN).toFixed(4)})`;
}

/** Small decoration on each spine: bands near the top and bottom, or a label block */
const DECOR = ["bands", "block", "bands", "none", "block", "bands", "block", "none"] as const;

/**
 * A wooden bookshelf with one book per technology, its name written on the spine.
 * Hover or focus pulls a book up a little; clicking takes it out and opens the detail card.
 * The last book tips over and rests on its neighbour, pivoting on its bottom corner.
 */
export default function Bookshelf({ organizer, number, openBook, onOpen }: BookshelfProps) {
  const last = organizer.books.length - 1;

  return (
    <div className="[--shelf-h:17rem] [--unit:0.6rem] sm:[--unit:0.8rem] md:[--shelf-h:22rem] md:[--unit:1.05rem] xl:[--unit:1.3rem]">
      {/* the shelf box: dark back wall, books, wooden plank */}
      <div className="relative rounded-t-lg bg-wood-dark/80 px-3 pt-6 shadow-[inset_0_14px_30px_-10px_rgba(0,0,0,0.6)] md:px-6">
        <ul className="flex h-(--shelf-h) items-end justify-center gap-[0.2rem]" aria-label={`${organizer.name} books`}>
          {organizer.books.map((book, index) => {
            const shape = SHAPES[index % SHAPES.length] ?? SHAPES[0];
            const decor = DECOR[index % DECOR.length] ?? "none";
            const isOpen = openBook === book.name;
            const leans = index === last && last >= 4;
            const neighbour = SHAPES[(index - 1) % SHAPES.length] ?? SHAPES[0];
            const style: CSSProperties = {
              height: `${shape.h}%`,
              width: `calc(var(--unit) * ${shape.w})`,
              ...(leans && { marginLeft: leanGap(shape.h, neighbour.h), rotate: `-${LEAN_DEG}deg` }),
            };

            return (
              <li key={book.name} style={style} className={`relative shrink-0 ${leans ? "origin-bottom-left" : ""}`}>
                <button
                  type="button"
                  onClick={() => onOpen(book.name)}
                  aria-expanded={isOpen}
                  aria-controls="skill-book-detail"
                  data-book={book.name}
                  className={`group relative flex h-full w-full flex-col items-center justify-between overflow-hidden rounded-[3px] py-3 text-ink shadow-[inset_-5px_0_8px_-4px_rgba(0,0,0,0.25),inset_4px_0_6px_-4px_rgba(255,255,255,0.6),0_6px_10px_-6px_rgba(0,0,0,0.6)] transition-[translate] duration-500 ease-out-expo hover:-translate-y-4 focus-visible:-translate-y-4 ${bookColor(index)} ${
                    isOpen ? "-translate-y-7 ring-2 ring-paper ring-offset-2 ring-offset-wood-dark" : ""
                  }`}
                >
                  <SpineDecor kind={decor} position="top" />
                  <span className="label-mono whitespace-nowrap text-[0.7rem] font-semibold tracking-[0.14em] [writing-mode:vertical-rl] rotate-180 md:text-xs">
                    {book.name}
                  </span>
                  <span className="flex flex-col items-center gap-2">
                    <SpineDecor kind={decor} position="bottom" />
                    <StatusMark status={book.status} />
                  </span>
                  <span className="sr-only">, {book.status}. Open details</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* the plank, with a small label plate */}
      <div className="relative h-8 rounded-b-md bg-gradient-to-b from-wood-light to-wood shadow-[0_24px_40px_-18px_rgba(0,0,0,0.7)] md:h-10">
        <span className="absolute inset-x-0 top-0 h-px bg-paper/30" />
        <span className="label-mono absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-sm bg-paper/90 px-3 py-0.5 text-[0.65rem] text-ink/70">
          {number} — {organizer.name}
        </span>
      </div>
    </div>
  );
}

function SpineDecor({ kind, position }: { kind: (typeof DECOR)[number]; position: "top" | "bottom" }) {
  if (kind === "bands") {
    return (
      <span aria-hidden="true" className="flex w-full flex-col gap-1">
        <span className="h-1 w-full bg-ink/15" />
        <span className="h-1 w-full bg-ink/15" />
      </span>
    );
  }
  if (kind === "block" && position === "top") {
    return <span aria-hidden="true" className="h-5 w-1/2 rounded-[2px] bg-brand/25" />;
  }
  return <span aria-hidden="true" className="h-2" />;
}
