import type { ChibiPose } from "@/types/content";
import Chibi from "./Chibi";

interface StickerProps {
  pose: ChibiPose;
  /** tilt in degrees, so stickers look casually placed */
  rotate?: number;
  className?: string;
}

/**
 * Mini Alok as a die-cut sticker (white outline + shadow). Purely decorative.
 * It wiggles on hover; position it with className (e.g. "absolute -top-6 right-0 w-24").
 */
export default function Sticker({ pose, rotate = -6, className = "" }: StickerProps) {
  return (
    <span
      aria-hidden="true"
      style={{ rotate: `${rotate}deg` }}
      className={`pointer-events-auto block transition-transform duration-500 ease-out-expo hover:scale-110 hover:-rotate-3 ${className}`}
    >
      <Chibi pose={pose} animated={false} className="sticker-outline h-auto w-full" />
    </span>
  );
}
