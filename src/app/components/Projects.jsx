import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import ProjectCard from "./ProjectCard";
import { projects } from "../data/projects";
import { site } from "../data/site";

export default function Projects() {
  return (
    <section id="projects" className="section section-tint">
      <div className="shell">
        <SectionHeader
          eyebrow="Projects"
          title="Things I've"
          accent="built"
          description="Personal projects I built end to end. Open View details on a card for the full story and the tech behind it."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.id} delay={i * 0.08} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        {site.github && (
          <Reveal delay={0.1}>
            <p className="mt-8 text-sm text-muted">
              More on{" "}
              <a href={site.github} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent hover:underline">
                GitHub
              </a>
              .
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
