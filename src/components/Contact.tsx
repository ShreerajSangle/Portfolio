import { interests, profile } from "../data/profile";
import { CopyEmail } from "./CopyEmail";
import { Section } from "./Section";
import { TermList } from "./TermList";

export function Contact() {
  return (
    <Section id="contact" title="Contact" statement="Let’s build something together." heading="above">
      <p className="text-lead -mt-4 max-w-[60ch] text-gray-light sm:-mt-6">{profile.goal}</p>
      <p className="mt-4">Reach out directly and I&rsquo;ll get back to you.</p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <a href={`mailto:${profile.email}`} className="button button-primary wrap-anywhere">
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

      <h3 className="mt-8 text-sm text-gray">Also into</h3>
      <TermList items={interests} className="mt-1 text-gray-light" />
    </Section>
  );
}
