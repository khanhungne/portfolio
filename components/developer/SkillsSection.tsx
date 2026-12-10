import { SectionHeading } from "@/components/common/SectionHeading";
import { T } from "@/components/common/PreferencesProvider";
import { developerContent, skillGroups } from "@/data/developer";

export function SkillsSection() {
  return (
    <section id="skills" className="developer-flow-section section-space bg-dev-surface">
      <div className="site-container">
        <SectionHeading
          eyebrow="Software Engineer"
          title={developerContent.skillsHeading}
          description={developerContent.description}
        />
        <div className="mt-10 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <article key={group.title} className="border-t border-white/15 py-6">
              <h3 className="text-xl font-semibold tracking-tight"><T text={group.title} /></h3>
              <p className="mt-4 max-w-prose text-sm leading-7 text-white/75">
                {group.items.join(" · ")}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
