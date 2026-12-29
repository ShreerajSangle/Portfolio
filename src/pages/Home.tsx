import { Contact } from "../components/Contact";
import { Education } from "../components/Education";
import { Experience } from "../components/Experience";
import { Hero } from "../components/Hero";
import { Projects } from "../components/Projects";
import { QuickFacts } from "../components/QuickFacts";
import { Skills } from "../components/Skills";

export function Home() {
  return (
    <>
      <Hero />
      <QuickFacts />
      <Experience />
      <Skills />
      <Projects />
      <Education />
      <Contact />
    </>
  );
}
