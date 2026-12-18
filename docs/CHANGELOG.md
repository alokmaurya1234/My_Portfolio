# Changelog

## 2.3.1 — 2026-12-18
### Added
- Vercel Web Analytics (`@vercel/analytics`): anonymous visitor and page-view counts, no cookies. View in Vercel → my-portfolio → Analytics.

## 2.3.0 — 2026-12-13 (branch `redesign/v2`, not merged yet)
### Added
- New AM logo (header + browser tab icon).
- Fonts: Bricolage Grotesque (display + body) with Instrument Serif italic accent words (`accent` utility).
- Hero name letters pop in with a playful tilt; section headings wipe in.
- Reels: a polaroid pin board (taped, tilted polaroids with handwritten Caveat titles; straighten and play on hover) and an Instagram sticky note.
- Contact form now opens WhatsApp with the visitor's name and message typed in (email fallback until a number is set). Web3Forms removed.
- Skills: the organizer boxes became a library shelf; each skill is a book with its name on the spine (hover pulls it up, click opens details). The last book leans on its neighbour, pivoting on its bottom corner.
- Process: a winding road that fills in on scroll while mini Alok walks along it (straight road on phones).
### Changed
- Skill archive uses the maroon/cream theme instead of emerald.
- Nav links bigger, without numbers; heading counters removed. Shorter About heading.
### Removed
- Hero top row ("Portfolio — 2026", "Bangalore, India", "Open to freelance").

## 2.2.0 — 2026-12-13 (branch `redesign/v2`, not merged yet)
### Added
- Skill archive section (06 sections now): wooden organizers with labelled folders, pull-out details, statuses backed by repos.
### Changed
- Interiorveerji stack corrected to React, Tailwind CSS, React Router, Vite.
- Section counter in headings now follows the nav length.
### Removed
- Skills list in About (moved into the archive).

## 2.1.0 — 2026-12-12 (branch `redesign/v2`, not merged yet)
### Added
- Project "book": scrolling turns pages like a book to open the next project (pinned on desktop, swipe on phones), with counter, progress bar and a GitHub last page.
- Paper texture: grain overlay, torn-paper section edges, hand-drawn doodles.
- Mini Alok: SVG chibi mascot as a scroll guide (tips per section) and as stickers.
- Type scale tokens (`text-display`, `text-h2`, `text-h3`, `text-lead`, `text-nav`) and a `short:` variant.
### Changed
- Bigger navbar links with an active underline; friendlier hero intro and a scroll cue.
### Removed
- Arrow labels around the hero avatar; the real profile photo in About.

## 2.0.0 — 2026-12-12 (branch `redesign/v2`, not merged yet)
### Changed
- Rebuilt the whole site on Next.js 16 (App Router) + TypeScript + Tailwind 4 + Motion 15 (was Vite + React JS + Framer Motion).
- New editorial "pitch deck" design with the anime avatar as the visual identity; maroon palette kept.
- Content moved into typed files in `src/content/`.
- Assets moved to `public/` with descriptive names.
- Contact form env var renamed to `NEXT_PUBLIC_WEB3FORMS_KEY`.
### Added
- Projects: Majestic Metalworks, BNMIT (in progress, no links).
- About: real photo, metrics, skills, "Off-screen" interests (AI, camera, training).
- Skip link, SEO/social metadata, reduced-motion support, docs folder.
### Removed
- RFC Restaurant project, Services and Stats sections (merged into About/Process), custom cursor, old Vite config.

## 1.x — 2026-12-10
- README, contact form via Web3Forms, phone menu, WebP images, removed unused packages (PRs #1, #2).
