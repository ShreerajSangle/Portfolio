import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType, type Location } from "react-router-dom";

const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * One place that decides where the page sits after a navigation:
 * Back and Forward return to where you were, a section link goes to that
 * section, and a new page starts at the top. Focus moves with it, so keyboard
 * and screen-reader users land in the same spot.
 */
export function useScrollManager() {
  const location = useLocation();
  const type = useNavigationType();
  const positions = useRef(new Map<string, number>());
  const current = useRef<Location | null>(null);

  useEffect(() => {
    // The browser restores scroll itself on reload and when leaving the site;
    // in between, it would move the old page before the new one has rendered.
    const manual = () => {
      history.scrollRestoration = "manual";
    };
    const auto = () => {
      history.scrollRestoration = "auto";
    };
    const remember = () => {
      if (current.current) positions.current.set(current.current.key, window.scrollY);
    };
    manual();
    window.addEventListener("scroll", remember, { passive: true });
    window.addEventListener("pagehide", auto);
    window.addEventListener("pageshow", manual);
    return () => {
      auto();
      window.removeEventListener("scroll", remember);
      window.removeEventListener("pagehide", auto);
      window.removeEventListener("pageshow", manual);
    };
  }, []);

  useIsomorphicLayoutEffect(() => {
    const previous = current.current;
    current.current = location;
    // On the first render the browser has already placed the page.
    if (!previous || previous === location) return;

    const samePage = previous.pathname === location.pathname;

    if (type === "POP") {
      window.scrollTo({ top: positions.current.get(location.key) ?? 0, behavior: "instant" });
      return;
    }

    // Glide within a page; arrive at once on a new one.
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior = samePage && !calm ? "smooth" : "instant";

    const section = location.hash ? document.getElementById(location.hash.slice(1)) : null;
    if (section) {
      section.scrollIntoView({ behavior });
      // A role is a disclosure: its summary is the part that takes focus.
      (section.querySelector<HTMLElement>(":scope > summary") ?? section).focus({ preventScroll: true });
      return;
    }

    window.scrollTo({ top: 0, behavior });
    document.getElementById("main")?.focus({ preventScroll: true });
  }, [location, type]);
}
