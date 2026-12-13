# Project status

_Last updated: 2026-12-13_

## Current state
The redesign (v2) is built on branch `redesign/v2` and runs locally. It is **not committed, pushed or merged** yet: Alok reviews it on localhost first and decides whether it replaces `main`.

## Done
- Next.js 16 + TypeScript setup, lint/typecheck/build all pass.
- All sections: Hero, About, Work, Reels, Process, Contact. Checked at 375px, 1366×768 and 1440px.
- v2.2: skill archive (organizers + folders, evidence-based statuses).
- v2.1: page-flip project book, paper texture + torn edges + doodles, mini Alok guide + stickers, type scale, bigger nav, photo removed.
- Documentation in `CLAUDE.md` and `docs/`.

## Pending / next priorities
0. Experience / journey section: waiting for Alok's verified roles, dates and milestones.
1. Alok's review → adjustments → commit on `redesign/v2` → PR → merge to `main` (only with his yes).
2. Add the WhatsApp number to `src/content/profile.ts` (`whatsapp`) and test the form on a phone.
3. Check the Vercel project's framework preset is "Next.js" before the first deploy of v2.
4. Open Graph image (1200×630) for nicer link previews.
5. Optional: replace the SVG chibi with AI-made stickers of the same character.

## Known issues / tech debt
- `profile.siteUrl` points at the current Vercel URL; update when a custom domain is added.
- Reels could be compressed further (~6.4 MB total).
- Tablet sizes (768–1023px) use the phone hero layout; fine, but could get its own composition.
