import { Link } from "react-router-dom";
import { profile } from "../data/profile";

const PAGE_LINKS = ["Projects", "Experience", "Skills", "About", "Education"];

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-col gap-x-10 gap-y-4 py-8 text-sm text-gray-light lg:flex-row lg:items-center lg:justify-between">
        <nav aria-label="Footer" className="-mx-3 flex flex-wrap">
          {PAGE_LINKS.map((label) => (
            <Link key={label} to={`/#${label.toLowerCase()}`} className="footer-link tap px-3">
              {label}
            </Link>
          ))}
          <a href={`mailto:${profile.email}`} className="footer-link tap px-3">
            Email
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="footer-link tap px-3">
            LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="footer-link tap px-3">
            GitHub
          </a>
        </nav>
        {/* The year is set at build time, so the browser may briefly disagree. */}
        <p suppressHydrationWarning className="text-gray">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
