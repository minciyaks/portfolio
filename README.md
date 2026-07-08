# Minciya K S — Portfolio

A personal portfolio website built with Next.js (App Router) and Tailwind CSS, showcasing projects, skills, professional journey, and certifications.

🔗 **Live site:** [minciyaks.vercel.app](https://minciyaks.vercel.app/)

## Tech stack

- **Framework:** Next.js (App Router)
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** lucide-react + inline SVGs
- **Theming:** next-themes (light/dark mode with persisted preference)
- **Deployment:** Vercel

## Features

- Responsive layout across mobile, tablet, and desktop
- Light/dark mode toggle with saved visitor preference
- Animated scroll-reveal sections
- Certificates section with expandable "Load more / Show less" view
- Right-click and drag protection on profile imagery
- Contact section with pre-filled email client link
- Journey/timeline section with animated progress line

## Run it locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Build for production

```bash
npm run build
npm start
```

## Deploy

Push this repo to GitHub and import it at [vercel.com](https://vercel.com) — it deploys automatically with zero config on every push to `main`.

## Project structure

```
app/
  layout.js          — fonts, metadata, theme provider
  page.js             — assembles all sections in order
  globals.css         — color tokens (light + dark) and notebook-ruled texture

components/
  Navbar.jsx          — sticky nav, mobile menu, dark mode toggle
  Hero.jsx            — landing section with intro and profile photo
  Numbers.jsx         — stat strip
  About.jsx           — bio section
  Projects.jsx        — project showcase with screenshots and repo links
  Skills.jsx          — skills/tech stack section
  Journey.jsx         — animated timeline of education/experience
  Certificates.jsx    — certificates grid with load more/less toggle
  Contact.jsx         — contact section and links
  Footer.jsx
  Reveal.jsx          — scroll-in animation wrapper
  ScrollToTop.jsx      — back-to-top button
  ThemeProvider.jsx   — wraps next-themes
  TypewriterLine.jsx
  TypingHeadline.jsx
  icons.jsx           — inline SVG icons used throughout
  ui/
    SectionHeading.jsx

data/
  journey.js          — timeline content (years, titles, tech)

public/
  hero.jpg            — hero/profile photo
  about.jpg           — about section photo
  resume.pdf          — downloadable resume
  certificates/       — certificate images and PDFs
  projects/           — project screenshots
```

## Notes on the Journey section

The Journey section was originally built against a separate design system and integrated rather than rebuilt from scratch:

- `data/journey.js` holds the timeline content — edit this to add/update entries.
- `jsconfig.json` enables `@/` imports to resolve to the project root.
- `app/globals.css` includes a few additions to support this section: token aliases so its variable names match the rest of the site, a scoped accent-color override just for `#journey` (so it doesn't affect the teal accent used elsewhere), and a couple of small utility classes (`.glass-card`, `.text-gradient`, `.container-px`).

## Maintenance

- Run `npm audit fix` periodically to pick up dependency security patches.
- Colors are defined once as CSS variables in `globals.css` (`:root` for light, `.dark` for dark) and referenced through Tailwind tokens like `bg-surface`, `text-ink`, `text-accent` — update a color in one place and it applies site-wide.
- The contact form currently opens the visitor's email client with a pre-filled message (no backend). To make it submit without leaving the page, wire it to a service like Formspree or a custom API route.

## License

© 2026 Minciya K S. All rights reserved.
