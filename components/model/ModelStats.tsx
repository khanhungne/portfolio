import { SectionHeading } from "@/components/common/SectionHeading";
import { FadeUp, Stagger, StaggerItem } from "@/components/common/Animated";
import { modelContent, modelStats } from "@/data/model";
import { T } from "@/components/common/PreferencesProvider";

export function ModelStats() {
  return (
    <section id="stats" className="section-space border-y border-black/10 bg-model-surface">
      <div className="site-container">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <SectionHeading
            eyebrow={modelContent.statsEyebrow}
            title={modelContent.statsHeading}
            theme="model"
          />
          <FadeUp className="lg:pt-16">
            <Stagger className="model-stats-grid grid grid-cols-2 gap-3 sm:grid-cols-3">
              {modelStats.map((stat, index) => (
                <StaggerItem key={stat.label}>
                  <dl className="model-stat-card min-h-36 rounded-[1.5rem] border border-black/12 bg-model-bg/45 p-5 transition-transform duration-300 hover:-translate-y-1">
                    <dt className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-black/42">
                      {String(index + 1).padStart(2, "0")} · <T text={stat.label} />
                    </dt>
                    <dd className="mt-7 text-sm font-semibold tracking-[-0.02em]">
                      <T text={stat.value} />
                    </dd>
                  </dl>
                </StaggerItem>
              ))}
            </Stagger>
            <p className="mt-5 max-w-lg text-xs leading-5 text-black/45">
              <T text="Unconfirmed measurements remain intentionally unpublished and can be updated in the model data file." />
            </p>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
