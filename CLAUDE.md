# MYPORTFOLIO

My personal portfolio website.

- **Stack:** React 19, Vite, Tailwind CSS v4, framer-motion (animations), lenis (smooth scroll), react-countup, react-icons.
- **GitHub:** https://github.com/alokmaurya1234/My_Portfolio (branch `main`)

## How to run
```powershell
npm install        # only the first time, or after package.json changes
npm run dev        # start the site locally (opens at http://localhost:5173)
npm run build      # make the final version in the dist/ folder
npm run preview    # view the built version
npm run lint       # check the code for mistakes
```

## Where things are
- `src/App.jsx`: puts all the sections together.
- `src/components/`: one file per section: Navbar, Hero, About, Stats, Services, Process, Projects, Reels, Contact, Footer, CustomCursor.
- `src/hooks/useLenis.js`: smooth scrolling.
- `src/assets/`: images and videos.
- `index.html`: page title and fonts.

## Status (2026-12-10)
- The site is built and pushed to GitHub (4 commits).
- `README.md` is still the default Vite template text.
- The browser tab title is still "myportfolio".

## Next steps
1. Write a real `README.md`: what the site is, a screenshot, how to run it.
2. Change `<title>` in `index.html` to my name.
3. Later: deploy the site (for example to Vercel or Netlify) and add the live link to the README.
