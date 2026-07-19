import { ArrowUpRight } from "lucide-react";
import { FadeUp, Stagger, StaggerItem } from "@/components/common/Animated";
import { SectionHeading } from "@/components/common/SectionHeading";
import { collaborationInterests, modelContent } from "@/data/model";
import { personalInfo } from "@/data/personal";
import { T } from "@/components/common/PreferencesProvider";

export function CollaborationSection() {
  return (
    <section id="experience" className="section-space model-paper bg-model-bg">
      <div className="site-container">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">
          <SectionHeading
            eyebrow={modelContent.collaborationEyebrow}
            title={modelContent.collaborationHeading}
            description={modelContent.collaborationBody}
            theme="model"
          />
          <FadeUp className="lg:pt-24">
            <Stagger className="border-t border-black/15">
              {collaborationInterests.map((interest, index) => (
                <StaggerItem key={interest}>
                  <div className="group flex items-center justify-between border-b border-black/15 py-5">
                    <span className="text-lg tracking-[-0.035em]"><T text={interest} /></span>
                    <span className="font-mono text-[0.58rem] text-model-accent">0{index + 1}</span>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
            <a
              href={`mailto:${personalInfo.email}?subject=Model%20collaboration`}
              className="group mt-8 inline-flex min-h-12 items-center gap-3 bg-black px-5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-model-accent"
            >
              <T text="Propose a collaboration" />
              <ArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" size={16} />
            </a>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
