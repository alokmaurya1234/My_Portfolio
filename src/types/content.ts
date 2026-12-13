// Shapes of the site's content. Content files in src/content/ must match these.

export type SocialIconName = "github" | "linkedin" | "instagram";

export interface SocialLink {
  label: string;
  href: string;
  icon: SocialIconName;
}

export interface NavItem {
  /** id of the section on the page (used as #anchor) */
  id: string;
  label: string;
}

export interface Profile {
  name: string;
  firstName: string;
  lastName: string;
  roles: string[];
  location: string;
  email: string;
  /** WhatsApp number, digits only with country code (e.g. 919812345678). Empty: the form falls back to email. */
  whatsapp: string;
  /** one-sentence description used in SEO metadata */
  tagline: string;
  /** the short, friendly introduction shown in the hero */
  intro: string;
  siteUrl: string;
  socials: SocialLink[];
}

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export type ProjectStatus = "live" | "in-progress";

export interface Project {
  slug: string;
  title: string;
  category: string;
  year: string;
  role: string;
  summary: string;
  stack: string[];
  status: ProjectStatus;
  links?: {
    live?: string;
    code?: string;
  };
  image?: ImageAsset;
}

export interface Reel {
  id: string;
  title: string;
  description: string;
  views: string;
  src: string;
}

export interface ProcessStep {
  title: string;
  description: string;
}

export interface Metric {
  value: string;
  label: string;
}

/**
 * How I have used a technology, based on my public repositories:
 * shipped = in live, published work, built = in a personal project, exploring = in learning experiments
 */
export type SkillStatus = "shipped" | "built" | "exploring";

/** Where a technology was used: a project on this site or a public repository */
export interface SkillUsage {
  label: string;
  href: string;
}

/** One book (technology) on a skill shelf */
export interface SkillBook {
  name: string;
  status: SkillStatus;
  /** one or two factual sentences */
  note: string;
  usedIn: SkillUsage[];
}

/** One bookshelf in the skill archive: a category of skills */
export interface SkillShelf {
  id: string;
  name: string;
  focus: string;
  books: SkillBook[];
}

export interface Interest {
  title: string;
  description: string;
  link?: { label: string; href: string };
}

/** Poses of the chibi mascot (a small cartoon version of the avatar) */
export type ChibiPose = "wave" | "point" | "camera" | "laptop" | "dumbbell";

/** What the scroll guide says while a section is on screen */
export interface GuideStep {
  /** section id, or "top" for the hero */
  sectionId: string;
  pose: ChibiPose;
  message: string;
}
