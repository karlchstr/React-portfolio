import { useEffect, useState } from "react";
import { preloader } from "../data/content.js";

const SLOT_MS = 1000; // time each word is shown
const CURTAIN_MS = 850; // curtain-wipe duration, matches DESIGN_SPEC.md §4

/**
 * First-load splash: cycles the greeting word(s), fills a loading bar over
 * the same total duration, then wipes away as a two-panel curtain — timing
 * verified from the reference site's GSAP timeline (DESIGN_SPEC.md §4).
 * Purely first-impression; safe to delete (and its import in App.jsx) if
 * you'd rather skip straight to the hero.
 */
export default function Preloader() {
  const words = preloader.words.length ? preloader.words : ["Welcome"];
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [barDone, setBarDone] = useState(false);
  const [closing, setClosing] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const showRaf = requestAnimationFrame(() => setVisible(true));
    const barTimer = setTimeout(() => setBarDone(true), 50);

    let cancelled = false;
    let timer;
    function advance(i) {
      timer = setTimeout(() => {
        if (cancelled) return;
        if (i + 1 < words.length) {
          setVisible(false);
          timer = setTimeout(() => {
            if (cancelled) return;
            setIndex(i + 1);
            setVisible(true);
            advance(i + 1);
          }, 200);
        } else {
          timer = setTimeout(() => !cancelled && setClosing(true), 400);
        }
      }, SLOT_MS - 200);
    }
    advance(0);

    return () => {
      cancelled = true;
      clearTimeout(timer);
      clearTimeout(barTimer);
      cancelAnimationFrame(showRaf);
    };
  }, [words.length]);

  useEffect(() => {
    if (!closing) return;
    const t = setTimeout(() => {
      setDone(true);
      document.body.style.overflow = "";
    }, CURTAIN_MS + 250);
    return () => clearTimeout(t);
  }, [closing]);

  if (done) return null;

  return (
    <div className="fixed inset-0 z-[500] flex items-center justify-center bg-black" aria-hidden="true">
      <div
        className="absolute inset-x-0 top-0 h-1/2 bg-black ease-[cubic-bezier(0.65,0,0.35,1)] transition-transform"
        style={{
          transitionDuration: `${CURTAIN_MS}ms`,
          transform: closing ? "translateY(-100%)" : "translateY(0)",
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-1/2 bg-black ease-[cubic-bezier(0.65,0,0.35,1)] transition-transform"
        style={{
          transitionDuration: `${CURTAIN_MS}ms`,
          transform: closing ? "translateY(100%)" : "translateY(0)",
        }}
      />

      <div
        className="relative z-10 flex flex-col items-center gap-6 transition-opacity duration-300"
        style={{ opacity: closing ? 0 : 1 }}
      >
        <span
          className="text-lg tracking-[0.3em] text-white/80 uppercase transition-all duration-200"
          style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(6px)" }}
        >
          {words[index]}
        </span>
        <div className="h-px w-40 overflow-hidden bg-white/15">
          <div
            className="h-full bg-white ease-[cubic-bezier(0.65,0,0.35,1)] transition-[width]"
            style={{ width: barDone ? "100%" : "0%", transitionDuration: `${words.length * SLOT_MS}ms` }}
          />
        </div>
      </div>
    </div>
  );
}
