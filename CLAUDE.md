# MYPORTFOLIO — Alok Moriya's portfolio

Personal portfolio website, designed like an editorial pitch deck: Swiss grid, mono labels,
huge type, and Alok's anime avatar as the visual identity. One page, six numbered sections,
a page-flipping project "book", paper texture, and "mini Alok" (a chibi mascot) as scroll guide and stickers.

- **Repo:** https://github.com/alokmaurya1234/My_Portfolio (personal account only)
- **Stack:** Next.js 16 (App Router, Turbopack) · React 19 · TypeScript (strict) · Tailwind CSS 4 · Motion 15 (`motion/react`)
- **Hosting:** Vercel

## Commands
```powershell
npm install          # first time
npm run dev          # http://localhost:3000
npm run lint         # ESLint (next/core-web-vitals + typescript)
npm run typecheck    # tsc --noEmit
npm run build        # production build
```
Contact form opens WhatsApp using `profile.whatsapp` (email fallback when empty). Never commit `.env*` files.

## Rules (short)
1. Read `AGENTS.md` and the guides in `node_modules/next/dist/docs/` before using a Next.js API: v16 differs from older versions (e.g. `next/image` uses `preload`, not `priority`).
2. Server Components by default. Add `"use client"` only for interaction, browser APIs or Motion.
3. Content lives in typed files in `src/content/` (types in `src/types/content.ts`). Components never hard-code personal text, links or lists.
4. Colours, fonts, easing and spacing come from tokens in `src/app/globals.css`. No raw hex values in components.
5. Animations: transform/opacity only, shared timings from `src/lib/motion.ts`, respect reduced motion.
6. The avatar is always `public/images/avatar/alok-avatar.webp` via `src/content/avatar.ts`. The only other version of the character is "mini Alok", the SVG chibi in `src/components/mascot/Chibi.tsx` (Alok asked for it). Keep both consistent: glasses, wavy hair, black overshirt, white tee, headphones.
7. Never invent achievements, experience or skill levels. Skills in `src/content/skills.ts` carry a status (shipped / built / exploring) backed by a live project or public repo. Add a skill only with that evidence.
8. BNMIT is listed as "in progress" with **no** links. Don't add any until Alok says so.
9. Ask before committing, pushing or merging. Work on a branch; `main` is the live site.

## Docs
| File | What's in it |
|---|---|
| `docs/ARCHITECTURE.md` | How the app fits together, data flow, rendering |
| `docs/PROJECT_STRUCTURE.md` | What each book is for, where new files go |
| `docs/DEVELOPMENT_GUIDE.md` | Coding, styling, animation, a11y and performance standards |
| `docs/FEATURES.md` | What's built, which components, known limitations |
| `docs/DECISIONS.md` | Why things are the way they are |
| `docs/CHANGELOG.md` | Significant changes |
| `docs/PROJECT_STATUS.md` | Current status, priorities, known issues |

At the start of a session: read this file, `docs/PROJECT_STATUS.md`, then the docs relevant to the task.
After significant work: update `PROJECT_STATUS.md`, `CHANGELOG.md`, and any doc that no longer matches the code.
