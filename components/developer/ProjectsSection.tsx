"use client";

import { ProjectCard } from "@/components/developer/ProjectCard";
import { usePreferences } from "@/components/common/PreferencesProvider";
import { projects } from "@/data/projects";
import styles from "./ProjectsSection.module.css";

export function ProjectsSection() {
  const { translate } = usePreferences();
  return (
    <section id="projects" aria-labelledby="projects-title" className={styles.section}>
      <div className="site-container">
        <h2 id="projects-title" className={styles.heading}>{translate("Selected projects")}</h2>
        <p className={styles.intro}>{translate("I work across C# services, SQL data and React interfaces. Here’s what I built on each project.")}</p>
        <div className={styles.grid}>
          {projects.map((project) => <ProjectCard key={project.slug} project={project} />)}
        </div>
      </div>
    </section>
  );
}
