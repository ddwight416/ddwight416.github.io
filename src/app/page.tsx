import resumeData from "./resume.json";
import type { Resume } from "@/types/resume";
import Nav from "./components/Nav";
import Header from "./components/Header";
import Section from "./components/Section";
import EducationList from "./components/Education";
import Honors from "./components/Honors";
import Skills from "./components/Skills";
import Footer from "./components/Footer";
import Experience from "./components/Experience";
import Projects from "./components/Projects";

const resume = resumeData as Resume;

export default function Home() {
  const { name, tagline, about, headshot, contact, education, honors_and_awards, skills, leadership_and_experience, projects } = resume;

  return (
    <div className="layout">
      <aside className="sidebar">
        <Header name={name} headshot={headshot} tagline={tagline} {...contact} />
        <Nav context="home" />
      </aside>

      <main className="content">
        <Section title="About">
          <p className="about">{about}</p>
        </Section>

        <Section title="Education">
          <EducationList education={education} />
          <h3 className="subhead">Honors and awards</h3>
          <Honors honors={honors_and_awards} />
        </Section>

        <Section title="Experience">
          <Experience experience={leadership_and_experience} />
        </Section>

        <Section title="Projects">
          <Projects project={projects} />
        </Section>

        <Section title="Skills">
          <Skills skills={skills} />
        </Section>

        <Footer name={name} linkedin={contact.linkedin} github={contact.github} />
      </main>
    </div>
  );
}
