# Minciya K S — Portfolio

Built with Next.js (App Router) and Tailwind CSS.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build for production

```bash
npm run build
npm start
```

## Deploy

Push this folder to a GitHub repo and import it at https://vercel.com — it deploys automatically with zero config.

## Before you publish — replace these placeholders

1. **Email** — search for `minciya@example.com` in `components/Hero.jsx` and `components/Contact.jsx`, replace with your real email.
2. **GitHub / LinkedIn links** — search for `https://github.com/` and `https://linkedin.com/` in `components/Hero.jsx`, `components/Contact.jsx`, and `components/Footer.jsx`.
3. **Resume** — add your resume PDF to the `public/` folder as `resume.pdf` (the download link in `components/Contact.jsx` already points to `/resume.pdf`). Also wire up the "Download resume" button in `components/Hero.jsx` (currently linked to `#contact`).
4. **Your photo** — in `components/About.jsx`, replace the placeholder block:
   ```jsx
   <span className="font-mono text-xs text-muted">[ your photo here ]</span>
   ```
   with:
   ```jsx
   <img src="/your-photo.jpg" alt="Minciya K S" className="w-full h-full object-cover" />
   ```
   (put `your-photo.jpg` in the `public/` folder)
5. **Project screenshots** — in `components/Projects.jsx`, each project has a placeholder block with an icon and a caption like `marketplace homepage / admin dashboard`. Replace the `<svg>` + `<span>` inside `.aspect-[4/3]` with a real `<img src="/thrift-store.png" ... />` once you have screenshots. Put images in `public/`.
6. **Certificates** — in `components/Certificates.jsx`, each certificate has an `href` pointing to `/certificates/xxx.pdf` — add your real certificate files (PDF or image) to `public/certificates/` with matching names, and replace the `[ certificate preview ]` placeholder block with a real thumbnail `<img>`. Clicking "View" opens the file in a new tab.
7. **Project GitHub links** — in `components/Projects.jsx`, each project has a `repo` field currently pointing to `https://github.com/minciya/...` — replace with your real repo URLs. The "Code" button under each project links here.

## Journey section — how it's wired up

The Journey section uses a different pattern than the rest of the site (it was originally written against a separate design system), so it was integrated rather than rebuilt:

- `data/journey.js` — the timeline content (edit this to update years/titles/tech).
- `components/Journey.jsx` — the component itself (framer-motion animated line + alternating cards).
- `components/ui/SectionHeading.jsx` — small heading component this section uses.
- `jsconfig.json` — added so `@/` imports resolve to the project root.
- `app/globals.css` — has a few additions to support this section:
  - Aliases (`--color-bg`, `--color-border`, etc.) so this component's variable names resolve to the same tokens the rest of the site uses.
  - A **scoped** warm accent override just for `#journey` (orange → teal), so it doesn't change the teal `--accent` used site-wide in the nav, hero, and other sections.
  - `.glass-card`, `.text-gradient`, and `.container-px` utility classes this component expects.
- `framer-motion` and `lucide-react` were added to `package.json` — this is the only section on the site that uses them.

## Project structure

```
app/
  layout.js        — fonts, metadata, theme provider
  page.js           — assembles all sections in order
  globals.css       — color tokens (light + dark) and the notebook-ruled texture
components/
  Navbar.jsx        — sticky nav, mobile menu, dark mode toggle
  Hero.jsx          — dark "cover" hero
  Numbers.jsx        — stat strip
  About.jsx
  Projects.jsx
  Skills.jsx
  Journey.jsx
  Certificates.jsx
  Contact.jsx
  Footer.jsx
  Reveal.jsx        — scroll-in animation wrapper
  ThemeProvider.jsx — wraps next-themes
  icons.jsx         — inline SVG icons used throughout
```

## Notes

- Dark/light toggle is top-right in the nav — it remembers the visitor's choice.
- Colors are defined once as CSS variables in `globals.css` (`:root` for light, `.dark` for dark) and referenced through Tailwind tokens like `bg-surface`, `text-ink`, `text-accent` — change a color in one place and it updates everywhere.
- The contact form currently opens the visitor's email client with a pre-filled message (no backend). If you want it to submit without leaving the page, wire it to a service like Formspree or a simple API route.
- Run `npm audit fix` before deploying to pick up any dependency security patches released after this was built.
