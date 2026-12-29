import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { metaFor, SITE_URL } from "../meta";

/**
 * Each page is prerendered with its own head tags, so the first load needs
 * nothing from here. This keeps them right after in-app navigation.
 */
export function useRouteMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const { title, description, path } = metaFor(pathname);
    const set = (selector: string, value: string, attr = "content") =>
      document.querySelector(selector)?.setAttribute(attr, value);

    document.title = title;
    set('meta[name="description"]', description);
    set('meta[property="og:title"]', title);
    set('meta[property="og:description"]', description);
    set('meta[name="robots"]', path ? "index, follow" : "noindex");
    if (path) {
      set('meta[property="og:url"]', SITE_URL + path);
      set('link[rel="canonical"]', SITE_URL + path, "href");
    }
  }, [pathname]);
}
