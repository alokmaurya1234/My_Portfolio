export type DoodleVariant = "sparkle" | "loop-arrow";

interface DoodleProps {
  variant: DoodleVariant;
  className?: string;
}

/** Hand-drawn marks (sparkle, dashed loop arrow) in the current text colour. Decorative only. */
export default function Doodle({ variant, className }: DoodleProps) {
  if (variant === "sparkle") {
    return (
      <svg viewBox="0 0 40 40" aria-hidden="true" focusable="false" className={className}>
        <path
          d="M20 3 C21 14 24 18 37 20 C24 22 21 26 20 37 C19 26 16 22 3 20 C16 18 19 14 20 3 Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 160 60" aria-hidden="true" focusable="false" className={className} fill="none">
      <path
        d="M4 42 C30 54 52 48 60 32 C66 18 50 9 44 21 C38 35 62 45 90 39 C112 34 132 25 150 14"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="5 7"
      />
      <path d="M139 9 L152 13 L146 25" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
