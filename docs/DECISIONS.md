# Decisions

## 2026-12-13 — Bricolage Grotesque + Instrument Serif; one maroon theme
- Bricolage Grotesque is a chunky, friendly variable display face that also reads well as body text; Instrument Serif italic gives the editorial accent words. Both free on Google Fonts via `next/font`.
- The emerald skill desk was dropped: every section stays in the maroon/cream/ink palette.
- Reels and Process motion is driven by normal scrolling (no pinning, no scroll hijack) and turns off with reduced motion.

## 2026-12-12 — Move from Vite + JavaScript to Next.js 16 + TypeScript
**Context:** Full redesign; Alok wanted modern Next.js practices (Server Components, image optimisation, metadata) and strong typing. His Majestic Metalworks project already uses Next.js.
**Decision:** Rebuild on Next.js App Router with strict TypeScript.
**Why:** Static HTML for every section (better first load and SEO), `next/image`, `next/font`, typed content.
**Trade-off:** Bigger change than converting the Vite app; Vercel config may need the framework preset changed to Next.js.

## 2026-12-12 — Editorial "pitch deck" design, maroon palette kept
**Context:** References: a deck of tilted slides (Swiss/editorial), a "PORT FOLIO" layout with a character between giant letters, and Alok's anime avatar. Alok chose to keep his maroon + cream colours.
**Decision:** Sections are "slides" with numbered mono labels and thin rules; the hero is a cover slide with the avatar in front of ALOK / MORIYA; projects are slides that straighten in 3D as you scroll.
**Why:** It's distinctive, personal and still easy to read; the deck metaphor ties every section together.

## 2026-12-12 — Motion (only) for animation; no GSAP, no Lenis
**Decision:** Use `motion` (formerly Framer Motion) for scroll/pointer effects and CSS keyframes for first paint. Native `scroll-behavior: smooth` instead of a smooth-scroll library.
**Why:** Motion covers every effect needed (`useScroll`, `useTransform`, springs, `whileInView`) with React-friendly APIs. Smooth-scroll libraries hijack native scrolling and hurt accessibility.
**Trade-off:** No scroll-jacked "cinematic" pinning; effects are subtler.

## 2026-12-12 — Custom cursor removed
**Why:** Hiding the system cursor hurts usability and accessibility; it added JS on every mouse move.

## 2026-12-12 — Content as typed TS files, not a CMS
**Why:** Content changes rarely and Alok is the only editor. Typed files give autocomplete and build-time errors without extra services. Revisit if content updates become frequent.

## 2026-12-13 — Skill archive, with statuses backed by evidence
**Context:** Alok's brief asked for a Skills section shaped like a wooden organizer full of folders (Pinterest reference), and for no invented skill levels.
**Decision:** Five organizers of folders in pure CSS (no 3D library). Instead of percentages, each skill has a status taken from his public repos and live sites: shipped (live/published), built (personal project), exploring (learning experiments). Technologies without evidence (e.g. Supabase, Ollama) were left out. The About skills list was removed to avoid repeating it. *(v2.3: the organizers became bookshelves with one book per skill; same data and statuses.)*
**Also:** Interiorveerji's stack was corrected to what its repo uses (React, Tailwind, React Router, Vite).
**Trade-off:** The archive needs updating by hand when Alok uses something new.

## 2026-12-12 — v2.1: sideways project scroller, mini Alok mascot, cleaner intro
**Context:** Alok's feedback: navbar text too small, arrow labels around the avatar felt forced, wanted a scroller for projects, a small character guiding visitors, and stickers. He chose: SVG chibi, one page, sideways-on-scroll projects. He also asked to remove his real photo.
**Decision:** Projects as a pinned page-flip book on desktop (swipe row elsewhere; Alok's cover-flow/journal reference), paper grain + torn edges (his collage reference); chibi drawn in SVG with CSS animations; a fixed type scale in `@theme`; arrow labels and photo removed.
**Why:** SVG is light, sharp, animatable and server-rendered. Falling back to a native swipe row keeps phones and reduced-motion users comfortable.
**Trade-off:** The chibi is flatter than the painted avatar; AI-made stickers can replace it later.

## 2026-12-12 — Avatar as a single image asset
**Why:** Consistency of the character is essential to the brand. All appearances (hero, contact peek) use the same file; crops are done with CSS. New poses must be separate, consistently designed assets.
