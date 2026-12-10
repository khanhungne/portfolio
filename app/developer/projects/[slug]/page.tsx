import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, LockKeyhole } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/common/Footer";
import { PreferenceControls } from "@/components/common/PreferenceControls";
import { T } from "@/components/common/PreferencesProvider";
import { ProjectVisual } from "@/components/developer/ProjectVisual";
import { getProjectBySlug, projects } from "@/data/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) return {};

  return {
    title: `${project.title} — Nguyễn Khánh Hưng`,
    description: project.description,
    alternates: { canonical: `/developer/projects/${project.slug}` },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <div className="min-h-dvh bg-dev-bg text-white">
      <header className="border-b border-white/10">
        <div className="site-container flex h-[72px] items-center justify-between gap-4">
          <Link
            href="/developer#projects"
            className="inline-flex min-h-11 items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-white/70 hover:text-dev-accent"
          >
            <ArrowLeft aria-hidden="true" size={16} />
            <T text="Back to projects" />
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/model"
              className="hidden font-mono text-[0.6rem] uppercase tracking-[0.15em] text-white/50 hover:text-model-accent sm:block"
            >
              <T text="View model portfolio" />
            </Link>
            <PreferenceControls compact />
          </div>
        </div>
      </header>

      <main id="main-content">
        <section className="project-case-hero site-container pb-16 pt-20 md:pb-24 md:pt-28">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <p className="eyebrow text-dev-accent">
                <T text="Case study" /> · {project.index}
              </p>
              <h1 className="project-case-title mt-7 max-w-5xl text-balance text-[clamp(3.4rem,8vw,8rem)] font-semibold leading-[0.86] tracking-[-0.075em]">
                {project.title}
              </h1>
            </div>
            <div className="border-t border-white/15 pt-6 lg:mb-2">
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.15em] text-white/40">
                <T text="Category / Role" />
              </p>
              <p className="mt-3 text-lg tracking-[-0.03em]"><T text={project.category} /></p>
              <p className="mt-1 text-sm text-white/50"><T text={project.role} /> · {project.period}</p>
            </div>
          </div>
        </section>

        <section className="project-case-visual site-container">
          <ProjectVisual project={project} />
        </section>

        <section className="project-case-content section-space site-container">
          <div className="grid gap-14 border-t border-white/15 pt-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
            <div>
              <p className="eyebrow text-dev-accent"><T text="Overview" /></p>
              <p className="mt-7 text-pretty text-lg leading-8 text-white/65">
                <T text={project.description} />
              </p>
              {project.private ? (
                <div className="mt-8 border border-white/15 p-5">
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em]">
                    <LockKeyhole aria-hidden="true" size={14} />
                    <T text="Private enterprise project" />
                  </p>
                  <p className="mt-2 text-sm text-white/48">
                    <T text={project.confidentialityNote ?? ""} />
                  </p>
                </div>
              ) : null}
            </div>

            <div>
              <p className="eyebrow text-dev-accent"><T text="Selected contribution" /></p>
              <ol className="mt-7">
                {project.highlights.map((highlight, index) => (
                  <li
                    key={highlight}
                    className="grid grid-cols-[2.5rem_1fr] gap-4 border-t border-white/12 py-5 text-sm leading-6 text-white/65"
                  >
                    <span className="font-mono text-[0.6rem] text-dev-accent">0{index + 1}</span>
                    <T text={highlight} />
                  </li>
                ))}
              </ol>
              <div className="mt-10">
                <p className="eyebrow text-white/35"><T text="Stack" /></p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <li
                      key={item}
                      className="border border-white/15 px-3 py-2 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-white/62"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <Link
            href={`/developer/projects/${nextProject.slug}`}
            className="project-case-next group mt-28 flex items-end justify-between gap-6 border-y border-white/15 py-8"
          >
            <span>
              <span className="eyebrow text-white/35"><T text="Next case study" /></span>
              <span className="mt-3 block text-[clamp(1.8rem,4vw,4rem)] font-semibold tracking-[-0.055em]">
                {nextProject.title}
              </span>
            </span>
            <ArrowRight
              aria-hidden="true"
              className="mb-2 shrink-0 text-dev-accent transition-transform group-hover:translate-x-2"
              size={28}
            />
          </Link>
        </section>
      </main>
      <Footer theme="developer" />
    </div>
  );
}
