import type { ReactNode } from "react";
import Sticker from "@/components/mascot/Sticker";
import type { ChibiPose } from "@/types/content";
import Reveal from "./Reveal";

interface SectionHeadingProps {
  /** position of the section, shown as "01" */
  index: number;
  label: string;
  title: ReactNode;
  /** light text, for sections on a dark background */
  inverted?: boolean;
  /** optional mini-Alok sticker stuck next to the title */
  sticker?: ChibiPose;
  /** spacing below the heading */
  className?: string;
}

/**
 * The "slide header" every section starts with:
 * a thin rule, the section number + label, and a large title.
 */
export default function SectionHeading({
  index,
  label,
  title,
  inverted = false,
  sticker,
  className = "mb-14 md:mb-20",
}: SectionHeadingProps) {
  const number = String(index).padStart(2, "0");
  return (
    <header className={`relative ${className}`}>
      <div
        className={`flex items-center justify-between border-t pt-4 label-mono ${
          inverted ? "border-line-light text-paper/60" : "border-line text-ink/55"
        }`}
      >
        <span>
          <span className="text-brand">{number}</span> — {label}
        </span>
      </div>
      <Reveal variant="mask">
        <h2 className="mt-8 max-w-4xl text-h2 font-bold">{title}</h2>
      </Reveal>
      {sticker && <Sticker pose={sticker} rotate={8} className="absolute bottom-0 right-2 hidden w-24 md:block lg:right-10 lg:w-28" />}
    </header>
  );
}
