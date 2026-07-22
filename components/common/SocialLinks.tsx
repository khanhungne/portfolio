import { Camera, Mail, Music2 } from "lucide-react";
import { socialLinks } from "@/data/social";
import { T } from "@/components/common/PreferencesProvider";
import { cn, isExternalHref } from "@/lib/utils";

const socialIcons = {
  instagram: Camera,
  tiktok: Music2,
  email: Mail,
} as const;

export function SocialLinks({
  className,
  showLabels = true,
}: {
  className?: string;
  showLabels?: boolean;
}) {
  return (
    <ul className={cn("flex flex-wrap items-center gap-3", className)}>
      {socialLinks.map((link) => {
        const Icon = socialIcons[link.kind];
        const external = isExternalHref(link.href);

        return (
          <li key={link.label}>
            <a
              className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-current/20 px-4 text-xs uppercase tracking-[0.16em] transition-colors hover:border-current focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
              href={link.href}
              target={external ? "_blank" : undefined}
              rel={external ? "noreferrer noopener" : undefined}
              aria-label={showLabels ? undefined : link.label}
            >
              <Icon aria-hidden="true" size={15} strokeWidth={1.6} />
              {showLabels ? <span><T text={link.label} /></span> : null}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
