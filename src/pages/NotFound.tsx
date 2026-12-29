import { Link } from "react-router-dom";

export function NotFound() {
  return (
    <section aria-labelledby="not-found-title" className="hero flex min-h-[calc(100svh-9rem)] items-center">
      <div className="wrap py-28">
        <h1 id="not-found-title" className="text-hero max-w-[14ch]">
          <span className="text-orange">404.</span> That page doesn&rsquo;t exist.
        </h1>
        <p className="text-lead mt-8 max-w-[52ch] text-gray-light">
          The link you followed didn&rsquo;t resolve to anything here — it may be out of date or mistyped.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Link to="/" className="button button-primary">
            Go to the homepage
          </Link>
          <Link to="/#projects" className="button button-secondary">
            See my projects
          </Link>
        </div>
      </div>
    </section>
  );
}
