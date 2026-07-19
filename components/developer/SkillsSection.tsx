import { SectionHeading } from "@/components/common/SectionHeading";
import { FadeUp, Stagger, StaggerItem } from "@/components/common/Animated";
import { developerContent, skillGroups } from "@/data/developer";
import { T } from "@/components/common/PreferencesProvider";

export function SkillsSection() {
  return (
    <section id="skills" className="section-space relative border-b border-white/10 bg-dev-surface">
      <div className="site-container">
        <SectionHeading
          eyebrow={developerContent.skillsEyebrow}
          title={developerContent.skillsHeading}
          theme="developer"
        />
        <FadeUp className="mt-16">
          <Stagger className="grid border-l border-t border-white/10 sm:grid-cols-2 xl:grid-cols-5">
            {skillGroups.map((group) => (
              <StaggerItem key={group.title} className="h-full">
                <article className="group h-full min-h-72 border-b border-r border-white/10 p-6 transition-colors hover:bg-white/[0.035]">
                  <div className="flex items-start justify-between">
                    <h3 className="max-w-[10rem] text-lg font-semibold tracking-[-0.035em]">
                      <T text={group.title} />
                    </h3>
                    <span className="font-mono text-[0.58rem] text-dev-accent">{group.index}</span>
                  </div>
                  <ul className="mt-10 space-y-3">
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="flex items-center gap-2 font-mono text-[0.67rem] uppercase tracking-[0.08em] text-white/54 transition-colors group-hover:text-white/72"
                      >
                        <span className="h-px w-3 bg-dev-accent/55" aria-hidden="true" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </FadeUp>
      </div>
    </section>
  );
}
