import { ArrowDown, ArrowRight, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FadeUp } from "@/components/common/Animated";
import { modelContent } from "@/data/model";
import { personalInfo } from "@/data/personal";
import { T } from "@/components/common/PreferencesProvider";

export function ModelHero() {
  return (
    <section id="about" className="relative min-h-dvh overflow-hidden pt-[72px]">
      <div className="absolute inset-0 top-[72px]">
        <Image
          src="/images/model/real-13.webp"
          alt="Nguyễn Khánh Hưng in a dark denim look framed by an archival interior"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[66%_38%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-model-bg via-model-bg/96 to-transparent md:via-model-bg/74" />
        <div className="absolute inset-0 bg-gradient-to-t from-model-bg/55 via-transparent to-model-bg/15 md:hidden" />
      </div>

      <div className="site-container relative flex min-h-[calc(100dvh-72px)] items-end pb-10 pt-28 md:items-center md:pb-14 md:pt-14">
        <div className="max-w-[44rem]">
          <FadeUp>
            <p className="eyebrow text-model-accent"><T text={modelContent.eyebrow} /></p>
          </FadeUp>
          <FadeUp delay={0.05}>
            <h1 className="mobile-readable font-editorial mt-6 max-w-[20rem] break-words text-[clamp(3.15rem,13vw,9rem)] font-medium leading-[0.78] tracking-[-0.05em] sm:max-w-[35rem] sm:text-[clamp(4.1rem,9vw,9rem)] md:max-w-[43rem]">
              <T text={modelContent.heading} />
            </h1>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="mobile-readable mt-8 max-w-full break-words text-pretty text-base leading-7 text-black/62 sm:max-w-lg">
              <T text={modelContent.description} />
            </p>
          </FadeUp>
          <FadeUp delay={0.14}>
            <div className="mt-10 grid w-full max-w-[calc(100vw-2.5rem)] gap-3 sm:flex sm:max-w-none sm:flex-wrap">
              <Link
                href="#portfolio"
                className="group inline-flex min-h-12 w-full items-center justify-center gap-3 bg-black px-5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-model-accent sm:w-auto"
              >
                <T text="View portfolio" />
                <ArrowRight className="transition-transform group-hover:translate-x-1" aria-hidden="true" size={16} />
              </Link>
              <a
                href={`mailto:${personalInfo.email}?subject=Model%20collaboration`}
                className="inline-flex min-h-12 w-full items-center justify-center gap-3 border border-black/25 px-5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors hover:border-model-accent hover:text-model-accent sm:w-auto"
              >
                <T text="Booking contact" />
                <Mail aria-hidden="true" size={16} />
              </a>
            </div>
          </FadeUp>
        </div>

        <div className="absolute bottom-5 right-[var(--page-gutter)] hidden items-center gap-3 md:flex">
          <span className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-black/42">
            <T text="Scroll to view" />
          </span>
          <ArrowDown aria-hidden="true" size={14} className="text-model-accent" />
        </div>
      </div>
      <div className="absolute right-4 top-24 hidden [writing-mode:vertical-rl] md:block">
        <p className="font-mono text-[0.56rem] uppercase tracking-[0.2em] text-black/35">
          <T text="Vietnam · Open for collaboration · 2026" />
        </p>
      </div>
    </section>
  );
}
