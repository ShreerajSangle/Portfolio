import { Link } from "react-router-dom";
import { profile } from "../data/profile";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="hero">
      <div className="wrap pt-36 pb-16 sm:pt-44 sm:pb-24">
        <h1 id="hero-title" className="text-hero max-w-[17ch]">
          Hey, I&rsquo;m building at the intersection of{" "}
          <span className="text-orange">AI, data &amp;&nbsp;product.</span>
        </h1>

        <div className="settle">
          <p className="text-lead mt-8 max-w-[52ch] text-gray-light">{profile.tagline}</p>
          <p className="mt-4 text-gray-light">{profile.location}. Open to Data/BI &amp; AI/ML roles.</p>

          <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-3">
            <Link to="/#projects" className="button button-primary">
              View my work
            </Link>
            <a href={`mailto:${profile.email}`} className="button button-secondary">
              Email me
            </a>
            <span className="-ml-3 flex basis-full gap-1 sm:ml-0 sm:basis-auto">
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="link tap px-3">
                LinkedIn
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer" className="link tap px-3">
                GitHub
              </a>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
