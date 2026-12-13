// Shared animation settings, so every section moves with the same rhythm.

/** Smooth "expo out" curve: fast start, soft landing. Same curve as --ease-out-expo in globals.css. */
export const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

export const DURATION = {
  fast: 0.35,
  base: 0.7,
  slow: 1,
} as const;

/** Delay between items that reveal one after another */
export const STAGGER = 0.08;

/** How far (px) content travels while fading in */
export const REVEAL_DISTANCE = 28;
