# Architecture

## Overview
A single statically generated page (`/`) built with the Next.js App Router. There is no backend,
database or API route: all content is typed TypeScript data bundled at build time.
The site makes no runtime network calls of its own: the contact form opens a WhatsApp chat (wa.me link) or, without a number, the visitor's email app.

```
src/app/layout.tsx      fonts, metadata, <SiteHeader/>, <MotionProvider/>
src/app/page.tsx        <Hero/> <About/> <Work/> <Reels/> <Process/> <Contact/>
        │
        ├── section components (Server Components) read from src/content/*
        └── small Client Components only where interaction is needed
```

## Rendering
- Every section is a **Server Component**: it renders HTML on the server with no JavaScript cost.
- **Client Components** (`"use client"`) are kept small and sit at the leaves:

| Client component | Why it needs the browser |
|---|---|
| `providers/MotionProvider` | Global Motion config (reduced-motion handling) |
| `layout/SiteHeader`, `layout/MobileMenu` | Scroll state, active section, open/close menu |
| `sections/hero/HeroStage` | Mouse parallax + avatar entrance |
| `sections/work/ProjectBook` | Pinned page-flip book (desktop) / swipe row (phones) |
| `mascot/ScrollGuide` | Shows a tip for the section on screen |
| `sections/skills/SkillArchive` | Selected shelf + open book state, focus handling |
| `sections/reels/ReelCard` | Video play / pause / mute |
| `sections/contact/ContactForm` | Form state and submission |
| `ui/Reveal` | Fade-in when scrolled into view |

`ProjectSlide`, `Chibi` and `Sticker` are Server Components: pages are passed to `ProjectBook` as `children`, and the chibi's blink/wave are CSS animations.
Server Components pass only plain, serialisable data (strings, arrays) to Client Components.
Icons are passed as names (`"github"`) and resolved by `ui/SocialIcon`, never as functions.

## Data flow
`src/content/*.ts` (typed by `src/types/content.ts`) → section components → UI components.
There is no global state. Local `useState` only (menu open, video playing, form status).

## Section numbering
`page.tsx` passes each section its `index` (1–5). Labels like "02 — Selected work" and
project numbers like "02.1" are derived from it, so reordering sections renumbers automatically.
The nav order comes from `navItems` in `src/content/profile.ts`.

## Styling
Tailwind CSS 4 with tokens in `@theme` (`src/app/globals.css`), including the type scale
(`text-display`, `text-h2`, `text-h3`, `text-lead`, `text-nav`). Custom utilities: `container-page`, `label-mono`,
`sticker-outline`, and a `short:` variant for screens under 860px tall.

## Animation
- CSS keyframes for the hero's first paint (`animate-pop-in` letters, `animate-fade-up`): no JS needed.
- Motion for scroll-triggered reveals, scroll-linked slides, mouse parallax and the menu.
- Shared timing constants in `src/lib/motion.ts`.
- Reduced motion: `MotionConfig reducedMotion="user"`, `useReducedMotion()` for scroll/pointer effects, and a CSS media query that neutralises keyframes.
