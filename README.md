# My Portfolio

A React + Vite + Tailwind CSS v4 portfolio scaffold, built from the design
system documented in [DESIGN_SPEC.md](./DESIGN_SPEC.md) (which reverse-engineers
the visual style of [lyhour.dev](https://lyhour.dev/) — colors, fonts, stack —
without copying any of its actual content).

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

## Customize

1. **Content** — edit [src/data/content.js](./src/data/content.js): your name,
   bio, process steps, projects, email, and social links. Everything on the
   page is driven from this one file (`profile`, `hero`, `about`, `process`,
   `work`, `footer`).
2. **Photos** — `profile.heroImage`, `profile.portraitImage`, and
   `profile.craftImage` are `null` by default (rendered as placeholder boxes).
   Drop your own images in `public/` and point those fields at them, e.g.
   `heroImage: "/hero-bg.jpg"`.
3. **Colors/fonts** — tweak the `@theme` tokens in
   [src/index.css](./src/index.css). See DESIGN_SPEC.md §2 for what each
   token controls.
4. **Sections** — components live in `src/components/` (NavPill, Hero, About,
   Process, Work, Footer, CustomCursor). Reorder/remove them in
   [src/App.jsx](./src/App.jsx).
5. **Animation** — scroll-reveal is handled by the
   [useScrollReveal](./src/hooks/useScrollReveal.js) hook (GSAP ScrollTrigger);
   hover states use Framer Motion inline in each component.
6. **Custom cursor / grain texture** — both are optional signature touches
   from the reference site. Delete `<CustomCursor />` from `App.jsx` and/or
   the `.grain-overlay` div for a plainer feel; see DESIGN_SPEC.md §2.3.
7. **Live clock** — the nav pill shows local time via
   [useClock](./src/hooks/useClock.js); set `profile.timeZone` to your IANA
   timezone (e.g. `"America/New_York"`).

## Build for production

```bash
npm run build
npm run preview   # sanity-check the production build locally
```

`npm run build` outputs static files to `dist/` — deployable to any static
host (Vercel, Netlify, GitHub Pages, Cloudflare Pages, etc.).
