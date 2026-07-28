"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Code2,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePreferences } from "@/components/common/PreferencesProvider";
import { personalInfo } from "@/data/personal";

const AUTOPLAY_DELAY = 15000;

const titleContainerVariants = {
  initial: {},
  animate: {
    transition: {
      delayChildren: 0.08,
      staggerChildren: 0.028,
    },
  },
  exit: {
    transition: {
      staggerChildren: 0.018,
      staggerDirection: -1,
    },
  },
};

const titleLineVariants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.045,
    },
  },
  exit: {
    transition: {
      staggerChildren: 0.025,
      staggerDirection: -1,
    },
  },
};

const titleWordVariants = {
  initial: {},
  animate: {},
  exit: {},
};

const titleCharacterVariants = {
  initial: { opacity: 0, y: "110%" },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] as const },
  },
  exit: {
    opacity: 0,
    y: "-110%",
    transition: { duration: 0.24, ease: [0.55, 0, 1, 0.45] as const },
  },
};

const slides = [
  {
    image: "/images/model/real-14.webp",
    imagePosition: "70% 30%",
    label: "Software engineer",
    title: ["I build", "systems."],
    detail: "Software Engineering  ·  APIs  ·  Cloud  ·  Architecture",
    kicker: "Hi, I’m Hung.",
    body: "I build software. I create images.",
  },
  {
    image: "/images/model/real-11.webp",
    imagePosition: "65% 46%",
    label: "Developer × model",
    title: ["Logic in code.", "Presence in frame."],
    detail: "Backend  ·  Full-stack  ·  Editorial  ·  Lifestyle",
    kicker: "Two worlds.",
    body: "One identity, expressed through systems and images.",
  },
  {
    image: "/images/model/real-01.webp",
    imagePosition: "58% 50%",
    label: "Model / visual work",
    title: ["I create", "images."],
    detail: "Editorial  ·  Portrait  ·  Commercial  ·  Creative",
    kicker: "Presence beyond the frame.",
    body: "Available for selected projects and collaborations.",
  },
  {
    image: "/images/model/real-08.webp",
    imagePosition: "64% 20%",
    label: "Based in Vietnam",
    title: ["Built with", "intention."],
    detail: "Reliable systems  ·  Clear stories  ·  Strong form",
    kicker: "Let’s make something.",
    body: "Explore my work or start a conversation.",
  },
] as const;

const viCopy = {
  "Software engineer": "Kỹ sư phần mềm",
  "Developer × model": "Lập trình viên × người mẫu",
  "Model / visual work": "Người mẫu / hình ảnh",
  "Based in Vietnam": "Tại Việt Nam",
  "I build": "Tôi xây dựng",
  "systems.": "hệ thống.",
  "Logic in code.": "Logic trong code.",
  "Presence in frame.": "Thần thái trong khung hình.",
  "I create": "Tôi sáng tạo",
  "images.": "hình ảnh.",
  "Built with": "Kiến tạo bằng",
  "intention.": "chủ đích.",
  "Software Engineering  ·  APIs  ·  Cloud  ·  Architecture":
    "Kỹ thuật phần mềm  ·  API  ·  Cloud  ·  Kiến trúc",
  "Backend  ·  Full-stack  ·  Editorial  ·  Lifestyle":
    "Backend  ·  Full-stack  ·  Editorial  ·  Lifestyle",
  "Editorial  ·  Portrait  ·  Commercial  ·  Creative":
    "Editorial  ·  Chân dung  ·  Thương mại  ·  Sáng tạo",
  "Reliable systems  ·  Clear stories  ·  Strong form":
    "Hệ thống tin cậy  ·  Câu chuyện rõ ràng  ·  Hình ảnh mạnh",
  "Hi, I’m Hung.": "Xin chào, mình là Hưng.",
  "I build software. I create images.":
    "Mình xây dựng phần mềm và sáng tạo hình ảnh.",
  "Two worlds.": "Hai thế giới.",
  "One identity, expressed through systems and images.":
    "Một bản sắc, thể hiện qua hệ thống và hình ảnh.",
  "Presence beyond the frame.": "Thần thái vượt khỏi khung hình.",
  "Available for selected projects and collaborations.":
    "Sẵn sàng cho những dự án và cơ hội hợp tác phù hợp.",
  "Let’s make something.": "Hãy cùng tạo nên điều gì đó.",
  "Explore my work or start a conversation.":
    "Khám phá công việc của mình hoặc bắt đầu một cuộc trò chuyện.",
  About: "Giới thiệu",
  Work: "Công việc",
  Contact: "Liên hệ",
  Developer: "Lập trình",
  Model: "Người mẫu",
  Previous: "Trước",
  Next: "Sau",
  "Open menu": "Mở menu",
  "Close menu": "Đóng menu",
  "Go to slide": "Đến ảnh",
} as const;

