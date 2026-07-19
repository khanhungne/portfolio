import { ArrowUpRight, LockKeyhole } from "lucide-react";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { ProjectVisual } from "@/components/developer/ProjectVisual";
import { T } from "@/components/common/PreferencesProvider";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group border-t border-white/15 py-8 md:grid md:grid-cols-[minmax(0,1.05fr)_minmax(20rem,0.95fr)] md:gap-10 lg:gap-16">
      <Link
        href={`/developer/projects/${project.slug}`}
        className="relative block min-h-72 overflow-hidden focus-visible:outline-dev-accent"
        aria-label={`View ${project.title} case study`}
      >
        <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.025]">
          <ProjectVisual type={project.visual} />
        </div>
        <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-dev-accent transition-transform duration-500 group-hover:scale-x-100" />
      </Link>

      <div className="flex flex-col pt-7 md:pt-0">
        <div className="flex items-center justify-between gap-4">
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.15em] text-dev-accent">
            {project.index} · <T text={project.category} />
          </p>
          {project.private ? (
            <span className="inline-flex items-center gap-1.5 border border-white/15 px-2 py-1 font-mono text-[0.52rem] uppercase tracking-wider text-white/55">
              <LockKeyhole aria-hidden="true" size={11} /> <T text="Private enterprise project" />
            </span>
          ) : null}
        </div>
        <h3 className="mt-6 text-balance text-[clamp(2rem,4vw,4rem)] font-semibold leading-[0.95] tracking-[-0.055em]">
          {project.title}
        </h3>
        <p className="mt-5 max-w-xl text-sm leading-6 text-white/58">
          <T text={project.description} />
        </p>
        <ul className="mt-7 flex flex-wrap gap-x-3 gap-y-2">
          {project.stack.map((item) => (
            <li key={item} className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-white/42">
              {item}
            </li>
          ))}
        </ul>
        <Link
          href={`/developer/projects/${project.slug}`}
          className="mt-8 inline-flex min-h-11 w-fit items-center gap-2 border-b border-dev-accent text-xs font-semibold uppercase tracking-[0.13em] text-dev-accent"
        >
          <T text="View case study" />
          <ArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" size={15} />
        </Link>
      </div>
    </article>
  );
}
