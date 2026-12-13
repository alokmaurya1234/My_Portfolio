# Alok Moriya — Portfolio

My personal portfolio website. I'm a web developer and content creator based in Bangalore, and I help businesses stand out online with modern websites, engaging reels and a strong brand presence.

**Live site:** coming soon

## Sections
- **Cover**: my name and anime avatar
- **About**: who I am, metrics, skills and what I do off-screen
- **Work**: projects presented like slides in a deck
- **Reels**: short-form video work
- **Process**: how I work with clients
- **Contact**: get in touch

## Built with
- [Next.js 16](https://nextjs.org/) (App Router) + [React 19](https://react.dev/) + TypeScript
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Motion](https://motion.dev/) for animations

## Run it locally
You need [Node.js](https://nodejs.org/) 20.9 or newer.

```bash
git clone https://github.com/alokmaurya1234/My_Portfolio.git
cd My_Portfolio
npm install
npm run dev
```

Then open http://localhost:3000 in your browser.

| Command | What it does |
|---|---|
| `npm run dev` | Start the site locally |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Check the code for mistakes |
| `npm run typecheck` | Check TypeScript types |

The contact form opens WhatsApp with the visitor's message; set the number in `src/content/profile.ts` (no API keys needed).

## Project structure
```
src/
  app/          layout, page, global styles + design tokens
  components/   layout, sections (hero, about, work, reels, process, contact), ui
  content/      all text, projects, reels and links (edit these to update the site)
  types/        TypeScript types for the content
public/         avatar, images and videos
docs/           architecture, decisions, status
```

## Contact
GitHub: [@alokmaurya1234](https://github.com/alokmaurya1234)
