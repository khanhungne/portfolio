"use client";

import { Moon, Sun } from "lucide-react";
import { usePreferences } from "@/components/common/PreferencesProvider";
import { cn } from "@/lib/utils";

export function PreferenceControls({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  const { locale, setLocale, setTheme, theme, translate } = usePreferences();
  const nextTheme = theme === "dark" ? "light" : "dark";
  const ThemeIcon = theme === "dark" ? Sun : Moon;

  return (
    <div
      className={cn(
        "preference-controls inline-flex items-center border border-current/20 bg-site-control/80 p-1 text-site-control-fg backdrop-blur-md",
        className,
      )}
      aria-label={translate("Language and appearance")}
    >
      <button
        type="button"
        className={cn(
          "grid min-h-8 min-w-9 place-items-center px-2 font-mono text-[0.6rem] font-semibold tracking-[0.12em] transition-colors",
          locale === "vi"
            ? "bg-site-control-fg text-site-control"
            : "opacity-55 hover:opacity-100",
        )}
        aria-label={translate("Vietnamese")}
        aria-pressed={locale === "vi"}
        onClick={() => setLocale("vi")}
      >
        VI
      </button>
      <button
        type="button"
        className={cn(
          "grid min-h-8 min-w-9 place-items-center px-2 font-mono text-[0.6rem] font-semibold tracking-[0.12em] transition-colors",
          locale === "en"
            ? "bg-site-control-fg text-site-control"
            : "opacity-55 hover:opacity-100",
        )}
        aria-label={translate("English")}
        aria-pressed={locale === "en"}
        onClick={() => setLocale("en")}
      >
        EN
      </button>
      <span className="mx-1 h-5 w-px bg-current/20" aria-hidden="true" />
      <button
        type="button"
        className="grid size-8 place-items-center transition-transform hover:rotate-12"
        aria-label={translate(
          nextTheme === "dark" ? "Switch to dark mode" : "Switch to light mode",
        )}
        title={translate(nextTheme === "dark" ? "Dark mode" : "Light mode")}
        onClick={() => setTheme(nextTheme)}
      >
        <ThemeIcon aria-hidden="true" size={compact ? 14 : 16} />
      </button>
    </div>
  );
}
