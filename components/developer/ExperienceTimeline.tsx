import { SectionHeading } from "@/components/common/SectionHeading";
import { FadeUp } from "@/components/common/Animated";
import { developerContent } from "@/data/developer";
import { experience } from "@/data/experience";
import { T } from "@/components/common/PreferencesProvider";

export function ExperienceTimeline() {
  return (
    <section id="experience" className="section-space dev-grid border-b border-white/10 bg-dev-surface">
      <div className="site-container">
        <SectionHeading
          eyebrow={developerContent.experienceEyebrow}
          title={developerContent.experienceHeading}
          theme="developer"
        />
        <div className="mt-20 lg:ml-[20%]">
          {experience.map((item, index) => (
            <FadeUp key={`${item.role}-${item.time}`}>
              <article className="relative grid border-t border-white/15 py-9 md:grid-cols-[10rem_1fr_1.2fr] md:gap-8">
                <span className="absolute -left-[5px] top-10 size-[9px] border border-dev-accent bg-dev-surface" aria-hidden="true" />
                <p className="font-mono text-[0.62rem] uppercase tracking-[0.13em] text-dev-accent">
                  {item.time}
                </p>
                <div className="mt-5 md:mt-0">
                  <p className="font-mono text-[0.55rem] uppercase tracking-[0.15em] text-white/35">
                    <T text={item.type} /> · 0{index + 1}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-[-0.045em]">
                    <T text={item.role} />
                  </h3>
                  <p className="mt-2 text-sm text-white/52">{item.company}</p>
                </div>
                {item.content.length ? (
                  <ul className="mt-7 space-y-2 md:mt-0">
                    {item.content.map((line) => (
                      <li key={line} className="flex gap-3 text-sm leading-6 text-white/55">
                        <span className="mt-[0.7rem] h-px w-4 shrink-0 bg-dev-accent/65" aria-hidden="true" />
                        <T text={line} />
                      </li>
                    ))}
                  </ul>
                ) : null}
              </article>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
