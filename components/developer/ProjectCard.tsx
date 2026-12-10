"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, ChartNoAxesColumn, Expand, MonitorSmartphone, NotebookPen, PanelsTopLeft } from "lucide-react";
import type { Project } from "@/data/projects";
import { ProjectVisual } from "./ProjectVisual";
import { usePreferences } from "@/components/common/PreferencesProvider";
import styles from "./ProjectsSection.module.css";

const icons = { banking: ChartNoAxesColumn, crm: PanelsTopLeft, landing: MonitorSmartphone, blog: NotebookPen };

export function ProjectCard({ project }: { project: Project }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { translate } = usePreferences();
  const Icon = icons[project.visual];

  return (
    <article className={styles.card}>
      <button type="button" className={styles.art} aria-haspopup="dialog"
        aria-label={`${translate("Enlarge illustration")}: ${project.title}`}
        onClick={() => dialog.current?.showModal()}>
        <ProjectVisual project={project} />
        <Expand size={18} className={styles.expand} aria-hidden="true" />
      </button>
      <div className={styles.copy}>
        <div className={styles.meta}><span>{translate(project.role)}</span><span>{project.period}</span></div>
        <h3><Link href={`/developer/projects/${project.slug}`}>{project.title}<ArrowUpRight size={18} aria-hidden="true" /></Link></h3>
        <p>{translate(project.contribution)}</p>
        <p className={styles.outcome} data-visual={project.visual}><Icon size={20} aria-hidden="true" />{translate(project.outcome)}</p>
        <p className={styles.stack}>{project.stack.join(" · ")}</p>
      </div>
      <dialog ref={dialog} aria-label={project.title} className={styles.dialog}>
        <header><strong>{project.title}</strong><button type="button" onClick={() => dialog.current?.close()}>{translate("Close")} ×</button></header>
        <ProjectVisual project={project} />
        <p>{translate("Product illustration · Sample data")}</p>
      </dialog>
    </article>
  );
}
