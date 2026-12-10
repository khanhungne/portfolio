"use client";

import Image from "next/image";
import { usePreferences } from "@/components/common/PreferencesProvider";
import type { Project } from "@/data/projects";

export function ProjectVisual({ project }: { project: Project }) {
  const { locale, translate } = usePreferences();
  return (
    <Image
      src={`/images/projects/${project.visual}-${locale}.svg`}
      alt={translate(project.imageAlt)}
      width={520}
      height={204}
      className="block h-auto w-full"
      unoptimized
    />
  );
}
