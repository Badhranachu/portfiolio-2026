import AnimatedSection from "./AnimatedSection";
import SectionHeading from "./SectionHeading";
import ProjectCard from "./ProjectCard";
import OtherProjectCard from "./OtherProjectCard";
import projects from "../data/projects";
import otherProjects from "../data/otherProjects";

export default function Projects() {
  return (
    <AnimatedSection id="projects" className="mx-auto max-w-6xl px-6 py-24 lg:px-8">
      <SectionHeading
        eyebrow="Flagship Projects"
        title="Things I've built"
        description="A closer look at the projects I've led end to end — from architecture to deployment."
      />

      <div className="flex flex-col gap-10">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} reverse={index % 2 === 1} index={index} />
        ))}
      </div>

      <div className="mt-24">
        <SectionHeading eyebrow="Other Projects" title="More things I've worked on" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {otherProjects.map((project, index) => (
            <OtherProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
