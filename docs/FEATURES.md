# Features

| Feature | Components | Notes |
|---|---|---|
| Fixed header with numbered nav + active section | `layout/SiteHeader`, `hooks/useActiveSection` | 0.95rem links with an underline on the active section; blurred background after 24px of scroll |
| Full-screen phone menu | `layout/MobileMenu` | Clip-path reveal, Escape closes, page scroll locked while open |
| Hero "cover slide" | `sections/hero/Hero`, `HeroStage` | Giant ALOK / MORIYA with the avatar in front; short intro (`profile.intro`); scroll cue; tilted pop-in letters (CSS); mouse parallax (desktop) |
| Mini Alok scroll guide | `mascot/ScrollGuide`, `mascot/Chibi`, content in `content/guide.ts` | Chibi in the bottom-right corner; a tip and pose per section, auto-hides after 7s, click to show again, × to close |
| Stickers | `mascot/Sticker` (via `SectionHeading sticker=…`) | Die-cut chibi stickers next to About, Reels, Process headings and on the GitHub card; md+ only |
| About | `sections/about/About` | Statement, intro, metrics, "Off-screen" interests |
| Skill archive | `sections/skills/Skills`, `SkillArchive`, `Bookshelf`, `BookDetail`, `StatusMark`; data in `content/skills.ts` | Maroon desk with a calendar grid; 5 wooden bookshelves (Interface Studio, Backend Workshop, AI Laboratory, Developer Toolkit, Creative Engineering) picked from an index (tabs). Each technology is a labelled book: hover/focus lifts it, click takes it off the shelf and opens details (status, note, where it was used), Escape or × puts it back and returns focus. Status shown by shape + word: shipped / built / exploring |
| Project book | `sections/work/Work`, `ProjectBook`, `ProjectSlide` | Desktop: section pins; scrolling turns the open page over to the left like a book and opens the next project; turned pages stack left, upcoming ones right; counter + progress bar. Phones/tablets/reduced motion: swipe row with snap. Last page links to GitHub |
| Paper feel | `app/globals.css` (`body::after`), `decor/TornEdge`, `decor/Doodle` | Fine paper grain over the site, torn-paper edges before Reels, Process and Contact, hand-drawn sparkles and a dashed loop arrow |
| Reels | `sections/reels/Reels`, `ReelCard` | Hover to play (mouse), play button (touch), mute toggle, staggered layout |
| Process | `sections/process/Process` | Discover → Direction → Design → Delivery, hover shifts the row |
| Contact | `sections/contact/Contact`, `ContactForm` | Form that opens WhatsApp with the message typed in (email fallback), email, socials, avatar peek with "Say hi!", footer |
| SEO | `app/layout.tsx` | Title, description, Open Graph + Twitter tags, `lang="en"` |

## Projects shown
Majestic Metalworks (live + code) · Interiorveerji (live + code) · BNMIT (in progress, **no links on purpose**).
RFC Restaurant was removed at Alok's request.

## Known limitations
- No Experience/Journey section yet: it needs verified dates and roles from Alok (nothing is invented).
- No Open Graph image yet (social shares show text only).
- The contact form uses `profile.whatsapp` (digits with country code). Empty: it opens an email to `profile.email` instead. No API keys.
- Reels are ~6.4 MB of mp4 in total; they load only metadata until played, but could be compressed further.
- Only one avatar pose exists; extra poses must be generated separately with the same character design.
