import type { ReactNode } from "react";
import type { ChibiPose } from "@/types/content";

interface ChibiProps {
  pose?: ChibiPose;
  /** play the blink / wave animations */
  animated?: boolean;
  className?: string;
}

const OUTLINE = "#151515";

/**
 * "Mini Alok": a small cartoon version of the avatar (glasses, wavy hair, black overshirt,
 * white tee, headphones around the neck, backpack straps, cargo pants, white sneakers).
 * Drawn in SVG so it stays sharp at any size and needs no JavaScript.
 * Decorative: always hidden from screen readers.
 */
export default function Chibi({ pose = "wave", animated = true, className }: ChibiProps) {
  const blink = animated ? "animate-chibi-blink" : "";

  return (
    <svg viewBox="0 0 120 160" aria-hidden="true" focusable="false" className={className}>
      {/* ground shadow */}
      <ellipse cx="60" cy="154" rx="28" ry="3.5" className="fill-ink/12" />

      {/* legs + sneakers */}
      <rect x="47" y="116" width="11" height="31" rx="4" className="fill-pants" />
      <rect x="62" y="116" width="11" height="31" rx="4" className="fill-pants" />
      <rect x="47.5" y="127" width="5" height="7" rx="1" className="fill-ink/25" />
      <rect x="67.5" y="127" width="5" height="7" rx="1" className="fill-ink/25" />
      <ellipse cx="51" cy="148.5" rx="8.5" ry="4.5" fill="#fff" stroke="#c9c6c0" strokeWidth="1.2" />
      <ellipse cx="69" cy="148.5" rx="8.5" ry="4.5" fill="#fff" stroke="#c9c6c0" strokeWidth="1.2" />

      {/* body: black overshirt over a white tee, backpack straps */}
      <path d="M38 124 C36 104 42 94 52 92 L68 92 C78 94 84 104 82 124 Z" className="fill-shirt" />
      <path d="M53 92 L67 92 L64.5 124 L55.5 124 Z" className="fill-tee" />
      <path d="M45.5 94 L47.5 122 M74.5 94 L72.5 122" stroke="#5a4636" strokeWidth="2.6" strokeLinecap="round" />

      {/* neck */}
      <rect x="55" y="80" width="10" height="13" rx="3" className="fill-skin-shade" />

      {/* headphones resting around the neck */}
      <path d="M42 90 Q60 106 78 90" fill="none" stroke="#2a2a2e" strokeWidth="3.5" strokeLinecap="round" />
      <ellipse cx="42" cy="90" rx="5" ry="6" fill="#2a2a2e" />
      <ellipse cx="78" cy="90" rx="5" ry="6" fill="#2a2a2e" />
      <circle cx="42" cy="90" r="1.6" className="fill-brand" />
      <circle cx="78" cy="90" r="1.6" className="fill-brand" />

      <Arms pose={pose} animated={animated} />

      {/* hair volume behind the head, ears */}
      <path d="M30 64 C22 40 36 22 60 22 C84 22 98 40 90 64 Z" className="fill-hair" />
      <circle cx="30.5" cy="62" r="5" className="fill-skin-shade" />
      <circle cx="89.5" cy="62" r="5" className="fill-skin-shade" />

      {/* face */}
      <ellipse cx="60" cy="58" rx="29" ry="28" className="fill-skin" />
      <path d="M36 68 Q40 86 60 87 Q80 86 84 68 Q78 81 60 82 Q42 81 36 68 Z" className="fill-hair/15" />
      <ellipse cx="40" cy="71" rx="4" ry="2.2" fill="#e88d7f" opacity="0.45" />
      <ellipse cx="80" cy="71" rx="4" ry="2.2" fill="#e88d7f" opacity="0.45" />
      <path d="M60 64 Q61.6 67 59.4 68" fill="none" className="stroke-skin-shade" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M55 74 Q60 78.5 65 74" fill="none" stroke="#6b2a20" strokeWidth="2" strokeLinecap="round" />

      {/* eyes (blink) */}
      <g className={blink}>
        <ellipse cx="47" cy="60" rx="2.8" ry="3.6" fill="#1b1b1b" />
        <ellipse cx="73" cy="60" rx="2.8" ry="3.6" fill="#1b1b1b" />
      </g>
      <circle cx="48" cy="58.6" r="1" fill="#fff" />
      <circle cx="74" cy="58.6" r="1" fill="#fff" />

      {/* eyebrows */}
      <path d="M40 50.5 Q46.5 47.5 53 50.5 M67 50.5 Q73.5 47.5 80 50.5" fill="none" className="stroke-hair" strokeWidth="2.6" strokeLinecap="round" />

      {/* round glasses */}
      <g fill="#fff" fillOpacity="0.18" stroke={OUTLINE} strokeWidth="2.2">
        <circle cx="47" cy="60" r="8.5" />
        <circle cx="73" cy="60" r="8.5" />
      </g>
      <path d="M55.5 59 Q60 56.5 64.5 59 M38.5 58.5 L31.5 57 M81.5 58.5 L88.5 57" fill="none" stroke={OUTLINE} strokeWidth="2.2" strokeLinecap="round" />

      {/* wavy fringe + curls on top */}
      <g className="fill-hair">
        <path d="M31 56 C30 38 42 28 60 28 C78 28 90 38 89 56 C85 46 79 42 73 44 C70 50 62 50 58 44 C54 50 45 50 42 44 C38 46 34 50 31 56 Z" />
        <circle cx="40" cy="33" r="9" />
        <circle cx="52" cy="26" r="10" />
        <circle cx="66" cy="25" r="10" />
        <circle cx="79" cy="31" r="9" />
        <circle cx="86" cy="41" r="6.5" />
        <circle cx="34" cy="43" r="6.5" />
      </g>
      <path d="M50 24 Q56 20 62 22" fill="none" stroke="#fff" strokeOpacity="0.18" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** Sleeve from the shoulder + a round hand. */
function Arm({ d, hand, children }: { d: string; hand: [number, number]; children?: ReactNode }) {
  return (
    <>
      <path d={d} fill="none" className="stroke-shirt" strokeWidth="9" strokeLinecap="round" />
      {children}
      <circle cx={hand[0]} cy={hand[1]} r="4.6" className="fill-skin" />
    </>
  );
}

const LEFT_ARM_DOWN = <Arm d="M42 97 Q34 108 36 119" hand={[36, 122]} />;
const RIGHT_ARM_DOWN = <Arm d="M78 97 Q86 108 84 119" hand={[84, 122]} />;

function Arms({ pose, animated }: { pose: ChibiPose; animated: boolean }) {
  switch (pose) {
    case "wave":
      return (
        <>
          {LEFT_ARM_DOWN}
          <g className={animated ? "animate-chibi-wave" : ""}>
            <Arm d="M78 97 Q92 90 96 76" hand={[97, 71]} />
          </g>
        </>
      );
    case "point":
      return (
        <>
          {LEFT_ARM_DOWN}
          <Arm d="M78 98 Q92 101 103 97" hand={[106, 96]} />
          <path d="M109 95.5 L116 94" className="stroke-skin" strokeWidth="3" strokeLinecap="round" />
        </>
      );
    case "camera":
      return (
        <>
          <path d="M42 97 Q38 110 49 113 M78 97 Q82 110 71 113" fill="none" className="stroke-shirt" strokeWidth="9" strokeLinecap="round" />
          <rect x="45" y="103" width="30" height="18" rx="3.5" fill="#2a2a2e" />
          <rect x="49" y="100" width="8" height="4" rx="1" fill="#2a2a2e" />
          <circle cx="60" cy="112" r="6" fill="#55555c" stroke={OUTLINE} strokeWidth="1.5" />
          <circle cx="60" cy="112" r="2.6" className="fill-brand" />
          <circle cx="47" cy="113" r="4.6" className="fill-skin" />
          <circle cx="73" cy="113" r="4.6" className="fill-skin" />
        </>
      );
    case "laptop":
      return (
        <>
          <path d="M42 97 Q35 108 42 116 M78 97 Q85 108 78 116" fill="none" className="stroke-shirt" strokeWidth="9" strokeLinecap="round" />
          <rect x="38" y="104" width="44" height="27" rx="2.5" fill="#cfd0d6" stroke="#9fa0a8" strokeWidth="1.2" />
          <circle cx="60" cy="117.5" r="3" className="fill-brand" />
          <circle cx="40" cy="118" r="4.6" className="fill-skin" />
          <circle cx="80" cy="118" r="4.6" className="fill-skin" />
        </>
      );
    case "dumbbell":
      return (
        <>
          {LEFT_ARM_DOWN}
          <Arm d="M78 97 Q92 106 93 92" hand={[93, 88]}>
            <rect x="83" y="86.5" width="20" height="3" rx="1.5" fill="#44444a" />
            <rect x="80" y="81" width="5" height="14" rx="1.5" className="fill-brand" />
            <rect x="101" y="81" width="5" height="14" rx="1.5" className="fill-brand" />
          </Arm>
        </>
      );
    default:
      return (
        <>
          {LEFT_ARM_DOWN}
          {RIGHT_ARM_DOWN}
        </>
      );
  }
}
