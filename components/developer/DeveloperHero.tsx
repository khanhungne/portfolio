import { ArrowDown, ArrowRight, Boxes, Braces, Code2, Database, Download } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FadeUp } from "@/components/common/Animated";
import { T } from "@/components/common/PreferencesProvider";
import { personalInfo } from "@/data/personal";

export function DeveloperHero() {
  return (
    <section id="about" className="developer-hero relative overflow-hidden pt-16 lg:pt-[72px]">
      <div className="developer-hero-wash developer-hero-wash--rose" aria-hidden="true" />
      <div className="developer-hero-wash developer-hero-wash--mint" aria-hidden="true" />

      <div className="site-container relative flex flex-col py-5 lg:py-4">
        <div className="developer-profile-stage relative flex flex-1 flex-col items-center justify-center py-8 lg:py-4">
          <div className="developer-floating-icons" aria-hidden="true">
            <span className="developer-floating-icon"><Braces size={15} /></span>
            <span className="developer-floating-icon"><Database size={14} /></span>
            <span className="developer-floating-icon"><Code2 size={15} /></span>
            <span className="developer-floating-icon"><Boxes size={14} /></span>
          </div>

          <FadeUp delay={0.04} className="developer-portrait-wrap relative">
            <svg className="developer-hero-cross" viewBox="-200 -140 400 280" aria-hidden="true" focusable="false">
              <defs>
                <g id="dev-cross-arm">
                  <path d="M0 5 C-5 -25 -7 -57 -19 -70 C-25 -76 -33 -75 -36 -69 C-43 -85 -29 -98 -17 -89 C-13 -86 -11 -81 -10 -77 C-9 -95 -5 -111 0 -126 C5 -111 9 -95 10 -77 C11 -81 13 -86 17 -89 C29 -98 43 -85 36 -69 C33 -75 25 -76 19 -70 C7 -57 5 -25 0 5Z" />
                  <path d="M0 -10 Q-1 -75 0 -113" fill="none" stroke="var(--site-bg)" strokeWidth="1.6" />
                </g>
              </defs>
              <use href="#dev-cross-arm" />
              <use href="#dev-cross-arm" transform="rotate(180)" />
              <use href="#dev-cross-arm" transform="scale(1.54 1) rotate(90)" />
              <use href="#dev-cross-arm" transform="scale(1.54 1) rotate(270)" />
            </svg>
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
