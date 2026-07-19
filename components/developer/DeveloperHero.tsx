import { ArrowDown, ArrowRight, Download } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FadeUp, LineReveal, Stagger, StaggerItem } from "@/components/common/Animated";
import { T } from "@/components/common/PreferencesProvider";
import { developerContent } from "@/data/developer";
import { personalInfo } from "@/data/personal";

export function DeveloperHero() {
  return (
    <section id="about" className="relative min-h-dvh overflow-hidden pt-[72px]">
      <div className="dev-grid absolute inset-0 opacity-55" aria-hidden="true" />
      <div className="dev-noise absolute inset-0" aria-hidden="true" />
      <div className="site-container relative grid min-h-[calc(100dvh-72px)] items-stretch lg:grid-cols-[0.94fr_1.06fr]">
        <div className="flex flex-col justify-center py-20 lg:pr-[8%]">
          <FadeUp>
            <p className="eyebrow text-dev-accent"><T text={developerContent.eyebrow} /></p>
          </FadeUp>
          <FadeUp delay={0.06}>
            <h1 className="mobile-readable mt-7 max-w-[22rem] text-[clamp(2.8rem,6.8vw,7.4rem)] font-semibold leading-[0.88] tracking-[-0.07em] sm:max-w-[34rem] lg:max-w-3xl">
              <T text={developerContent.heading} />
            </h1>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="mobile-readable mt-8 max-w-full break-words text-pretty text-base leading-7 text-white/60 sm:max-w-[38rem]">
              <T text={developerContent.description} />
            </p>
          </FadeUp>
          <FadeUp delay={0.14}>
            <div className="mt-10 grid w-full max-w-[calc(100vw-2.5rem)] gap-3 sm:flex sm:max-w-none sm:flex-wrap">
              <Link
                href="#projects"
                className="group inline-flex min-h-12 w-full items-center justify-center gap-3 bg-dev-accent px-5 text-xs font-semibold uppercase tracking-[0.14em] text-black transition-colors hover:bg-white sm:w-auto"
              >
                <T text="View projects" />
                <ArrowRight className="transition-transform group-hover:translate-x-1" aria-hidden="true" size={16} />
              </Link>
              <a
                href={personalInfo.cvPath}
                download
                className="inline-flex min-h-12 w-full items-center justify-center gap-3 border border-white/25 px-5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors hover:border-white sm:w-auto"
              >
                <T text="Download CV" />
                <Download aria-hidden="true" size={16} />
              </a>
            </div>
          </FadeUp>
          <Stagger className="mt-12 grid gap-2 sm:grid-cols-3">
            {developerContent.availability.map((item, index) => (
              <StaggerItem key={item}>
                <div className="flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.13em] text-white/45">
                  <span className={index === 1 ? "size-1.5 bg-dev-accent" : "size-1.5 border border-white/40"} />
                  <T text={item} />
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        <div className="theme-static-dark relative min-h-[32rem] border-x border-white/10 lg:min-h-full">
          <Image
            src="/images/model/real-21.webp"
            alt="Nguyễn Khánh Hưng standing in a dark denim look"
            fill
            priority
            sizes="(min-width: 1024px) 54vw, 100vw"
            className="object-cover object-[50%_40%] grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10" />
          <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between font-mono text-[0.58rem] uppercase tracking-[0.15em] text-white/60">
            <span><T text="Backend / Full-stack" /></span>
            <span><T text="Frame 01" /></span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-5 left-[var(--page-gutter)] hidden items-center gap-3 lg:flex">
        <ArrowDown aria-hidden="true" size={14} className="text-dev-accent" />
        <span className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-white/40">
          <T text="Scroll to inspect" />
        </span>
      </div>
      <LineReveal className="absolute bottom-0 left-0 text-white/12" />
    </section>
  );
}
