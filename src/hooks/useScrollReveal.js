import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Fades + slides a section's direct children up into view as they enter the
 * viewport, matching the scroll-reveal pattern noted in DESIGN_SPEC.md §4.
 * Usage: const ref = useScrollReveal(); return <section ref={ref}>...</section>
 */
export function useScrollReveal(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const targets = el.querySelectorAll(".reveal");
    const ctx = gsap.context(() => {
      gsap.to(targets, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power2.out",
        stagger: 0.1,
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          once: true,
        },
        ...options,
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return ref;
}
