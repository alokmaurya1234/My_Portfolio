"use client";

import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";
import { Children, useRef, useState } from "react";
import type { ReactNode } from "react";
import useMediaQuery from "@/hooks/useMediaQuery";

interface ProjectBookProps {
  /** section heading, shown above the book */
  header: ReactNode;
  /** number of projects (for the "01 / 03" counter); extra pages after them are not counted */
  count: number;
  /** the pages (rendered on the server) */
  children: ReactNode;
}

/** How a page moves while it is turned */
const BOOK = {
  /** how far each stacked page peeks out from behind the open one (px) */
  spread: 34,
  /** angle of a page lying in a side stack (degrees) */
  flip: 72,
  /** pages further than this from the open one are hidden */
  maxStack: 5,
  /** scroll needed per page turn, in % of the screen height */
  scrollPerPage: 80,
} as const;

/** Width of a page: shared by the book and the phone swipe row */
const PAGE_WIDTH = "w-[86vw] sm:w-[72vw] lg:w-[min(62vw,60rem)]";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * The projects as a book.
 * - Desktop: the section pins to the screen. Scrolling turns the open page over to the left,
 *   like a book, and opens the next project in the middle. Turned pages stack on the left,
 *   upcoming ones wait on the right.
 * - Phones, tablets and reduced motion: a normal row you swipe, snapping to each page.
 */
export default function ProjectBook(props: ProjectBookProps) {
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const reduceMotion = useReducedMotion();
  return isDesktop && !reduceMotion ? <BookView {...props} /> : <SwipeRow {...props} />;
}

function BookView({ header, count, children }: ProjectBookProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const pages = Children.toArray(children);
  const lastPage = Math.max(0, pages.length - 1);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  // which page is open, as a decimal: 1.5 = halfway through turning from page 2 to page 3
  const position = useTransform(scrollYProgress, [0, 1], [0, lastPage]);

  return (
    <div ref={sectionRef} className="relative" style={{ height: `calc(100svh + ${lastPage * BOOK.scrollPerPage}svh)` }}>
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden pb-8 pt-24 short:pb-5 short:pt-20">
        <div className="container-page">{header}</div>
        <div className="relative min-h-0 flex-1 [perspective:2200px]">
          {pages.map((page, index) => (
            <BookPage key={index} index={index} position={position}>
              {page}
            </BookPage>
          ))}
        </div>
        <DeckCounter progress={scrollYProgress} count={count} lastPage={lastPage} hint="Scroll to turn the page →" />
      </div>
    </div>
  );
}

function SwipeRow({ header, count, children }: ProjectBookProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const pages = Children.toArray(children);
  const { scrollXProgress } = useScroll({ container: rowRef });

  return (
    <div>
      <div className="container-page">{header}</div>
      <div
        ref={rowRef}
        className="flex snap-x snap-mandatory scroll-px-(--page-pad) gap-4 overflow-x-auto px-(--page-pad) pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {pages.map((page, index) => (
          <div key={index} className={`flex shrink-0 snap-start ${PAGE_WIDTH}`}>
            {page}
          </div>
        ))}
      </div>
      <DeckCounter progress={scrollXProgress} count={count} lastPage={Math.max(0, pages.length - 1)} hint="Swipe →" />
    </div>
  );
}

/** "01 / 03" counter with a progress line. */
function DeckCounter({ progress, count, lastPage, hint }: { progress: MotionValue<number>; count: number; lastPage: number; hint: string }) {
  const [active, setActive] = useState(0);
  useMotionValueEvent(progress, "change", (value) => setActive(Math.min(count - 1, Math.round(value * lastPage))));

  return (
    <div className="container-page mt-6 flex items-center gap-5 label-mono text-ink/55 short:mt-4" aria-hidden="true">
      <span className="tabular-nums text-ink">
        {pad(active + 1)} <span className="text-ink/40">/ {pad(count)}</span>
      </span>
      <span className="relative h-px flex-1 bg-line">
        <motion.span style={{ scaleX: progress }} className="absolute inset-0 origin-left bg-brand" />
      </span>
      <span>{hint}</span>
    </div>
  );
}

interface BookPageProps {
  index: number;
  position: MotionValue<number>;
  children: ReactNode;
}

/** One page of the book, placed and turned according to how far the reader has scrolled. */
function BookPage({ index, position, children }: BookPageProps) {
  // distance from the open page: negative = already turned (left), positive = still to come (right)
  const offset = useTransform(() => index - position.get());

  const x = useTransform(offset, (d) => Math.max(-BOOK.maxStack, Math.min(BOOK.maxStack, d)) * BOOK.spread);
  // turned pages hinge on their left edge, upcoming pages on their right edge, like a book's spine
  const originX = useTransform(offset, (d) => (d < 0 ? 0 : 1));
  // 0° when open; turning to the left stack swings the page's right side away (and the reverse on the right)
  const rotateY = useTransform(offset, (d) => -Math.max(-1, Math.min(1, d)) * BOOK.flip);
  const scale = useTransform(offset, (d) => 1 - Math.min(Math.abs(d), BOOK.maxStack) * 0.035);
  const zIndex = useTransform(offset, (d) => 100 - Math.round(Math.abs(d) * 10));
  const opacity = useTransform(offset, (d) => (Math.abs(d) > BOOK.maxStack + 0.5 ? 0 : 1));
  // pages get darker as they turn away, like light falling across paper
  const shade = useTransform(offset, (d) => Math.min(Math.abs(d), 1) * 0.35);
  const isOpen = useTransform(offset, (d) => (Math.abs(d) < 0.5 ? "auto" : "none"));

  return (
    <motion.div
      style={{ x, originX, rotateY, scale, zIndex, opacity, pointerEvents: isOpen }}
      className={`absolute inset-y-0 left-1/2 -translate-x-1/2 ${PAGE_WIDTH} flex`}
    >
      {children}
      <motion.div
        aria-hidden="true"
        style={{ opacity: shade }}
        className="pointer-events-none absolute inset-0 rounded-[1.75rem] bg-ink"
      />
    </motion.div>
  );
}
