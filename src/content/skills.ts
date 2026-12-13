import type { SkillShelf } from "@/types/content";

/*
  The skill archive. Every entry is based on my public GitHub repositories and live projects:
  - shipped:   used in live, published work (websites, reels)
  - built:     used in a personal project
  - exploring: used in learning experiments (generative-ai-learning)
  Add a technology only when a project or repository shows it.
*/

const GITHUB = "https://github.com/alokmaurya1234";
const MAJESTIC = { label: "Majestic Metalworks", href: "#work" };
const INTERIOR = { label: "Interiorveerji", href: "#work" };
const PORTFOLIO = { label: "This portfolio", href: `${GITHUB}/My_Portfolio` };
const RESTAURANT = { label: "Restaurant reservation app", href: `${GITHUB}/MERN_STACK_RESTAURANT_RESERVATION-1` };
const BACKEND = { label: "advance-backend", href: `${GITHUB}/advance-backend` };
const AYU = { label: "Ayu AI assistant", href: `${GITHUB}/ayu-ai-assistant` };
const GENAI = { label: "generative-ai-learning", href: `${GITHUB}/generative-ai-learning` };

export const skillOrganizers: SkillShelf[] = [
  {
    id: "interface",
    name: "Interface Studio",
    focus: "Frontend development",
    books: [
      { name: "HTML & CSS", status: "shipped", note: "The base of every site I build, written by hand and responsive from phone to desktop.", usedIn: [MAJESTIC, INTERIOR, PORTFOLIO] },
      { name: "JavaScript", status: "shipped", note: "Interiorveerji and my first portfolio are written in modern JavaScript.", usedIn: [INTERIOR, RESTAURANT] },
      { name: "TypeScript", status: "shipped", note: "Strict TypeScript for components and content data.", usedIn: [MAJESTIC, PORTFOLIO, AYU] },
      { name: "React", status: "shipped", note: "Component-based interfaces, from business websites to an AI assistant front end.", usedIn: [INTERIOR, RESTAURANT, AYU] },
      { name: "Next.js", status: "shipped", note: "App Router, Server Components and image optimisation.", usedIn: [MAJESTIC, PORTFOLIO] },
      { name: "Tailwind CSS", status: "shipped", note: "Utility-first styling with design tokens.", usedIn: [INTERIOR, PORTFOLIO] },
      { name: "Sass", status: "shipped", note: "SCSS modules for component styles.", usedIn: [MAJESTIC, AYU] },
      { name: "React Router", status: "shipped", note: "Multi-page navigation in single-page React apps.", usedIn: [INTERIOR, RESTAURANT] },
    ],
  },
  {
    id: "backend",
    name: "Backend Workshop",
    focus: "Servers, data and content",
    books: [
      { name: "Node.js", status: "built", note: "JavaScript on the server for my backend projects.", usedIn: [RESTAURANT, BACKEND] },
      { name: "Express", status: "built", note: "REST APIs with routes, controllers, middleware and error handling.", usedIn: [RESTAURANT, BACKEND] },
      { name: "MongoDB", status: "built", note: "Document data modelled with Mongoose schemas.", usedIn: [RESTAURANT, BACKEND] },
      { name: "REST APIs", status: "built", note: "Designing endpoints and consuming them from a React front end.", usedIn: [RESTAURANT, BACKEND] },
      { name: "Auth (JWT)", status: "built", note: "Sign-in with JSON Web Tokens, bcrypt password hashing and cookies.", usedIn: [BACKEND] },
      { name: "Sanity CMS", status: "shipped", note: "A headless CMS so a client can update their own catalogue.", usedIn: [MAJESTIC] },
    ],
  },
  {
    id: "ai",
    name: "AI Laboratory",
    focus: "Generative AI and Python",
    books: [
      { name: "Python", status: "built", note: "My language for AI work, with tests written in pytest.", usedIn: [AYU, GENAI] },
      { name: "OpenAI API", status: "built", note: "Chat and memory for a personal assistant, plus tool-using agents.", usedIn: [AYU, GENAI] },
      { name: "Pydantic", status: "built", note: "Typed data models and structured LLM output.", usedIn: [AYU, GENAI] },
      { name: "LangChain", status: "exploring", note: "Document loaders, text splitters and embeddings for retrieval.", usedIn: [GENAI] },
      { name: "RAG", status: "exploring", note: "Chat with a PDF: embeddings stored in a Qdrant vector database.", usedIn: [GENAI] },
      { name: "LangGraph", status: "exploring", note: "Experiments with graph-based chat flows.", usedIn: [GENAI] },
      { name: "Hugging Face", status: "exploring", note: "Trying open models and tokenizers.", usedIn: [GENAI] },
    ],
  },
  {
    id: "toolkit",
    name: "Developer Toolkit",
    focus: "Tools and workflow",
    books: [
      { name: "Git & GitHub", status: "shipped", note: "Every project lives in its own repository, with one branch per feature.", usedIn: [{ label: "My GitHub", href: GITHUB }] },
      { name: "VS Code", status: "shipped", note: "My everyday editor.", usedIn: [PORTFOLIO] },
      { name: "Vite", status: "shipped", note: "Fast dev server and builds for React projects.", usedIn: [INTERIOR, AYU] },
      { name: "ESLint & Prettier", status: "built", note: "Consistent, checked code.", usedIn: [PORTFOLIO, BACKEND] },
      { name: "Docker", status: "exploring", note: "Docker Compose to run Qdrant and Redis for AI experiments.", usedIn: [GENAI] },
      { name: "Redis queues", status: "exploring", note: "A background job queue (RQ) for slow AI tasks.", usedIn: [GENAI] },
    ],
  },
  {
    id: "creative",
    name: "Creative Engineering",
    focus: "Motion, visuals and video",
    books: [
      { name: "Motion", status: "shipped", note: "Scroll-linked animation, the page-flip book and reveals on this site (Framer Motion on the first one).", usedIn: [PORTFOLIO] },
      { name: "CSS animation", status: "shipped", note: "Keyframes for entrances, blinking and waving: no JavaScript needed.", usedIn: [PORTFOLIO] },
      { name: "SVG illustration", status: "shipped", note: "Mini Alok, the stickers and doodles here are drawn in code.", usedIn: [PORTFOLIO] },
      { name: "Video editing", status: "shipped", note: "Editing short-form reels; one passed 50K views.", usedIn: [{ label: "Reels", href: "#reels" }] },
      { name: "Camera work", status: "shipped", note: "Shooting my own reels, including a recipe reel for a honey brand.", usedIn: [{ label: "Reels", href: "#reels" }, { label: "Instagram", href: "https://www.instagram.com/filmaloklife/" }] },
    ],
  },
];

/** What each status means, shown as the archive's legend */
export const skillStatusLabels = {
  shipped: { label: "Shipped", description: "used in live, published work" },
  built: { label: "Built", description: "used in a personal project" },
  exploring: { label: "Exploring", description: "learning experiments" },
} as const;
