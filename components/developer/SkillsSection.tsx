import type { CSSProperties } from "react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { FadeUp, Stagger, StaggerItem } from "@/components/common/Animated";
import { developerContent, skillGroups } from "@/data/developer";
import { T } from "@/components/common/PreferencesProvider";
import styles from "./SkillsSection.module.css";

export function SkillsSection() {
  return (
    <section id="skills" className={`developer-flow-section developer-flow-section--skills section-space relative overflow-hidden bg-dev-surface ${styles.section}`}>
      <div className={`${styles.glow} ${styles.glowOne}`} aria-hidden="true" />
      <div className={`${styles.glow} ${styles.glowTwo}`} aria-hidden="true" />
      <div className={`${styles.wordmark} developer-skills-wordmark`} aria-hidden="true">Software Engineer</div>
      <div className="site-container relative">
        <SectionHeading
          title={developerContent.skillsHeading}
          description={developerContent.description}
          theme="developer"
        />
        <FadeUp className="mt-12 sm:mt-16">
          <Stagger className={`${styles.grid} grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5`}>
            {skillGroups.map((group, groupIndex) => (
              <StaggerItem key={group.title} className="h-full">
                <article
                  className={`${styles.card} developer-skill-card group h-full min-h-80 rounded-[2rem] p-6`}
                  style={{ "--skill-delay": `${groupIndex * -0.7}s` } as CSSProperties}
                >
                  <div className="flex items-start justify-between">
                    <h3 className="max-w-[13rem] text-xl font-semibold leading-tight tracking-[-0.03em]">
                      <T text={group.title} />
                    </h3>
                    <span className={`${styles.index} grid size-10 place-items-center rounded-full font-mono text-[0.58rem] text-dev-accent`}>
                      {group.index}
                    </span>
                  </div>
                  <p className={`${styles.description} mt-6 text-sm leading-6 text-white/55`}>
                    <T text={group.description} />
                  </p>
                  <ul className="mt-8 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className={`${styles.pill} rounded-full px-3 py-2 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-white/58`}
                      >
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
