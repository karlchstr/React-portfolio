# Design Spec — Portfolio (replicating lyhour.dev)

This document captures the **design system, layout, and animation mechanics** of [lyhour.dev](https://lyhour.dev/) (Seng Lyhour's portfolio), verified by rendering the live site with a headless browser, reading its actual computed styles/DOM, and reading the literal GSAP/Framer Motion calls in its production JS bundle — not guessed from a static fetch. It's the reference for the working scaffold in this repo.

> ⚠️ **Content is a template, not a copy.** Structure, copy *tone*, design system, and animation mechanics are replicated; his name, bio, photos, real projects, and contact links are NOT — those stay his. Everything in `src/data/content.js` is placeholder for you to overwrite.

---

## 1. Overview

A single-page, editorial-style developer portfolio with a strong art-direction identity — not a generic SaaS-template look. Key signature traits:

- **Full-bleed alternating sections** — light gray (`#f5f5f5`) and pure black (`#000`) sections stacked edge-to-edge, no card/container chrome between them.
- **Oversized display type** — section dividers ("About.", "Process.", "Work.") render at ~112px/800 weight/-2.8px tracking, essentially posters between content blocks.
- **A pixel font for the hero name** — `Silkscreen` at 72px for "HI! I AM LYHOUR", contrasted against everything else being the clean `Geist Variable` sans.
- **A fixed glass pill nav** anchored bottom-center with a live local-time clock, not a conventional top navbar — and it dynamically inverts light/dark and hides on scroll (§4.4).
- **Full-bleed hero background photo** with a dark overlay for text contrast.
- **Film-grain texture** over the whole page (SVG turbulence noise, low opacity) — gives the flat colors some tooth.
- **Custom cursor**, `cursor-none` on `<html>` with a small dot following the pointer (common agency-site touch).
- **A horizontal-scroll pinned gallery** for the About section, and a scroll-linked progress dot in Process — see §4, the real signature interactions of the site.

---

## 2. Design Tokens (verified via computed styles)

### 2.1 Color

| Token | Value | Usage |
|---|---|---|
| `--background` | `#f5f5f5` | Light section background |
| `--foreground` | near-black | Light-section body text |
| Pure black | `#000000` (literal `bg-black`, not a theme token) | Dark section background — hardcoded per-section, **not** a `.dark` mode toggle |
| `--primary` | `#2a2a2a` | Primary buttons; also reused as the dark **work-card** background |
| `--primary-foreground` | `#fff` | Text on primary/dark surfaces |
| `--muted-foreground` | `#6b6b6b` | Secondary/caption text |
| `--border` | `#e5e5e5` | Hairlines on light sections; `white/10` hairlines on dark sections |
| `--destructive` | `#ef4444` | Error states only |
| White at low opacity | `white/10` bg + `white/90` text | Glass pill badges (hero quote tag, eyebrow chips) on dark/photo backgrounds |

No dark-mode toggle exists — "dark sections" are literal black `<section>` backgrounds authored into the layout, alternating with light ones. Build it the same way: pick per-section, don't wire a theme switch.

### 2.2 Typography

| Font | Role | Confirmed size/weight | Source |
|---|---|---|---|
| **Geist Variable** | Body copy, nav, most headings | Body 16px/400; big dividers 112px/800, `-2.8px` tracking | `@fontsource-variable/geist` (already installed) |
| **Silkscreen** | Hero `<h1>` only | 72px/400, `-1.8px` tracking, pixel/retro look | `@fontsource/silkscreen` (already installed) |
| Small caps eyebrows | e.g. "GET TO KNOW ME", "HOW I WORK" | 14px, `tracking-[0.3em]`, uppercase, `text-gray-300`/50% opacity | Geist, just a utility class combo — no separate font |

### 2.3 Effects

- **Film grain**: full-viewport fixed overlay, SVG `feTurbulence` noise, ~4–6% opacity, `mix-blend-mode: overlay`. Implemented via [src/index.css](./src/index.css) `.grain-overlay` (inline SVG data-URI, no image asset needed).
- **Glass pill**: translucent, fully rounded (`rounded-full`), backdrop blur.
- **Custom cursor**: `cursor-none` on the root, a small circle div tracks `mousemove` via `transform: translate()`. Implemented in [src/components/CustomCursor.jsx](./src/components/CustomCursor.jsx) — easy to delete if you don't want it.

---

## 3. Verified Page Structure (top to bottom)

1. **Preloader** — full-black screen, centered greeting word(s) cycling, loading bar, curtain-wipe transition into the page (exact timing in §4.1).
2. **Fixed nav pill** (persists after preload) — bottom-center, glass pill: `Home.` · live clock (`11:52 AM — City, Country`) · inline links `about / process / work / contact`. Inverts light/dark and hides on scroll (§4.4).
3. **Hero** (`100vh`, full-bleed background photo + dark overlay)
   - Small glass pill quote: *"Building robust full-stack systems with product-level clarity."*
   - `<h1>` in Silkscreen: *"HI! I AM LYHOUR"*
   - One-line bio underneath.
   - Row of 4 numbered pill links: `01 About ↗` `02 Work ↗` `03 Process ↗` `04 Contact ↗`
   - "Scroll to explore" ↓ at the very bottom.
4. **"About." divider** — `100vh` centered, light bg, eyebrow "GET TO KNOW ME" + giant "About." heading. Purely a section title screen, no other content, not part of the pinned gallery below.
5. **Builder. / Craft.** — a **horizontally-scrolling pinned gallery**, not stacked blocks (§4.2). Panel 1: `01 · WHO I AM`, "Builder.", bio, portrait photo. Panel 2: `02 · LESS, BUT BETTER`, "Craft.", philosophy paragraph, image on the opposite side.
6. **"Process." divider** — `100vh` centered, **black** bg, eyebrow "HOW I WORK" + giant white "Process." heading.
7. **Process timeline** — dark section, a single vertical line with **one dot that slides down it in sync with scroll progress** (§4.3), 4 numbered steps (`01 Discover`, `02 Define`, `03 Design`, `04 Deliver`), each with an italic pull-quote, description, 3-item bullet list, and a line that draws in under it. All of it **reverses** if you scroll back up.
8. **"Work." heading** — eyebrow "SELECTED" + giant "Work." heading, light bg.
9. **Work list** — 5 stacked project entries, each a dark rounded card (`bg-[#2a2a2a]`-ish) containing: `## · Year` row, category eyebrow, project title, description, and a text link. A large heading is **pinned/sticky** beside the scrolling card stack. Last card is a soft CTA ("Your Project?") pointing at contact.
10. **Footer** — dark, big "Have a project in mind?" heading, short line, `email@…` with a send-icon, `SOCIALS` list (LinkedIn/GitHub), bottom bar: name mark · © year · location line · "Back to Top".

---

## 4. Animation & Scroll Mechanics (verified from the bundle's actual GSAP/Framer calls)

Reading the minified JS directly (not guessing) turned up exactly **6 ScrollTrigger configs + 1 direct `ScrollTrigger.create` + 1 GSAP timeline + 1 Framer Motion scroll listener** in the whole bundle — animation is used surgically, not sprinkled everywhere. Here's precisely what each one does and where it's reproduced in this repo.

### 4.1 Preloader — word-cycle + curtain-wipe

A GSAP timeline (not CSS): each greeting word gets exactly a **1-second slot** — fades/slides in (`opacity 0→1, y 0`, `duration:.6`, `ease:"power2.out"`), then fades out (`opacity→0, y:-6`, `duration:.5`, `ease:"power2.in"`) just before the next word's slot. A loading bar fills `0%→100%` in parallel over the *entire* cycle duration (`words.length * 1s`, `ease:"power1.inOut"`). After the last word: a 0.3s pause, then a **two-panel curtain wipe** — a top panel slides up and a bottom panel slides down simultaneously (`duration:.85`, `ease:"power3.inOut"`, opposite `transformOrigin`s), and the whole overlay fades out (`autoAlpha:0, duration:.3`) starting 0.2s before the curtain finishes.
→ [src/components/Preloader.jsx](./src/components/Preloader.jsx) reproduces this timing with plain React state + CSS transitions (`cubic-bezier(0.65,0,0.35,1)` approximates `power3.inOut`) rather than a GSAP timeline, to keep it dependency-light.

### 4.2 About section — horizontal-scroll pinned gallery

This is **not** a normal stacked section. The two content panels (`Builder.`/`Craft.`) sit in a flex track that GSAP **pins** in place (`pin:true`) while translating it horizontally (`x: -N*100vw`) as the user scrolls *vertically* — the classic "scroll-jacked horizontal gallery" technique. Verified exact values, via `gsap.matchMedia()`:

| | Mobile (`≤1023px`) | Desktop (`≥1024px`) |
|---|---|---|
| `scrub` | `.55` | `1` |
| pin scroll distance (`end`) | `+=600` (px) | `+=700` (px) |
| `anticipatePin` | `1` | — |

⚠️ The source literally writes `end:()=>\`+=${i*7}vw\`` (looks like it should mean *7 viewport-widths*), but ScrollTrigger's relative `"+="` offset parser doesn't convert the `vw` suffix — it resolves to a flat pixel number. **Verified this isn't a misreading**: scrolling the live site through this section moves it only ~700px before the pin releases, not ~10,080px. So the pin is short and the horizontal pan happens fast, not the slow dramatic scroll the "vw" naming implies — reproduced faithfully (bug and all) rather than "corrected."

Each panel's image *also* animates independently, scaling `1 → 1.1` (mobile) / `1 → 1.15` (desktop) as it crosses the viewport, using `containerAnimation` to tie its own `scrollTrigger` to the horizontal track's timeline instead of the page's vertical scroll (`start:"left right", end:"right left"`, `scrub:.45` mobile / `true` desktop).
→ [src/components/About.jsx](./src/components/About.jsx) reproduces this with the same `gsap.matchMedia()` + `containerAnimation` structure.

### 4.3 Process section — scroll-linked progress dot + reversible reveals

- **Progress dot**: one `ScrollTrigger.create({ trigger, start:"top 10%", end:"bottom 80%", scrub:1 })` whose `onUpdate` sets a single dot's `y` to `progress * lineHeight` — **one continuous dot sliding down the timeline**, not a static dot per step.
- **Step reveal**: each step's elements (`.process-animate`) fade+slide from `{opacity:0, y:40}`, `duration:.8`, `ease:"power2.out"`, `stagger:.1`, triggered `start:"top 75%"`→`"top 40%"`. Critically, `toggleActions:"play none none reverse"` — scrolling back up **reverses** the animation (fades back out); it doesn't just stay revealed forever.
- **Rule draw**: a thin horizontal line per step scales in from `scaleX:0→1`, `duration:1`, `ease:"power2.out"`, same reverse behavior, triggered at `start:"bottom 80%"`.
→ [src/components/Process.jsx](./src/components/Process.jsx) reproduces all three exactly (own `ScrollTrigger.create` for the dot, `toggleActions:"play none none reverse"` on both reveals).

### 4.4 Nav pill — adaptive theme + hide-on-scroll

A `window.scroll` listener drives a Framer Motion `<motion.header>`:
- `animate:{ y: hidden ? 100 : 0 }`, `transition:{ duration:.4, ease:"easeInOut" }` — slides fully off-screen on scroll-down, back in on scroll-up.
- The pill's own classes swap based on what's behind it: `text-white` + `bg-black/35 border-white/30` over dark sections, vs. `text-text` (dark) + `bg-white/70 border-black/10` over light sections.
→ [src/hooks/useNavAppearance.js](./src/hooks/useNavAppearance.js) reproduces both: scroll-direction hiding, and theme detection via `document.elementFromPoint()` sampling a point just above the pill against `[data-nav-theme]`-tagged sections (a cleaner approach than the original's likely scroll-position math, same visual result). Every section is tagged `data-nav-theme="dark"` or `"light"` accordingly.

### 4.5 Generic reveals elsewhere

Sections/elements without a specific mechanic above (divider headings, Footer, Work cards) use the simpler `once:true` fade-up pattern in [src/hooks/useScrollReveal.js](./src/hooks/useScrollReveal.js) — reveal once and stay visible, no reverse-on-scroll-up. This is a deliberate simplification, not a verified detail from the bundle (no matching ScrollTrigger config was found for these elements specifically).

---

## 5. What's in this repo now

| Section | Component |
|---|---|
| Preloader | [src/components/Preloader.jsx](./src/components/Preloader.jsx) |
| Grain overlay | `.grain-overlay` in [src/index.css](./src/index.css) |
| Custom cursor | [src/components/CustomCursor.jsx](./src/components/CustomCursor.jsx) |
| Fixed pill nav + live clock + adaptive theme | [src/components/NavPill.jsx](./src/components/NavPill.jsx), [src/hooks/useClock.js](./src/hooks/useClock.js), [src/hooks/useNavAppearance.js](./src/hooks/useNavAppearance.js) |
| Hero | [src/components/Hero.jsx](./src/components/Hero.jsx) |
| About — horizontal pinned gallery | [src/components/About.jsx](./src/components/About.jsx) |
| Process — progress dot, reversible reveals | [src/components/Process.jsx](./src/components/Process.jsx) |
| Work | [src/components/Work.jsx](./src/components/Work.jsx) |
| Footer | [src/components/Footer.jsx](./src/components/Footer.jsx) |
| Generic scroll-reveal | [src/hooks/useScrollReveal.js](./src/hooks/useScrollReveal.js) |
| All copy/data | [src/data/content.js](./src/data/content.js) |

**Photos**: the hero background, portrait, and project images are all placeholders (soft gradient/icon boxes) — no hotlinked or copied images from the reference site. Drop your own files in `public/` and point `content.js` at them (see comments in that file).

---

## 6. Resources / Stack

```bash
npm install
npm run dev
```

| Package | Purpose |
|---|---|
| `react`, `react-dom`, `vite`, `@vitejs/plugin-react` | Core |
| `tailwindcss`, `@tailwindcss/vite` | Styling, `@theme` tokens |
| `gsap` | ScrollTrigger: horizontal pinned gallery, process progress dot/reveals ([About.jsx](./src/components/About.jsx), [Process.jsx](./src/components/Process.jsx)) |
| `framer-motion` | Hero/footer entrance, hover/tap states, nav pill slide |
| `@fontsource-variable/geist` | Primary font |
| `@fontsource/silkscreen` | Hero pixel-font accent |
| `lucide-react` | Icons (arrows, send, chevrons) |

## 7. Next steps

1. `npm run dev`, confirm the page matches this structure — scroll slowly through About and Process especially, that's where the real interaction is.
2. Replace everything in `src/data/content.js` with your own name/bio/projects/links.
3. Add your own hero background photo, portrait, and project screenshots to `public/` and wire them into `content.js`.
4. Optional: remove `CustomCursor` / `.grain-overlay` / `Preloader` if you'd rather have a plainer feel — all three are isolated and safe to delete from `App.jsx`.
