import { useEffect, useState } from "react";

/**
 * Live local-time string for the given IANA timezone, e.g. "11:52 AM".
 * Mirrors the fixed-nav-pill clock on lyhour.dev (see DESIGN_SPEC.md §3).
 */
export function useClock(timeZone) {
  const [time, setTime] = useState(() => format(timeZone));

  useEffect(() => {
    const id = setInterval(() => setTime(format(timeZone)), 1000 * 30);
    return () => clearInterval(id);
  }, [timeZone]);

  return time;
}

function format(timeZone) {
  try {
    return new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZone,
    }).format(new Date());
  } catch {
    return new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(new Date());
  }
}