type VietnameseKey = keyof typeof viCopy;

export function CinematicHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const reducedMotion = useReducedMotion();
  const { locale, setTheme, theme } = usePreferences();
  const slide = slides[activeIndex];

  const copy = useCallback(
    (text: string) =>
      locale === "vi" && text in viCopy
        ? viCopy[text as VietnameseKey]
        : text,
    [locale],
  );

  const goTo = useCallback((index: number) => {
    setActiveIndex((index + slides.length) % slides.length);
  }, []);

  const previous = useCallback(() => {
    setActiveIndex((current) => (current - 1 + slides.length) % slides.length);
  }, []);

  const next = useCallback(() => {
    setActiveIndex((current) => (current + 1) % slides.length);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(next, AUTOPLAY_DELAY);
    return () => window.clearInterval(timer);
  }, [next, reducedMotion]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") previous();
      if (event.key === "ArrowRight") next();
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [next, previous]);

  return (
    <main
      id="main-content"
      data-locale={locale}
      className="cinematic-home relative flex min-h-svh flex-col overflow-x-hidden bg-[#020202] text-white md:h-dvh md:min-h-0 md:overflow-hidden"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <AnimatePresence initial={false}>
          <motion.div
            key={slide.image}
            className="absolute inset-0"
            initial={reducedMotion ? false : { opacity: 0, scale: 1.01 }}
            animate={{ opacity: 1, scale: reducedMotion ? 1 : 1.015 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: reducedMotion ? 0 : 1.05, ease: "easeOut" },
              scale: { duration: reducedMotion ? 0 : 8, ease: "linear" },
            }}
          >
            <Image
              src={slide.image}
              alt=""
              fill
              priority={activeIndex === 0}
              sizes="100vw"
              className="cinematic-background-image object-cover object-center"
              style={{ objectPosition: slide.imagePosition }}
            />
          </motion.div>
        </AnimatePresence>
        <div className="cinematic-home__shade absolute inset-0" />
        <div className="cinematic-home__grain absolute inset-0" />
      </div>

      <header className="cinematic-home__header relative z-30 flex h-[76px] shrink-0 items-center justify-between px-6 sm:px-10 lg:mx-[90px] lg:h-[84px] lg:px-0">
        <Link
          href="/"
          className="text-[0.68rem] font-semibold uppercase tracking-[0.3em] sm:text-xs"
          aria-label="Hung Nguyen home"
        >
          Hung Nguyen
        </Link>

        <p className="absolute left-1/2 hidden -translate-x-1/2 text-[0.58rem] font-medium uppercase tracking-[0.22em] text-white/48 md:block">
          Developer × Model · Vietnam
        </p>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
          <Link className="cinematic-nav-link" href="/developer#about">
            {copy("About")}
          </Link>
          <Link className="cinematic-nav-link" href="/developer#projects">
            {copy("Work")}
          </Link>
          <a className="cinematic-nav-link" href={`mailto:${personalInfo.email}`}>
            {copy("Contact")}
          </a>
          <div className="border-l border-white/15 pl-6">
            <button
              type="button"
              className="cinematic-theme-toggle"
              data-theme={theme}
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              aria-pressed={theme === "light"}
              title={theme === "dark" ? "Light mode" : "Dark mode"}
            >
              {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
            </button>
          </div>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            className="cinematic-theme-toggle"
            data-theme={theme}
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            aria-pressed={theme === "light"}
            title={theme === "dark" ? "Light mode" : "Dark mode"}
          >
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full border border-white/15"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="cinematic-menu"
            aria-label={copy(menuOpen ? "Close menu" : "Open menu")}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="cinematic-menu"
            className="cinematic-menu absolute inset-x-3 top-[76px] z-20 rounded-b-2xl border border-white/10 bg-black/95 px-6 pb-7 pt-3 backdrop-blur-xl lg:hidden"
            initial={reducedMotion ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
          >
            <nav className="grid" aria-label="Mobile navigation">
              <Link
                className="border-b border-white/12 py-4 text-2xl"
                href="/developer#about"
                onClick={() => setMenuOpen(false)}
              >
                {copy("About")}
              </Link>
              <Link
                className="border-b border-white/12 py-4 text-2xl"
                href="/developer#projects"
                onClick={() => setMenuOpen(false)}
              >
                {copy("Work")}
              </Link>
              <a
                className="border-b border-white/12 py-4 text-2xl"
                href={`mailto:${personalInfo.email}`}
                onClick={() => setMenuOpen(false)}
              >
                {copy("Contact")}
              </a>
            </nav>
            <div className="mt-6">
              <p className="text-[0.58rem] uppercase tracking-[0.2em] text-white/45">
                Developer × Model · Vietnam
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <section
        className="cinematic-home__content relative z-10 flex min-h-0 flex-1 flex-col overflow-hidden px-6 pb-7 pt-[clamp(3.25rem,9vh,8rem)] pr-24 sm:px-10 sm:pb-10 sm:pr-32 lg:mx-[90px] lg:px-0 lg:pb-[80px] lg:pr-0 lg:pt-[160px]"
        onTouchStart={(event) => {
          touchStartX.current = event.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(event) => {
          const startX = touchStartX.current;
          const endX = event.changedTouches[0]?.clientX;
          touchStartX.current = null;
          if (startX == null || endX == null || menuOpen) return;
          const delta = endX - startX;
          if (Math.abs(delta) < 50) return;
          if (delta > 0) previous();
          else next();
        }}
      >
        <div className="cinematic-copy-frame w-full max-w-[70rem]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeIndex}
              initial={false}
              animate={{ opacity: 1 }}
              exit={{ opacity: 1 }}
            >
              <p className="cinematic-slide-label mb-6 text-[0.68rem] font-semibold uppercase tracking-[0.2em] sm:text-[0.74rem]">
                <span aria-hidden="true">{"//  "}</span>
                {copy(slide.label)}
              </p>
              <motion.h1
                className="cinematic-title"
                variants={titleContainerVariants}
                initial={reducedMotion ? false : "initial"}
                animate={reducedMotion ? false : "animate"}
                exit={reducedMotion ? undefined : "exit"}
              >
                <span className="sr-only">{slide.title.map(copy).join(" ")}</span>
                {slide.title.map((line) => (
                  <motion.span
                    className="cinematic-title-line"
                    aria-hidden="true"
                    key={line}
                    variants={titleLineVariants}
                  >
                    {copy(line)
                      .split(/(\s+)/)
                      .map((part, index) =>
                        part.trim() ? (
                          <motion.span
                            className="cinematic-title-word"
                            variants={titleWordVariants}
                            key={`${line}-${index}`}
                          >
                            {Array.from(part).map((character, characterIndex) => (
                              <motion.span
                                className="cinematic-title-character"
                                variants={titleCharacterVariants}
                                key={`${line}-${index}-${characterIndex}`}
                              >
                                {character}
                              </motion.span>
                            ))}
                          </motion.span>
                        ) : (
                          <span aria-hidden="true" key={`${line}-space-${index}`}>
                            {part}
                          </span>
                        ),
                      )}
                  </motion.span>
                ))}
              </motion.h1>
              <motion.p
                className="cinematic-slide-detail mt-6 max-w-2xl text-[0.76rem] leading-6 tracking-[0.035em] text-white/72 sm:text-sm"
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reducedMotion ? 0 : 0.3, duration: 0.42 }}
              >
                {copy(slide.detail)}
              </motion.p>

          <nav className="cinematic-portfolio-nav mt-[3rem] flex max-w-none flex-wrap items-center gap-3 sm:mt-[3rem]" aria-label="Portfolio">
            <Link className="cinematic-portfolio-link group rounded-2xl" href="/developer">
              <span className="flex items-center gap-5">
                  {/* <span className="cinematic-portfolio-index">01</span> */}
                  <Code2 aria-hidden="true" className="hidden sm:block" size={16} strokeWidth={1.5} />
                  <span>{copy("Developer")}</span>
                </span>
                <ArrowRight aria-hidden="true" className="transition-transform group-hover:translate-x-1" size={17} />
              </Link>
              <Link className="cinematic-portfolio-link group rounded-2xl" href="/model">
                <span className="flex items-center gap-5">
                  {/* <span className="cinematic-portfolio-index text-white/40">02</span> */}
                  <span className="hidden w-4 text-center text-base leading-none sm:block" aria-hidden="true">◉</span>
                  <span>{copy("Model")}</span>
                </span>
                <ArrowRight aria-hidden="true" className="transition-transform group-hover:translate-x-1" size={17} />
              </Link>
          </nav>
              {/* <div className="cinematic-slide-intro mt-10 max-w-2xl sm:mt-12">
                <span className="cinematic-accent-bg mb-5 block h-px w-7" />
                <motion.p
                  className="cinematic-slide-kicker text-2xl font-medium tracking-[-0.025em] sm:text-[1.7rem]"
                  initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: reducedMotion ? 0 : 0.42, duration: 0.42 }}
                >
                  {copy(slide.kicker)}
                </motion.p>
                <motion.p
                  className="cinematic-slide-body mt-3 text-sm leading-6 text-white/76 sm:text-base"
                  initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: reducedMotion ? 0 : 0.5, duration: 0.42 }}
                >
                  {copy(slide.body)}
                </motion.p>
              </div> */}
            </motion.div>
          </AnimatePresence>
        </div>



        </section>

        <p className="cinematic-identity absolute bottom-6 left-1/2 z-20 w-max max-w-[16rem] -translate-x-1/2 text-center text-[0.64rem] uppercase leading-5 tracking-[0.17em] text-white/70 sm:bottom-7">
          {locale === "vi" ? "Hai thế giới. Một bản sắc." : "Two worlds. One identity."}
      </p>

      <aside
        className="cinematic-slide-nav absolute right-5 top-1/2 z-20 flex -translate-y-1/2 flex-col items-center gap-3 sm:right-8 lg:right-14"
        aria-label="Slide navigation"
      >
        <p className="font-mono text-[0.62rem] tracking-[0.16em] text-white/75">
          {String(activeIndex + 1).padStart(2, "0")}
          <span className="mx-1 text-white/45">/</span>
          {String(slides.length).padStart(2, "0")}
        </p>
        <div className="flex flex-col items-center gap-1.5" role="tablist" aria-label="Slides">
          {slides.map((item, index) => (
            <button
              key={item.image}
              type="button"
              className="cinematic-slide-dot group relative h-9 w-8 rounded-full"
              onClick={() => goTo(index)}
              aria-label={`${copy("Go to slide")} ${index + 1}`}
              aria-current={index === activeIndex ? "true" : undefined}
            >
              <span className="cinematic-slide-track absolute bottom-0 left-1/2 h-full w-px -translate-x-1/2 rounded-full bg-white/35 transition-colors group-hover:bg-white/75" />
              {index === activeIndex ? (
                <span className="cinematic-slide-progress cinematic-accent-bg absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 rounded-full" />
              ) : null}
            </button>
          ))}
        </div>
      </aside>
{/* 
      <div className="absolute bottom-5 right-5 z-30 flex items-center gap-3 sm:bottom-7 sm:right-8 lg:right-14">
        <button
          type="button"
          className="grid size-11 place-items-center rounded-full border border-white/20 bg-black/20 text-white/80 transition-colors hover:border-white/60 hover:bg-black/40 hover:text-white"
          onClick={previous}
          aria-label={copy("Previous")}
        >
          <ArrowUp size={18} />
        </button>
        <button
          type="button"
          className="grid size-11 place-items-center rounded-full border border-white/20 bg-black/20 text-white/80 transition-colors hover:border-white/60 hover:bg-black/40 hover:text-white"
          onClick={next}
          aria-label={copy("Next")}
        >
          <ArrowDown size={18} />
        </button>
      </div> */}
    </main>
  );
}
