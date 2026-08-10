import { motion } from "framer-motion";
import { profile, navLinks } from "../data/content.js";
import { useClock } from "../hooks/useClock.js";
import { useNavAppearance } from "../hooks/useNavAppearance.js";

/**
 * Fixed bottom-center glass pill nav with a live local-time clock. Matches
 * the reference site's exact scroll behavior (DESIGN_SPEC.md §4): it slides
 * off-screen on scroll-down (`y:100`, 0.4s easeInOut) and swaps between a
 * dark glass / light glass look depending on the section behind it.
 */
export default function NavPill() {
  const time = useClock(profile.timeZone);
  const { theme, hidden } = useNavAppearance();
  const isDark = theme === "dark";

  return (
    <motion.header
      animate={{ y: hidden ? 100 : 0 }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
      className="fixed bottom-6 left-1/2 z-[100] -translate-x-1/2 px-2"
    >
      <div
        className={`flex items-center gap-4 rounded-full border px-5 py-3 text-sm backdrop-blur-md transition-colors duration-300 sm:gap-6 ${
          isDark
            ? "border-white/20 bg-black/40 text-white/90"
            : "border-black/10 bg-white/70 text-foreground"
        }`}
      >
        <span className="font-semibold">{profile.logoLabel}</span>
        <span className={`hidden sm:inline ${isDark ? "text-white/50" : "text-muted-foreground"}`}>
          {time} · {profile.location}
        </span>
        <nav className="hidden items-center gap-3 md:flex">
          {navLinks.map((link, i) => (
            <span key={link.href} className="flex items-center gap-3">
              <a
                href={link.href}
                className={`transition-colors ${isDark ? "hover:text-white" : "hover:text-foreground"}`}
              >
                {link.label}
              </a>
              {i < navLinks.length - 1 && (
                <span className={isDark ? "text-white/30" : "text-black/20"}>/</span>
              )}
            </span>
          ))}
        </nav>
      </div>
    </motion.header>
  );
}
