import type { GuideStep } from "@/types/content";

/**
 * Lines for the little scroll guide (chibi Alok, bottom-right corner).
 * It shows the message for whichever section is in the middle of the screen.
 */
export const guideSteps: GuideStep[] = [
  { sectionId: "top", pose: "wave", message: "Hey! I'm mini Alok. Scroll down and I'll show you around." },
  { sectionId: "about", pose: "wave", message: "A bit about me: what I build and what I love." },
  { sectionId: "work", pose: "point", message: "My projects are a book: keep scrolling to turn the pages (swipe on a phone)." },
  { sectionId: "skills", pose: "laptop", message: "My skill archive! Pick a shelf, then take a book down." },
  { sectionId: "reels", pose: "camera", message: "My camera side. Hover or tap a reel to play it." },
  { sectionId: "process", pose: "laptop", message: "This is how I work, step by step." },
  { sectionId: "contact", pose: "wave", message: "You made it! Say hi, I reply fast." },
];
