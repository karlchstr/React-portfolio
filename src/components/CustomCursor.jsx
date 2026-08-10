import { useEffect, useRef } from "react";

/**
 * Small dot that follows the pointer, with `cursor-none` applied to <html>
 * on hover-capable devices. Matches the reference site's cursor treatment —
 * see DESIGN_SPEC.md §2.3. Delete this component (and its import in App.jsx)
 * if you'd rather keep the default system cursor.
 */
export default function CustomCursor() {
  const dotRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;

    document.documentElement.classList.add("cursor-none");
    const move = (e) => {
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      }
    };
    window.addEventListener("mousemove", move);

    return () => {
      document.documentElement.classList.remove("cursor-none");
      window.removeEventListener("mousemove", move);
    };
  }, []);

  return <div ref={dotRef} className="cursor-dot" aria-hidden="true" />;
}
