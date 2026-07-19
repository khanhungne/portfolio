"use client";

import { usePreferences } from "@/components/common/PreferencesProvider";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  theme?: "developer" | "model";
  align?: "left" | "right";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  theme = "developer",
  align = "left",
}: SectionHeadingProps) {
  const { translate } = usePreferences();

  return (
    <header
      className={cn(
        "max-w-3xl",
        align === "right" && "ml-auto text-right",
      )}
    >
      <p
        className={cn(
          "eyebrow",
          theme === "developer" ? "text-dev-accent" : "text-model-accent",
        )}
      >
        {translate(eyebrow)}
      </p>
      <h2
        className={cn(
          "mt-5 text-balance text-[clamp(2.5rem,6vw,5.8rem)] leading-[0.94] tracking-[-0.055em]",
          theme === "model" && "font-editorial font-medium tracking-[-0.035em]",
        )}
      >
        {translate(title)}
      </h2>
      {description ? (
        <p className="mt-7 max-w-xl text-pretty text-base leading-7 text-current/65">
          {translate(description)}
        </p>
      ) : null}
    </header>
  );
}
