import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useScrollReveal } from "../hooks/useScrollReveal.js";
import { process } from "../data/content.js";

gsap.registerPlugin(ScrollTrigger);

export default function Process() {
  const dividerRef = useScrollReveal();
  const containerRef = useRef(null);
  const lineRef = useRef(null);
  const dotRef = useRef(null);
  const stepRefs = useRef([]);

  useEffect(() => {
    const container = containerRef.current;
    const line = lineRef.current;
    const dot = dotRef.current;
    if (!container || !line || !dot) return;

    const ctx = gsap.context(() => {
      // A single dot slides down the timeline as you scroll through the
      // whole section — not a static dot per step (DESIGN_SPEC.md §4).
      ScrollTrigger.create({
        trigger: container,
        start: "top 10%",
        end: "bottom 80%",
        scrub: 1,
        onUpdate: (self) => {
          gsap.set(dot, { y: self.progress * line.getBoundingClientRect().height });
        },
      });

      // Each step's elements fade/slide in — and reverse back out if you
      // scroll back up past the trigger (`toggleActions: "...reverse"`).
      stepRefs.current.filter(Boolean).forEach((step) => {
        const items = step.querySelectorAll(".process-animate");
        gsap.fromTo(
          items,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            stagger: 0.1,
            scrollTrigger: {
              trigger: step,
              start: "top 75%",
              end: "top 40%",
              toggleActions: "play none none reverse",
            },
          },
        );

        const rule = step.querySelector(".process-rule");
        if (rule) {
          gsap.fromTo(
            rule,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: step,
                start: "bottom 80%",
                toggleActions: "play none none reverse",
              },
            },
          );
        }
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <div id="process">
      {/* Giant "Process." divider — black background */}
      <section
        ref={dividerRef}
        data-nav-theme="dark"
        className="flex h-screen flex-col items-center justify-center bg-black text-center"
      >
        <span className="reveal eyebrow text-gray-400">{process.eyebrow}</span>
        <h2 className="reveal divider-heading mt-4 text-white">{process.heading}</h2>
      </section>

      {/* Timeline */}
      <section ref={containerRef} data-nav-theme="dark" className="relative bg-black px-6 py-24 text-white sm:px-10">
        <div className="mx-auto max-w-3xl">
          <div className="relative pl-10">
            <div ref={lineRef} className="absolute top-1.5 bottom-1.5 left-0 w-px bg-white/15" />
            <div ref={dotRef} className="absolute top-1.5 left-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-white" />

            <ol className="space-y-20">
              {process.steps.map((step, idx) => (
                <li key={step.number} ref={(el) => (stepRefs.current[idx] = el)} className="relative">
                  <div className="process-animate flex items-baseline gap-3 text-xs text-white/40">
                    <span>{step.number}</span>
                    <span className="h-px w-6 bg-white/20" />
                  </div>
                  <h3 className="process-animate mt-3 text-4xl font-extrabold tracking-tight">{step.title}</h3>
                  <p className="process-animate mt-3 text-lg text-white/60 italic">"{step.quote}"</p>
                  <p className="process-animate mt-4 max-w-xl text-white/70">{step.description}</p>
                  <ul className="process-animate mt-5 space-y-1.5 text-sm text-white/50">
                    {step.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2">
                        <span className="h-1 w-1 rounded-full bg-white/40" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <div className="process-rule mt-8 h-px w-full origin-left bg-white/15" />
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </div>
  );
}
