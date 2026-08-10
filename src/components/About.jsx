import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ImageIcon } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal.js";
import { about, profile } from "../data/content.js";

gsap.registerPlugin(ScrollTrigger);

function Placeholder({ label }) {
  return (
    <div className="flex h-full w-full items-center justify-center bg-white/5 text-white/30">
      <div className="flex flex-col items-center gap-2 text-xs">
        <ImageIcon size={28} strokeWidth={1.25} />
        {label}
      </div>
    </div>
  );
}

/**
 * Builder./Craft. panels scroll HORIZONTALLY while the section stays pinned
 * vertically — verified from the reference bundle (DESIGN_SPEC.md §4): the
 * track translates `x: -N*100vw` across `N*6vw` (mobile) / `N*7vw` (desktop)
 * of scroll distance, and each panel's image gets a subtle 1→1.1/1.15 scale
 * "zoom" tied to its own position within that horizontal timeline.
 */
export default function About() {
  const dividerRef = useScrollReveal();
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const panelRefs = useRef([]);
  const imgRefs = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const panels = panelRefs.current.filter(Boolean);
    const images = imgRefs.current.filter(Boolean);
    const travel = (panels.length - 1) * 100; // vw

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(
        { isDesktop: "(min-width: 1024px)", isMobile: "(max-width: 1023px)" },
        (context) => {
          const { isDesktop } = context.conditions;
          const scrub = isDesktop ? 1 : 0.55;
          const multiplier = isDesktop ? 7 : 6;

          const trackTween = gsap.to(track, {
            x: () => `-${travel}vw`,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              pin: true,
              anticipatePin: isDesktop ? 0 : 1,
              scrub,
              start: "top top",
              // NOT a bug: ScrollTrigger's relative "+=" end offset doesn't
              // convert the "vw" suffix, so this resolves to a flat pixel
              // number (e.g. "+=700"), not 700 viewport-widths. Verified
              // this is genuinely how the reference site behaves too — its
              // live pin distance measured ~700px, not ~10,080px — so it's
              // reproduced as-is rather than "corrected" to true vw pixels.
              end: () => `+=${travel * multiplier}`,
              invalidateOnRefresh: true,
            },
          });

          images.forEach((img) => {
            gsap.fromTo(
              img,
              { scale: 1 },
              {
                scale: isDesktop ? 1.15 : 1.1,
                ease: "none",
                scrollTrigger: {
                  trigger: img.closest(".about-panel"),
                  containerAnimation: trackTween,
                  start: "left right",
                  end: "right left",
                  scrub: isDesktop ? true : 0.45,
                },
              },
            );
          });

          return () => trackTween.scrollTrigger?.kill();
        },
      );

      return () => mm.revert();
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <div id="about">
      {/* Giant "About." section-divider screen — light background */}
      <section
        ref={dividerRef}
        data-nav-theme="light"
        className="flex h-screen flex-col items-center justify-center bg-background text-center"
      >
        <span className="reveal eyebrow text-muted-foreground">{about.eyebrow}</span>
        <h2 className="reveal divider-heading mt-4 text-foreground">{about.heading}</h2>
      </section>

      {/* Horizontal-scroll pinned gallery — Builder. / Craft. */}
      <section ref={sectionRef} data-nav-theme="dark" className="relative h-screen overflow-hidden bg-black text-white">
        <div ref={trackRef} className="flex h-full w-max will-change-transform">
          {about.blocks.map((block, idx) => {
            const image = idx === 0 ? profile.portraitImage : profile.craftImage;
            return (
              <div
                key={block.number}
                ref={(el) => (panelRefs.current[idx] = el)}
                className="about-panel flex h-screen w-screen shrink-0 items-center justify-center px-6 sm:px-10"
              >
                <div className="grid w-full max-w-5xl items-center gap-10 sm:grid-cols-2">
                  <div className={block.imageSide === "right" ? "sm:order-1" : "sm:order-2"}>
                    <div className="flex items-center gap-3 text-xs text-white/40">
                      <span>{block.number}</span>
                      <span className="h-px w-6 bg-white/20" />
                      <span className="tracking-[0.2em]">{block.eyebrow}</span>
                    </div>
                    <h3 className="mt-4 text-5xl font-extrabold tracking-tight sm:text-6xl">
                      {block.heading}
                    </h3>
                    <p className="mt-6 max-w-md text-white/70">{block.body}</p>
                  </div>

                  <div
                    className={`aspect-[4/5] overflow-hidden border border-white/10 ${
                      block.imageSide === "right" ? "sm:order-2" : "sm:order-1"
                    }`}
                  >
                    <div ref={(el) => (imgRefs.current[idx] = el)} className="h-full w-full">
                      {image ? (
                        <img src={image} alt={block.imageAlt} className="h-full w-full object-cover" />
                      ) : (
                        <Placeholder label={block.imageAlt} />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
