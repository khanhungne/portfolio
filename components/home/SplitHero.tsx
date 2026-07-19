"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Aperture, ArrowDown, ArrowRight, Code2, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { PreferenceControls } from "@/components/common/PreferenceControls";
import { usePreferences } from "@/components/common/PreferencesProvider";
import { personalInfo } from "@/data/personal";
import { cn } from "@/lib/utils";

type Side = "developer" | "model" | null;

const codeTexture = [
  "public async Task<IActionResult>",
  "BuildReliableSystem()",
  "{",
  "  await service.ExecuteAsync();",
  "  return Ok(result);",
  "}",
] as const;

export function SplitHero() {
  const [activeSide, setActiveSide] = useState<Side>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const reducedMotion = useReducedMotion();
  const { translate } = usePreferences();

  return (
    <main id="main-content" className="home-shell min-h-dvh bg-black text-white">
      <section
        className="relative hidden min-h-dvh overflow-hidden md:block"
        aria-label={translate("Choose a portfolio")}
      >
        <div className="absolute inset-0 flex">
          <motion.div
            className="home-dev-panel dev-grid relative h-full overflow-hidden bg-[#050505]"
            animate={{ width: activeSide === "developer" ? "56%" : activeSide === "model" ? "44%" : "50%" }}
            transition={{ duration: reducedMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
            onHoverStart={() => setActiveSide("developer")}
            onHoverEnd={() => setActiveSide(null)}
          >
            <div
              className={cn(
                "absolute left-[8%] top-[17%] font-mono text-[clamp(.65rem,1vw,.85rem)] leading-8 text-dev-accent transition-opacity duration-500",
                activeSide === "developer" ? "opacity-40" : "opacity-12",
              )}
              aria-hidden="true"
            >
              {codeTexture.map((line) => (
                <p key={line}>{line || "\u00A0"}</p>
              ))}
            </div>
            <div className="absolute inset-x-[8%] bottom-[11%]">
              <p className="eyebrow text-dev-accent">01 / {translate("Build")}</p>
              <p className="mt-3 max-w-[15rem] text-xs leading-5 text-white/45">
                {translate("Systems, APIs, and business logic built to last.")}
              </p>
            </div>
          </motion.div>

          <motion.div
            className="relative h-full overflow-hidden bg-[#c8c8c7]"
            animate={{ width: activeSide === "model" ? "56%" : activeSide === "developer" ? "44%" : "50%" }}
            transition={{ duration: reducedMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
            onHoverStart={() => setActiveSide("model")}
            onHoverEnd={() => setActiveSide(null)}
          >
            <motion.div
              className="absolute inset-0"
              animate={{ opacity: activeSide === "developer" ? 0.72 : 1, scale: activeSide === "model" ? 1.018 : 1 }}
              transition={{ duration: reducedMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image
                src="/images/model/real-06.webp"
                alt="Nguyễn Khánh Hưng posing in a dark denim look"
                fill
                priority
                sizes="(min-width: 768px) 62vw, 100vw"
                className="object-cover object-[100%_28%] grayscale"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/5" />
            </motion.div>
            <div className="absolute inset-x-[8%] bottom-[11%] text-right text-black">
              <p className="eyebrow text-model-accent">02 / {translate("Frame")}</p>
              <p className="ml-auto mt-3 max-w-[15rem] text-xs leading-5 text-black/55">
                {translate("Presence, form, and stories made visible.")}
              </p>
            </div>
          </motion.div>
        </div>

        <header className="absolute inset-x-0 top-0 z-20">
          <div className="site-container flex h-20 items-center justify-between">
            <Link href="/" className="text-sm font-semibold uppercase tracking-[0.18em]">
              {personalInfo.shortName}
            </Link>
            <div className="flex items-center gap-4">
              <p className="hidden font-mono text-[0.63rem] uppercase tracking-[0.18em] text-white/60 lg:block">
                {translate("Developer × Model · Vietnam")}
              </p>
              <PreferenceControls compact />
            </div>
          </div>
        </header>

        <div className="pointer-events-none absolute inset-0 z-10 grid place-items-center">
          <div className="mt-[-3vh] text-center">
            <p className="eyebrow mb-5 text-white/60">
              {translate(personalInfo.statement)}
            </p>
            <h1 className="text-[clamp(3.6rem,8vw,8.8rem)] font-semibold leading-[0.85] tracking-[-0.075em]">
              {translate("Hi, I’m Hung.")}
            </h1>
            <p className="mt-6 text-sm tracking-[-0.01em] text-white/72">
              {translate("I build systems. I create images.")}
            </p>
          </div>
        </div>

        <nav
          className="absolute left-1/2 top-[68%] z-20 grid w-[min(90%,42rem)] -translate-x-1/2 grid-cols-2 gap-5"
          aria-label={translate("Choose a portfolio")}
        >
          <Link
            href="/developer"
            onMouseEnter={() => setActiveSide("developer")}
            onMouseLeave={() => setActiveSide(null)}
            className="group flex min-h-16 items-center justify-between border border-dev-accent/70 bg-black/35 px-6 text-xs font-semibold uppercase tracking-[0.16em] backdrop-blur-sm transition-colors hover:bg-dev-accent hover:text-black focus-visible:outline-dev-accent"
          >
            <span className="flex items-center gap-3">
              <Code2 aria-hidden="true" size={20} strokeWidth={1.5} />
              {translate("Developer")}
            </span>
            <ArrowRight className="transition-transform group-hover:translate-x-1" aria-hidden="true" size={17} />
          </Link>
          <Link
            href="/model"
            onMouseEnter={() => setActiveSide("model")}
            onMouseLeave={() => setActiveSide(null)}
            className="group flex min-h-16 items-center justify-between border border-white/70 bg-black/20 px-6 text-xs font-semibold uppercase tracking-[0.16em] backdrop-blur-sm transition-colors hover:border-model-accent hover:bg-model-accent focus-visible:outline-white"
          >
            <span className="flex items-center gap-3">
              <Aperture aria-hidden="true" size={20} strokeWidth={1.5} />
              {translate("Model")}
            </span>
            <ArrowRight className="transition-transform group-hover:translate-x-1" aria-hidden="true" size={17} />
          </Link>
        </nav>

        <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2">
          <span className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-white/55">
            {translate("Choose your side")}
          </span>
          <ArrowDown aria-hidden="true" className="text-white/55" size={15} />
        </div>
      </section>

      <section
        className="home-mobile relative flex min-h-dvh flex-col overflow-hidden bg-[#c8c8c7] md:hidden"
        aria-label={translate("Choose a portfolio")}
      >
        <Image
          src="/images/model/real-15.webp"
          alt="Nguyễn Khánh Hưng posing in a dark denim look"
          fill
          priority
          sizes="(max-width: 767px) 100vw, 1px"
          className="object-cover object-[100%_30%] grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/25 to-black/95" />
        <div className="dev-grid absolute inset-0 opacity-25 [mask-image:linear-gradient(to_right,black,transparent_58%)]" />

        <header className="relative z-20 flex h-[72px] items-center justify-between px-5">
          <Link href="/" className="text-xs font-semibold uppercase tracking-[0.18em]">
            {personalInfo.shortName}
          </Link>
          <button
            type="button"
            className="grid size-11 place-items-center border border-white/25"
            aria-label={translate(menuOpen ? "Close menu" : "Open menu")}
            aria-expanded={menuOpen}
            aria-controls="home-mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
          </button>
        </header>
        <PreferenceControls
          compact
          className="absolute right-5 top-[84px] z-[8]"
        />

        <AnimatePresence>
          {menuOpen ? (
            <motion.nav
              id="home-mobile-menu"
              className="absolute inset-0 z-10 flex flex-col justify-center bg-black px-6 pt-16"
              initial={reducedMotion ? false : { opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              aria-label={translate("Choose a portfolio")}
            >
              <Link className="border-b border-white/15 py-5 text-4xl tracking-[-0.05em]" href="/developer">
                {translate("Developer")}
              </Link>
              <Link className="border-b border-white/15 py-5 text-4xl tracking-[-0.05em]" href="/model">
                {translate("Model")}
              </Link>
              <a className="border-b border-white/15 py-5 text-4xl tracking-[-0.05em]" href={`mailto:${personalInfo.email}`}>
                {translate("Contact")}
              </a>
            </motion.nav>
          ) : null}
        </AnimatePresence>

        <div className="relative z-[5] mt-auto px-5 pb-7">
          <p className="eyebrow text-white/58">{translate(personalInfo.statement)}</p>
          <h1 className="mt-4 text-[clamp(3.4rem,17vw,5.4rem)] font-semibold leading-[0.86] tracking-[-0.075em]">
            {translate("Hi, I’m")}
            <br />
            Hung.
          </h1>
          <p className="mt-5 text-sm text-white/65">
            {translate("I build systems. I create images.")}
          </p>
          <nav className="mt-8 grid gap-3" aria-label={translate("Choose a portfolio")}>
            <Link
              href="/developer"
              className="flex min-h-14 items-center justify-between border border-dev-accent bg-black/35 px-5 text-xs font-semibold uppercase tracking-[0.16em] backdrop-blur"
            >
              <span className="flex items-center gap-3">
                <Code2 aria-hidden="true" size={18} /> {translate("Developer")}
              </span>
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
            <Link
              href="/model"
              className="flex min-h-14 items-center justify-between border border-white/50 bg-black/20 px-5 text-xs font-semibold uppercase tracking-[0.16em] backdrop-blur"
            >
              <span className="flex items-center gap-3">
                <Aperture aria-hidden="true" size={18} /> {translate("Model")}
              </span>
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </nav>
        </div>
      </section>
    </main>
  );
}
