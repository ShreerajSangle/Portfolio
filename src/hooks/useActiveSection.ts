import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

/** The id of the section crossing the upper middle of the screen, if any. At the
 * very end of the page it is the last one, however short that section is. */
export function useActiveSection() {
  const { pathname } = useLocation();
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (pathname !== "/") return;
    const inView = new Set<string>();
    const sections = [...document.querySelectorAll("main section[id]")];
    const update = () => {
      const atEnd = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8;
      setActive((atEnd ? sections.at(-1) : sections.find((s) => inView.has(s.id)))?.id ?? null);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) inView.add(e.target.id);
          else inView.delete(e.target.id);
        }
        update();
      },
      { rootMargin: "-35% 0px -64% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      observer.disconnect();
      setActive(null);
    };
  }, [pathname]);

  return active;
}
