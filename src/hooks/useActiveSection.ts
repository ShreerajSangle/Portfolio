import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

/** The id of the section crossing the upper middle of the screen, if any. */
export function useActiveSection() {
  const { pathname } = useLocation();
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (pathname !== "/") return;
    const inView = new Set<string>();
    const sections = [...document.querySelectorAll("main section[id]")];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) inView.add(e.target.id);
          else inView.delete(e.target.id);
        }
        setActive(sections.find((s) => inView.has(s.id))?.id ?? null);
      },
      { rootMargin: "-35% 0px -64% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => {
      observer.disconnect();
      setActive(null);
    };
  }, [pathname]);

  return active;
}
