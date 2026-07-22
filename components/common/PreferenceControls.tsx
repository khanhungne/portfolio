"use client";

import { Moon, Sun } from "lucide-react";
import { usePreferences } from "@/components/common/PreferencesProvider";
import { cn } from "@/lib/utils";

export function PreferenceControls({
  compact = false,
  minimal = false,
  className,
}: {
  compact?: boolean;
  minimal?: boolean;
  themeOnly?: boolean;
  className?: string;
}) {
  const { setTheme, theme, translate } = usePreferences();
  const nextTheme = theme === "dark" ? "light" : "dark";
  const ThemeIcon = theme === "dark" ? Sun : Moon;

  return (
    <div
      className={cn(
        "preference-controls inline-flex items-center rounded-full border border-current/20 bg-site-control/80 p-1 text-site-control-fg backdrop-blur-md",
        minimal && "preference-controls--minimal",
        className,
      )}
      aria-label={translate("Language and appearance")}
    >
      <button
        type="button"
        className={cn(
          "grid size-8 place-items-center rounded-full transition-transform hover:rotate-12",
          minimal && "preference-controls-theme",
        )}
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
