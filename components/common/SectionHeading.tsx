"use client";

import { usePreferences } from "@/components/common/PreferencesProvider";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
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
      {eyebrow ? (
        <p
          className={cn(
            "eyebrow",
            theme === "developer" ? "text-dev-accent" : "text-model-accent",
          )}
        >
          {translate(eyebrow)}
        </p>
      ) : null}
      <h2
        className={cn(
          "text-balance text-[clamp(2.5rem,6vw,5.8rem)] leading-[0.96] tracking-[-0.04em]",
          eyebrow && "mt-5",
          theme === "model" && "font-editorial font-medium tracking-[-0.025em]",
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
