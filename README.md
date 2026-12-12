# D. Tharun Kumar — Portfolio

React · Vite · Tailwind CSS v4 · Framer Motion · Lucide

## Run

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build → dist/
npm run preview   # serve the build locally
```

## Editing content

**All text lives in [`src/data/profile.js`](src/data/profile.js).** Values in `[square brackets]`
are placeholders. They render in a muted dashed style so they're easy to find. Still to fill in:

| What | Where in `profile.js` |
| --- | --- |
| GitHub / LinkedIn URLs | `profile.contact.github`, `profile.contact.linkedin` (hidden from the footer while empty) |
| Internship dates & location | `experience.period`, `experience.location` |
| College, years, location, details | `education[0]` |
| Project tech stacks / links | `projects[].tags`, `projects[].links` |
| Deployed site URL | `profile.siteUrl` + the commented `canonical` / `og:` tags in `index.html` |

### Profile photo
Put a square image (≥ 800×800) in `public/images/` and set `photo: '/images/your-file.jpg'`.

### Resume
Save your PDF as `public/resume/D-Tharun-Kumar-Resume.pdf`, then rebuild/redeploy. All resume
buttons switch from **Request Resume** (an email link) to **Download Resume** (detected at build time).

## Contact form

Without configuration, submitting the form opens the visitor's email app with the message pre-filled
and addressed to you.

To receive messages directly (no email app needed):
1. Create a free form at [formspree.io](https://formspree.io) and copy its endpoint (`https://formspree.io/f/xxxx`).
2. Copy `.env.example` to `.env` and set `VITE_CONTACT_ENDPOINT=<endpoint>`
   (on Vercel/Netlify, add it as an environment variable instead).
3. Rebuild. The form now POSTs JSON (`name, email, subject, message`), so any similar service works too.

Includes client-side validation and a honeypot field against spam bots.

## Structure

```
src/
  data/profile.js          ← all content
  components/
    layout/                Navbar, Footer, CommandPalette
    sections/              Hero, AtAGlance, About, Experience, Projects, ProjectDetail, MLSpotlight,
                           Skills, Education, Contact, ContactForm
    visuals/               HeroBackground, DotField, RoleTicker, Portrait, MLPipeline, DataFlow
    ui/                    Section, Reveal, Button, Tag, Text, Rich, SpotlightCard,
                           ResumeButton, TechIcon
  hooks/                   useActiveSection, useScrolled, useResume, useMediaQuery
  lib/                     icons (Lucide by name), brand (GitHub/LinkedIn marks)
  index.css                design tokens (@theme) + utilities
```

## Signature features
- **Ctrl/⌘ + K command palette:** jump to any section, copy email, get resume, open profiles.
  Fully keyboard-driven (ARIA combobox) and lazy-loaded on first open.
- **Interactive dot field** in the hero, reacting to the cursor. It pauses off-screen, in hidden tabs
  and under reduced motion.
- **Tilt portrait + spec sheet:** a recruiter-scannable summary card.
- **Scrollytelling experience:** a sticky company rail with a role index that tracks the card in view.
- **Editorial project index:** hover or click a project for the detail panel (desktop); accordion on mobile.
- **ML workflow deep-dive** (`#ml-workflow`), reading-progress bar, oversized footer wordmark.
- Use `*word*` in `profile.headline` to set a word in the serif italic.

## Design system
- **Colour:** ink `#07080B` → `#1C212D` surfaces; text `#E8EAF0` / `#A0A7B5` / `#7D8596`
  (all WCAG AA on the background); accents blue `#6E8BFF` and violet `#A78BFA`, used only for highlights.
- **Type:** Geist (UI and display), Instrument Serif italic (editorial emphasis), Geist Mono (labels),
  all self-hosted via Fontsource.
- **Motion:** one-time scroll reveals, gentle hover spotlights. Respects `prefers-reduced-motion`.
- **Accessibility:** skip link, semantic landmarks, visible focus rings, `aria-current` nav, labelled form errors.

## Quality
- Zero axe-core accessibility violations; no horizontal overflow at 390 / 820 / 1440 px.
- Vendor code split into cacheable `react`, `motion` and `icons` chunks (~167 kB gzipped in total).
- `public/` includes `og-image.png` (1200×630 share card), app icons and `site.webmanifest`.
- Live: https://tharun-kumar-portfolio-five.vercel.app (Vercel). If the domain changes, update
  `canonical`, `og:url` and `og:image` in `index.html`, and `siteUrl` in `profile.js`.

## Deploy
Any static host: Vercel, Netlify, GitHub Pages or Cloudflare Pages. Build command `npm run build`, output `dist`.
