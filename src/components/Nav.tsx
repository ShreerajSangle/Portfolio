import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useActiveSection } from "../hooks/useActiveSection";
import { Icon } from "./Icon";

const LINKS = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
];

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

  // Education sits under About in the menu; a case study belongs to Projects.
  const active = pathname.startsWith("/projects/") ? "projects" : section === "education" ? "about" : section;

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
            {LINKS.map((l) => (
              <Link
                key={l.id}
                to={`/#${l.id}`}
                aria-current={active === l.id ? "true" : undefined}
                className="nav-link tap px-3 text-sm"
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/#contact"
              aria-current={active === "contact" ? "true" : undefined}
              className="button button-secondary ml-3 px-5 text-sm"
            >
              Contact
            </Link>
          </nav>

          <button
            type="button"
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-expanded={open}
            onClick={() => {
              dialog.current?.showModal();
              setOpen(true);
            }}
            className="tap -mr-3 w-11 justify-center md:hidden"
          >
            <Icon name="menu" className="size-6" />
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
            {[...LINKS, { id: "contact", label: "Contact" }].map((l) => (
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
