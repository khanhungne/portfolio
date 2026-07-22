import { ArrowUpRight } from "lucide-react";
import { FadeUp, Stagger, StaggerItem } from "@/components/common/Animated";
import { T } from "@/components/common/PreferencesProvider";
import { collaborationInterests, modelContent } from "@/data/model";
import { personalInfo } from "@/data/personal";

export function CollaborationSection() {
  return (
    <section id="experience" className="model-collaboration-section section-space bg-model-bg">
      <div className="model-collaboration-glow" aria-hidden="true" />
      <div className="model-collaboration-orbit" aria-hidden="true">
        <span />
      </div>

      <div className="site-container relative">
        <div className="model-collaboration-card">
          <div className="model-collaboration-copy">
            <FadeUp>
              <p className="eyebrow text-model-accent"><T text={modelContent.collaborationEyebrow} /></p>
              <h2 className="model-collaboration-title">
                <T text={modelContent.collaborationHeading} />
              </h2>
              <p className="model-collaboration-description">
                <T text={modelContent.collaborationBody} />
              </p>
              <a
                href={`mailto:${personalInfo.email}?subject=Model%20collaboration`}
                className="model-solid-cta group mt-10 inline-flex min-h-14 items-center gap-3 rounded-full px-6 text-xs font-semibold uppercase tracking-[0.14em] transition-all hover:-translate-y-1 hover:bg-model-accent hover:shadow-xl"
              >
                <T text="Propose a collaboration" />
                <ArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" size={17} />
              </a>
            </FadeUp>
          </div>

          <Stagger className="model-collaboration-list">
            {collaborationInterests.map((interest, index) => (
              <StaggerItem key={interest}>
                <div className="model-collaboration-item group">
                  <span className="model-collaboration-index">0{index + 1}</span>
                  <span className="model-collaboration-interest"><T text={interest} /></span>
                  <ArrowUpRight
                    className="model-collaboration-arrow transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                    aria-hidden="true"
                    size={18}
                  />
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
