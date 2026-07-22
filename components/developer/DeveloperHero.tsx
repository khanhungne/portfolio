import { ArrowDown, ArrowRight, Boxes, Braces, Code2, Database, Download } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FadeUp } from "@/components/common/Animated";
import { T } from "@/components/common/PreferencesProvider";
import { developerContent } from "@/data/developer";
import { personalInfo } from "@/data/personal";

export function DeveloperHero() {
  return (
    <section id="about" className="developer-hero relative min-h-dvh overflow-hidden pt-16 lg:pt-[72px]">
      <div className="developer-hero-wash developer-hero-wash--rose" aria-hidden="true" />
      <div className="developer-hero-wash developer-hero-wash--mint" aria-hidden="true" />

      <div className="site-container relative flex min-h-[calc(100dvh-64px)] flex-col py-8 lg:min-h-[calc(100dvh-72px)] lg:py-5">
        <div className="developer-profile-stage relative flex flex-1 items-center justify-center py-8 lg:py-4">
          <div className="developer-hero-plus" aria-hidden="true">+</div>
          <div className="developer-floating-icons" aria-hidden="true">
            <span className="developer-floating-icon"><Braces size={15} /></span>
            <span className="developer-floating-icon"><Database size={14} /></span>
            <span className="developer-floating-icon"><Code2 size={15} /></span>
            <span className="developer-floating-icon"><Boxes size={14} /></span>
          </div>

          <FadeUp delay={0.08} className="developer-hero-intro hidden lg:block">
            <p className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-dev-accent">
              <T text="Engineering profile" />
            </p>
            <p className="mt-4 max-w-[17rem] text-pretty text-[clamp(1.25rem,1.8vw,1.8rem)] font-semibold leading-[1.16] tracking-[-0.035em]">
              <T text={developerContent.heading} />
            </p>
          </FadeUp>

          <FadeUp delay={0.04} className="developer-portrait-wrap relative">
            <div className="developer-portrait relative overflow-hidden">
              <Image
                src="/images/model/real-05.webp"
                alt="Nguyễn Khánh Hưng in a black denim look"
                fill
                priority
                sizes="(min-width: 1024px) 34vw, (min-width: 640px) 58vw, 88vw"
                className="developer-portrait-image object-cover"
              />
              <div className="developer-portrait-shade absolute inset-0" aria-hidden="true" />
            </div>
            <svg
              className="developer-portrait-orbit"
              viewBox="0 0 620 440"
              fill="none"
              aria-hidden="true"
            >
              <path
                className="developer-cord-line developer-cord-line--main"
                d="M22 255C68 170 165 190 205 250C255 325 425 330 520 275C595 232 585 155 522 132C455 108 390 145 380 205C366 285 474 310 548 258C616 210 600 116 535 86"
              />
              <path
                className="developer-cord-line developer-cord-line--tail"
                d="M108 414C62 354 82 289 139 271C195 254 236 300 221 350C208 393 153 407 124 371"
              />
              <circle className="developer-cord-node" cx="535" cy="86" r="7" />
            </svg>
          </FadeUp>

          <FadeUp delay={0.12} className="developer-hero-code-note hidden lg:block">
            <span className="font-mono text-[0.56rem] uppercase tracking-[0.16em] text-white/42">
              <T text="Core focus" />
            </span>
            <strong><T text="Scalable systems" /></strong>
            <strong><T text="Clean architecture" /></strong>
            <strong><T text="Reliable software" /></strong>
          </FadeUp>

          <FadeUp delay={0.14} className="developer-name-lockup">
            <h1 className="developer-hero-name" aria-label={personalInfo.shortName}>
              <span>Hung</span> <span>Nguyen</span>
            </h1>
            <p className="developer-role-line">
              <strong><T text="Software Engineer" /></strong>
              <span aria-hidden="true">{"//"}</span>
              <span><T text="Backend Developer" /></span>
            </p>
          </FadeUp>
        </div>

        <div className="developer-hero-bottom flex justify-center">
          <FadeUp delay={0.18}>
            <div className="developer-hero-actions grid gap-3 sm:flex sm:flex-wrap lg:justify-center">
              <Link
                href="#projects"
                className="developer-solid-cta group inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-6 text-xs font-semibold uppercase tracking-[0.16em] transition-colors hover:bg-white"
              >
                <T text="View projects" />
                <ArrowRight className="transition-transform group-hover:translate-x-1" aria-hidden="true" size={16} />
              </Link>
              <a
                href={personalInfo.cvPath}
                download
                className="developer-text-cta inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-5 text-xs font-semibold uppercase tracking-[0.16em] transition-colors hover:text-dev-accent"
              >
                <T text="Download CV" />
                <Download aria-hidden="true" size={16} />
              </a>
            </div>
          </FadeUp>
        </div>
      </div>

      <div className="developer-scroll-cue absolute bottom-4 left-5 hidden items-center gap-3 rounded-full bg-dev-bg/70 px-4 py-2.5 backdrop-blur-md xl:flex">
        <ArrowDown aria-hidden="true" size={14} className="developer-scroll-cue-icon text-dev-accent" />
        <span className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-white/48">
          <T text="Scroll to inspect" />
        </span>
      </div>
    </section>
  );
}
