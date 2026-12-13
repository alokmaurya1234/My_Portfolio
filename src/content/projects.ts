import type { Project } from "@/types/content";

// Add a new project by adding an object here. The Work section renders this list in order.
export const projects: Project[] = [
  {
    slug: "majestic-metalworks",
    title: "Majestic Metalworks",
    category: "Company website",
    year: "2026",
    role: "Design & development",
    summary:
      "Website for an architectural metal fabrication company: gates, railings and glass solutions. Content is managed through a headless CMS so the team can update their catalogue themselves.",
    stack: ["Next.js", "TypeScript", "Sass Modules", "Sanity CMS"],
    status: "live",
    links: {
      live: "https://majestic-metalworks.vercel.app",
      code: "https://github.com/alokmaurya1234/majestic-metalworks",
    },
    image: {
      src: "/images/projects/majestic-metalworks.webp",
      alt: "Majestic Metalworks home page: 'Crafted in Metal. Designed for Living.' over a modern house at dusk",
      width: 1600,
      height: 1000,
    },
  },
  {
    slug: "interiorveerji",
    title: "Interiorveerji",
    category: "Business website",
    year: "2026",
    role: "Design & development",
    summary:
      "A professional interior design website built to showcase services and a high-end portfolio. Built for fast load times and simple lead generation.",
    stack: ["React", "Tailwind CSS", "React Router", "Vite"],
    status: "live",
    links: {
      live: "https://www.interiorveerji.com/",
      code: "https://github.com/alokmaurya1234/aastha-interior",
    },
    image: {
      src: "/images/projects/interiorveerji.webp",
      alt: "Interiorveerji website home page",
      width: 1600,
      height: 765,
    },
  },
  {
    slug: "bnmit",
    title: "BNMIT",
    category: "Institute website",
    year: "2026",
    role: "Development",
    summary: "A new website for BNM Institute of Technology. Currently in development: more soon.",
    stack: [],
    status: "in-progress",
  },
];
