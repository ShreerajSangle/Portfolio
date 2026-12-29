import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { projects } from "../data/profile";
import { useActiveSection } from "../hooks/useActiveSection";
import { sections } from "../nav";
import { Icon } from "./Icon";

function Wordmark({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="Shreeraj Sangle, home"
      className="tap -ml-2 px-2 text-lg font-semibold tracking-tight"
    >
      Shreeraj<span className="text-orange">.</span>
    </Link>
  );
}

export function Nav() {
  const { pathname, key } = useLocation();
  const section = useActiveSection();
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  // A case study belongs to Projects.
  const inProject = projects.some((p) => pathname.startsWith(`/projects/${p.slug}`));
  const active = inProject ? "projects" : section;
  const current = sections.find((s) => s.id === active)?.label;

  const close = () => dialog.current?.close();

  // Any navigation closes the menu, the browser's Back button included.
  useEffect(() => close(), [key]);

  // The menu only exists on small screens, so rotating or resizing past the
  // breakpoint must not leave the page locked behind it.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 48rem)");
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  return (
    <>
      <header className="site-header">
        <div className="wrap flex h-16 items-center justify-between">
          <Wordmark />

          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {sections.map((l) => (
              <Link
                key={l.id}
                to={`/#${l.id}`}
                aria-current={active === l.id ? "true" : undefined}
                className="nav-link"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            aria-label={current ? `${current}, open menu` : "Open menu"}
            aria-haspopup="dialog"
            aria-expanded={open}
            onClick={() => {
              dialog.current?.showModal();
              setOpen(true);
            }}
            className="menu-button md:hidden"
          >
            {current ?? "Menu"}
            <Icon name="menu" />
          </button>
        </div>
      </header>

      {/* A native modal dialog: the browser keeps focus inside, closes it on
          Escape, and returns focus to the menu button. */}
      <dialog ref={dialog} aria-label="Menu" onClose={() => setOpen(false)} className="menu">
        <div className="wrap flex h-16 items-center justify-between">
          <Wordmark onClick={close} />
          <button type="button" aria-label="Close menu" onClick={close} className="tap -mr-3 w-11 justify-center">
            <Icon name="close" className="size-6" />
          </button>
        </div>
        <nav aria-label="Main" className="wrap pt-4 pb-10">
          <ul className="divide-y divide-line">
            {sections.map((l) => (
              <li key={l.id}>
                <Link
                  to={`/#${l.id}`}
                  onClick={close}
                  aria-current={active === l.id ? "true" : undefined}
                  className="menu-link"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </>
  );
}
