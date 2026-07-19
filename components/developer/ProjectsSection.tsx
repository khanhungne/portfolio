import { SectionHeading } from "@/components/common/SectionHeading";
import { FadeUp } from "@/components/common/Animated";
import { ProjectCard } from "@/components/developer/ProjectCard";
import { developerContent } from "@/data/developer";
import { projects } from "@/data/projects";

export function ProjectsSection() {
  return (
    <section id="projects" className="section-space border-b border-white/10 bg-dev-bg">
      <div className="site-container">
        <SectionHeading
          eyebrow={developerContent.projectsEyebrow}
          title={developerContent.projectsHeading}
          theme="developer"
        />
        <div className="mt-20">
          {projects.map((project) => (
            <FadeUp key={project.slug}>
              <ProjectCard project={project} />
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
