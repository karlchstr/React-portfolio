import { ArrowRight, ImageIcon } from "lucide-react";
import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/useScrollReveal.js";
import { work } from "../data/content.js";

export default function Work() {
  const dividerRef = useScrollReveal();

  return (
    <div id="work">
      <section ref={dividerRef} data-nav-theme="light" className="flex h-screen flex-col items-center justify-center bg-background text-center">
        <span className="reveal eyebrow text-muted-foreground">{work.eyebrow}</span>
        <h2 className="reveal divider-heading mt-4 text-foreground">{work.heading}</h2>
      </section>

      <section data-nav-theme="light" className="relative bg-background px-6 pb-24 sm:px-10">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          {/* Scrolling stack of project cards */}
          <div className="flex flex-col gap-8">
            {work.projects.map((project) => (
              <motion.article
                key={project.number}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="rounded-2xl bg-primary p-8 text-primary-foreground"
              >
                <div className="flex items-center gap-3 text-xs text-white/40">
                  <span>{project.number}</span>
                  <span className="h-px w-6 bg-white/20" />
                  <span>{project.year}</span>
                </div>
                <span className="mt-6 block text-xs tracking-[0.2em] text-white/40">
                  {project.category}
                </span>
                <h3 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                  {project.title}
                </h3>
                <p className="mt-4 max-w-sm text-sm text-white/60">{project.description}</p>
                <a
                  href={project.ctaHref}
                  className="mt-8 inline-flex items-center gap-2 text-sm font-medium underline decoration-white/30 underline-offset-4 hover:decoration-white"
                >
                  {project.ctaLabel} <ArrowRight size={14} />
                </a>
              </motion.article>
            ))}
          </div>

          {/* Sticky pinned statement beside the card stack — desktop only */}
          <div className="hidden lg:block">
            <div className="sticky top-1/3 flex flex-col items-start gap-6">
              <div className="flex aspect-square w-24 items-center justify-center rounded-full border border-border text-muted-foreground">
                <ImageIcon size={28} strokeWidth={1.25} />
              </div>
              <p className="text-4xl leading-tight font-extrabold tracking-tight text-foreground">
                {work.pinnedHeading}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
