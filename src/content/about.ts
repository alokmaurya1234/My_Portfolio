import type { Interest, Metric } from "@/types/content";

export const metrics: Metric[] = [
  { value: "2+", label: "Years building for the web" },
  { value: "10+", label: "Websites created" },
  { value: "50K+", label: "Views on a single reel" },
];

export const interests: Interest[] = [
  {
    title: "AI experiments",
    description: "Learning generative AI the way I learn everything: by building small things and breaking them.",
    link: { label: "Experiments on GitHub", href: "https://github.com/alokmaurya1234/generative-ai-learning" },
  },
  {
    title: "Camera in hand",
    description: "Videography, photography and reels. Storytelling is the other half of how I create.",
    link: { label: "Instagram", href: "https://www.instagram.com/filmaloklife/" },
  },
  {
    title: "Training",
    description: "The gym keeps me disciplined. Consistency there is the same habit that ships projects.",
  },
];
