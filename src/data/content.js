// Centralized placeholder content, structured to match the section-by-section
// layout documented in DESIGN_SPEC.md §3. Replace every string/link with your
// own — nothing here should survive to a real deploy as-is.

export const profile = {
  name: "Your Name",
  logoLabel: "Home.", // shown at the left of the fixed nav pill
  role: "Full-Stack Developer",
  location: "Your City, Country",
  timeZone: "Asia/Phnom_Penh", // IANA tz name used by the live clock — change to yours
  email: "you@example.com",
  github: "https://github.com/your-handle",
  linkedin: "https://linkedin.com/in/your-handle",
  // Put a real image at public/hero-bg.jpg (or any path) and set this to it.
  // Left null, the hero falls back to a plain dark gradient.
  heroImage: null,
  portraitImage: null, // public/portrait.jpg — used in the "Builder." block
  craftImage: null, // public/craft.jpg — used in the "Craft." block
};

export const preloader = {
  // Cycled on first load before the curtain-wipe reveal — see Preloader.jsx.
  // Add your own languages/greetings here if you want the multi-word effect.
  words: ["Hello", "Welcome"],
};

export const navLinks = [
  { label: "about", href: "#about" },
  { label: "process", href: "#process" },
  { label: "work", href: "#work" },
  { label: "contact", href: "#contact" },
];

export const hero = {
  quotePill: "Building thoughtful products with clean, maintainable code.",
  heading: "HI! I AM YOUR NAME",
  subtitle:
    "A short line about who you are and what kind of work you do — one or two sentences, said plainly.",
  links: [
    { number: "01", label: "About", href: "#about" },
    { number: "02", label: "Process", href: "#process" },
    { number: "03", label: "Work", href: "#work" },
    { number: "04", label: "Contact", href: "#contact" },
  ],
};

export const about = {
  eyebrow: "GET TO KNOW ME",
  heading: "About.",
  blocks: [
    {
      number: "01",
      eyebrow: "WHO I AM",
      heading: "Builder.",
      body: "A sentence or two about your background — what you studied or how you got here, and what kind of problems you like solving.",
      imageAlt: "Portrait",
      imageSide: "right",
    },
    {
      number: "02",
      eyebrow: "HOW I THINK",
      heading: "Craft.",
      body: "A sentence or two about your approach or values — what 'good work' means to you and how you get there.",
      imageAlt: "Detail shot",
      imageSide: "left",
    },
  ],
};

export const process = {
  eyebrow: "HOW I WORK",
  heading: "Process.",
  steps: [
    {
      number: "01",
      title: "Discover",
      quote: "Before I build anything, I listen.",
      description:
        "Every project starts with understanding the goal, the users, and the actual problem. Research and questions come before code.",
      bullets: ["Kickoff call / brief", "Research & context gathering", "Define scope & success metrics"],
    },
    {
      number: "02",
      title: "Define",
      quote: "Turning findings into a plan.",
      description:
        "Requirements get synthesized into a concrete plan — what gets built, in what order, and why.",
      bullets: ["Requirements & priorities", "Architecture & data model", "Milestones & scope lines"],
    },
    {
      number: "03",
      title: "Build",
      quote: "Form meets function.",
      description:
        "Implementation, with regular checkpoints. I favor small, reviewable increments over big-bang delivery.",
      bullets: ["Iterative implementation", "Code review & testing", "Continuous feedback loops"],
    },
    {
      number: "04",
      title: "Deliver",
      quote: "Polished, tested, and ready to ship.",
      description:
        "Handoff includes clean docs and a working deploy — not just code dropped over the wall.",
      bullets: ["Docs & handoff notes", "QA & final testing", "Launch support"],
    },
  ],
};

export const work = {
  eyebrow: "SELECTED",
  heading: "Work.",
  pinnedHeading: "thoughtful builder & developer",
  projects: [
    {
      number: "01",
      year: "2025",
      category: "CATEGORY",
      title: "Project One",
      description: "One or two sentences on what it is, what problem it solved, and your role in it.",
      ctaLabel: "Github",
      ctaHref: "#",
    },
    {
      number: "02",
      year: "2025",
      category: "CATEGORY",
      title: "Project Two",
      description: "One or two sentences on what it is, what problem it solved, and your role in it.",
      ctaLabel: "Live demo",
      ctaHref: "#",
    },
    {
      number: "03",
      year: "2026",
      category: "CATEGORY",
      title: "Project Three",
      description: "One or two sentences on what it is, what problem it solved, and your role in it.",
      ctaLabel: "Github",
      ctaHref: "#",
    },
    {
      number: "04",
      year: "2026",
      category: "LET'S TALK",
      title: "Your Project?",
      description:
        "Have an idea sitting in a notes app? Open to freelance work, collaborations, or just a conversation.",
      ctaLabel: "Let's Talk",
      ctaHref: "#contact",
    },
  ],
};

export const footer = {
  eyebrow: "LET'S CONNECT",
  heading: "Have a project in mind?",
  body: "Always open to discussing new projects, ideas, or opportunities to help build something.",
};
