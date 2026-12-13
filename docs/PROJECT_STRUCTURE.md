# Project structure

```
public/
  images/avatar/       alok-avatar.webp (the only avatar asset; add new poses here, same character)
  images/projects/     project screenshots (1600px wide WebP)
  videos/              reels (mp4)
src/
  app/                 Next.js routes: layout.tsx, page.tsx, globals.css (tokens), icon.svg
  components/
    layout/            site-wide chrome: SiteHeader, MobileMenu
    mascot/            mini Alok: Chibi (SVG), Sticker, ScrollGuide
    decor/             paper details: TornEdge, Doodle
    providers/         context/config wrappers (MotionProvider)
    sections/<name>/   one book per page section; section-only sub-components live beside it
    ui/                small reusable pieces used by several sections (Reveal, SectionHeading, ArrowLink, SocialIcon)
  content/             all text, links and lists (profile, avatar, guide, projects, skills, reels, about, process)
  hooks/               reusable client hooks (useActiveSection, useMediaQuery)
  lib/                 framework-free helpers and constants (motion.ts)
  types/               shared TypeScript types (content.ts)
docs/                  project documentation (this book)
```

## Where does a new thing go?
| You're adding… | Put it in |
|---|---|
| A new project | an object in `src/content/projects.ts` (+ screenshot in `public/images/projects/`) |
| A new skill | a book in `src/content/skills.ts`, with a status and where it was used |
| A new reel | `src/content/reels.ts` + mp4 in `public/videos/` |
| A new page section | `src/components/sections/<name>/<Name>.tsx`, then add it to `page.tsx` and `navItems` |
| A component used by one section only | inside that section's book |
| A component used by 2+ sections | `src/components/ui/` |
| A new colour, font or easing | `@theme` in `src/app/globals.css` |
| A reusable client hook | `src/hooks/` |
| A shared type | `src/types/content.ts` |

Naming: components `PascalCase.tsx`, hooks `useCamelCase.ts`, content/lib `camelCase.ts`, assets `kebab-case`.
