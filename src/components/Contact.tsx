import { profile } from "../data/profile";
import { CopyEmail } from "./CopyEmail";
import { Section } from "./Section";

export function Contact() {
  return (
    <Section id="contact" title="Get in touch" statement="Let’s build something together." heading="above">
      <p className="text-lead -mt-4 max-w-[52ch] text-gray-light sm:-mt-8">
        Open to Data/BI Analyst and junior AI/ML Engineer roles — reach out directly and I&rsquo;ll get back to you.
      </p>
      <div className="mt-10 flex flex-wrap items-center gap-3">
        <a href={`mailto:${profile.email}`} className="button button-primary max-w-full whitespace-normal wrap-anywhere">
          {profile.email}
        </a>
        <CopyEmail />
        <span className="-ml-3 flex basis-full gap-1 sm:ml-0 sm:basis-auto">
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="link tap px-3">
            LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="link tap px-3">
            GitHub
          </a>
        </span>
      </div>
    </Section>
  );
}
