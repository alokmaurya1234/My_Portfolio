import type { NavItem, Profile } from "@/types/content";

export const profile: Profile = {
  name: "Alok Moriya",
  firstName: "Alok",
  lastName: "Moriya",
  roles: ["Full-stack developer", "Creative developer", "Content creator"],
  location: "Bangalore, India",
  email: "alokmaurya908@gmail.com",
  // digits only, with country code, e.g. "919812345678"; leave empty to use email instead
  whatsapp: "917814864316",
  tagline:
    "I build modern websites, experiment with AI, and create content that helps brands stand out online.",
  intro:
    "I'm a full-stack developer from Bangalore. I build modern websites, play with AI, and film stories when I'm away from the keyboard.",
  // Update this once the site has its final domain.
  siteUrl: "https://my-portfolio-lime-nine-bm3l49r0vy.vercel.app",
  socials: [
    { label: "GitHub", href: "https://github.com/alokmaurya1234", icon: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/alok-maurya-/", icon: "linkedin" },
    { label: "Instagram", href: "https://www.instagram.com/filmaloklife/", icon: "instagram" },
  ],
};

/** Sections in page order. The number shown next to each one comes from its position. */
export const navItems: NavItem[] = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "reels", label: "Reels" },
  { id: "process", label: "Process" },
  { id: "contact", label: "Contact" },
];
