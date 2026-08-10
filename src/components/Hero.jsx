import { ArrowUpRight, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import { profile, hero } from "../data/content.js";

export default function Hero() {
  return (
    <section
      id="top"
      data-nav-theme="dark"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden px-6 pt-24 pb-28 sm:px-10"
      style={{
        backgroundImage: profile.heroImage
          ? `linear-gradient(rgba(0,0,0,.55), rgba(0,0,0,.65)), url(${profile.heroImage})`
          : "radial-gradient(circle at 30% 20%, #2a2a2a, #050505 70%)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="flex-1" />

      <div className="mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass-pill mx-auto inline-block px-6 py-2 text-sm text-white/90"
        >
          {hero.quotePill}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-6 text-[clamp(1.75rem,6vw,4.25rem)] leading-tight tracking-tight text-white"
          style={{ fontFamily: "var(--font-pixel)" }}
        >
          {hero.heading}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mx-auto mt-6 max-w-xl text-white/80"
        >
          {hero.subtitle}
        </motion.p>
      </div>

      <div className="flex-1" />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mx-auto flex flex-wrap justify-center gap-3"
      >
        {hero.links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="glass-pill flex items-center gap-2 px-5 py-2.5 text-sm text-white/90 transition-colors hover:text-white"
          >
            <span className="text-white/50">{link.number}</span>
            {link.label}
            <ArrowUpRight size={14} />
          </a>
        ))}
      </motion.div>

      <div className="mt-10 flex flex-col items-center gap-1 text-xs text-white/50">
        <span>Scroll to explore</span>
        <ChevronDown size={16} />
      </div>
    </section>
  );
}
