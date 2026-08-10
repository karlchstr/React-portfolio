import { useEffect, useState } from "react";

/**
 * Drives the two scroll-linked behaviors of the fixed nav pill, verified
 * from the reference site's bundle (DESIGN_SPEC.md §4):
 *
 * 1. It inverts between a dark glass pill (white text) and a light glass
 *    pill (dark text) depending on which section is currently behind it —
 *    read via `document.elementFromPoint` against `[data-nav-theme]`
 *    ancestors, not a hardcoded per-section list.
 * 2. It slides off-screen (`y: 100`) on scroll-down and slides back in on
 *    scroll-up, past a small threshold so it doesn't jitter at the top.
 */
export function useNavAppearance() {
  const [theme, setTheme] = useState("dark");
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;

    function onScroll() {
      const y = window.scrollY;
      setHidden(y > lastY + 4 && y > 200);
      lastY = y;

      // Sample a point just above the pill so the pill itself is never hit.
      const probeY = window.innerHeight - 110;
      const el = document.elementFromPoint(window.innerWidth / 2, probeY);
      const themed = el?.closest("[data-nav-theme]");
      setTheme(themed?.getAttribute("data-nav-theme") || "dark");
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return { theme, hidden };
}
