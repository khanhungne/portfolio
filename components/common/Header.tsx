"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { PreferenceControls } from "@/components/common/PreferenceControls";
import { usePreferences } from "@/components/common/PreferencesProvider";
import type { NavigationItem } from "@/data/navigation";
import { cn } from "@/lib/utils";

type HeaderProps = {
  navigation: NavigationItem[];
  theme: "developer" | "model";
  alternateHref: "/developer" | "/model";
  alternateLabel: string;
};

export function Header({
  navigation,
  theme,
  alternateHref,
  alternateLabel,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState(navigation[0]?.href.slice(1) ?? "");
  const reducedMotion = useReducedMotion();
  const { translate } = usePreferences();

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 18);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  useEffect(() => {
    const sections = navigation
      .map((item) => document.querySelector(item.href))
      .filter((section): section is Element => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveId(visible.target.id);
      },
      { rootMargin: "-30% 0px -55%", threshold: [0.1, 0.4, 0.7] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [navigation]);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  const isDeveloper = theme === "developer";

  return (
    <header
      data-portfolio-theme={theme}
      data-scrolled={scrolled}
      className={cn(
        "portfolio-header fixed inset-x-0 top-0 z-50",
        isDeveloper ? "text-white" : "text-black",
      )}
    >
      <div className="flex h-16 items-center justify-between gap-5 px-6 sm:px-10 lg:mx-[90px] lg:h-[72px] lg:px-0">
        <Link
          href="/"
          className="portfolio-header-logo relative z-50 text-[0.68rem] font-semibold uppercase tracking-[0.3em] focus-visible:outline-2 focus-visible:outline-offset-4 sm:text-xs"
          aria-label={`Hung Nguyen — ${translate("Home")}`}
        >
          Hung Nguyen
        </Link>

        <nav
          className="portfolio-header-nav absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 lg:flex"
          aria-label={translate(`${theme[0].toUpperCase()}${theme.slice(1)} navigation`)}
        >
          {navigation.map((item) => {
            const id = item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "nav-link",
                  activeId === id && "nav-link-active",
                  isDeveloper ? "hover:text-dev-accent" : "hover:text-model-accent",
                )}
              >
                {translate(item.label)}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <PreferenceControls compact minimal />
          </div>
          <div className="sm:hidden">
            <PreferenceControls compact minimal themeOnly />
          </div>
          <Link
            href={alternateHref}
            className={cn(
              "portfolio-header-switch hidden min-h-9 items-center gap-2 rounded-full border px-3.5 text-[0.62rem] font-semibold uppercase tracking-[0.16em] transition-colors sm:inline-flex",
              isDeveloper
                ? "border-white/25 hover:border-dev-accent hover:text-dev-accent"
                : "border-black/25 hover:border-model-accent hover:text-model-accent",
            )}
          >
            {translate(alternateLabel)}
            <ArrowUpRight aria-hidden="true" size={14} />
          </Link>
          <button
            type="button"
            className="portfolio-header-menu relative z-50 grid size-10 place-items-center rounded-full border border-current/20 lg:hidden"
            aria-label={translate(menuOpen ? "Close menu" : "Open menu")}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-navigation"
            className={cn(
              "fixed inset-0 z-40 min-h-dvh pt-24",
              isDeveloper ? "bg-dev-bg" : "bg-model-bg",
            )}
            initial={reducedMotion ? false : { opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav
              className="site-container"
              aria-label={translate(
                `Mobile ${theme} navigation`,
              )}
            >
              <ol>
                {navigation.map((item, index) => (
                  <li key={item.href} className="border-b border-current/15 last:border-b-0">
                    <a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex min-h-16 items-center justify-between py-3 text-3xl tracking-[-0.04em]"
                    >
                      <span>{translate(item.label)}</span>
                      <span className="font-mono text-[0.65rem] tracking-widest opacity-45">
                        0{index + 1}
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
              <Link
                href={alternateHref}
                onClick={() => setMenuOpen(false)}
                className="mt-10 inline-flex min-h-12 items-center gap-2 rounded-full border border-current px-5 text-xs uppercase tracking-widest"
              >
                {translate(alternateLabel)}
                <ArrowUpRight aria-hidden="true" size={16} />
              </Link>
              <PreferenceControls minimal className="mt-8 sm:hidden" />
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
