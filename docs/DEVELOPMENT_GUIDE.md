# Development guide

## General
- Readability over cleverness. Clear names, small focused files, no premature abstraction.
- No `any`. Explicit prop interfaces for every component. TypeScript is `strict` with `noUncheckedIndexedAccess`.
- No magic numbers: name them as constants at the top of the file (e.g. `TILT`, `PARALLAX`, `SCROLLED_AFTER`) or use tokens.
- Don't add a dependency for something a few lines of code can do. Current runtime deps: next, react, react-dom, motion, react-icons.

## React / Next.js (v16)
- Server Components by default; `"use client"` only at the leaves that need it.
- No `useEffect` for things that can be computed during render. Effects are only for subscriptions (scroll, pointer, IntersectionObserver, keydown) and **must clean up**.
- Images: `next/image` with real `width`/`height` (or `fill` + `sizes`). Above-the-fold images use `preload` (`priority` is deprecated in v16).
- Fonts: `next/font/google` in `layout.tsx` (self-hosted, no layout shift).
- Metadata: `export const metadata` in `layout.tsx`. Update `profile.siteUrl` when the domain changes.
- Check `node_modules/next/dist/docs/` before using an unfamiliar Next.js API.

## Styling
- Tailwind utilities in JSX; tokens from `globals.css` (`bg-paper`, `text-brand`, `border-line`, `font-mono`…).
- Palette: paper `#f3f1ec`, paper-deep `#e8e3d9`, ink `#111`, brand (maroon) `#811111`, brand-soft `#ecd3cd`.
- Type: Bricolage Grotesque (display + body), Instrument Serif italic for one accent phrase per heading (`accent` class), JetBrains Mono (labels via `label-mono`). Use the scale only: `text-display` (hero name), `text-h2` (section titles), `text-h3` (card titles), `text-lead` (intro paragraphs), `text-nav` (navigation/buttons). Don't invent new sizes in components.
- Layout: `container-page` for every section; 12-column grids on desktop; design mobile-first.
- Variant styles go in a typed `Record` map (see `ArrowLink`, `ProjectSlide`), not nested ternaries.

## Animation
1. Animate only `transform` and `opacity` (clip-path for the menu reveal is the one exception).
2. Use `EASE_OUT_EXPO`, `DURATION`, `STAGGER` from `src/lib/motion.ts`.
3. Scroll reveals: wrap in `<Reveal>`; it runs once.
4. Scroll-linked or pointer-linked effects must check `useReducedMotion()` and skip when true.
5. Pointer effects only for `pointerType === "mouse"`; touch devices get the static version.
6. No layout shift: animate from transforms, never from width/height/top.

## Accessibility
- Semantic landmarks: `header`, `nav`, `main`, `section` with headings in order (one `h1` in the hero).
- Every icon-only control has an `aria-label`; decorative images/icons use `alt=""` / `aria-hidden`.
- External links: `target="_blank" rel="noopener noreferrer"` plus "(opens in a new tab)" for screen readers.
- Visible focus (`:focus-visible` outline in brand colour). Skip link to `#main`.
- Form fields have real `<label>`s; errors use `role="alert"`.

## Performance
- Screenshots as 1600px WebP (~50–70 KB). Videos use `preload="metadata"` and only play on interaction.
- Keep Client Components small; don't import Motion into Server Components.

## Before you finish a change
`npm run lint` · `npm run typecheck` · `npm run build` · check phone (375px) and desktop (1440px) · no console errors.
