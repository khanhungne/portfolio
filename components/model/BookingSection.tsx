import { ArrowUpRight, Camera, Code2, Mail, Music2 } from "lucide-react";
import Link from "next/link";
import { FadeUp } from "@/components/common/Animated";
import { SectionHeading } from "@/components/common/SectionHeading";
import { modelContent } from "@/data/model";
import { personalInfo } from "@/data/personal";
import { T } from "@/components/common/PreferencesProvider";

const bookingActions = [
  {
    label: "Book a collaboration",
    href: `mailto:${personalInfo.email}?subject=Model%20collaboration`,
    icon: Mail,
    external: false,
  },
  {
    label: "View Instagram",
    href: personalInfo.instagram,
    icon: Camera,
    external: true,
  },
  {
    label: "View TikTok",
    href: personalInfo.tiktok,
    icon: Music2,
    external: true,
  },
] as const;

export function BookingSection() {
  return (
    <section id="contact" className="section-space relative overflow-hidden bg-model-bg">
      <div className="pointer-events-none absolute -right-20 -top-20 select-none font-editorial text-[22rem] leading-none text-model-accent/[0.055]" aria-hidden="true">
        H
      </div>
      <div className="site-container relative">
        <SectionHeading
          eyebrow={modelContent.bookingEyebrow}
          title={modelContent.bookingHeading}
          theme="model"
        />
        <FadeUp className="mt-16">
          <div className="model-booking-grid grid gap-3 md:grid-cols-2">
            {bookingActions.map((action) => {
              const Icon = action.icon;
              return (
                <a
                  key={action.label}
                  href={action.href}
                  target={action.external ? "_blank" : undefined}
                  rel={action.external ? "noreferrer noopener" : undefined}
                  className="model-action-link group flex min-h-24 items-center justify-between gap-4 rounded-[1.5rem] border border-black/15 p-5 transition-all hover:-translate-y-1"
                >
                  <span className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.1em]">
                    <Icon aria-hidden="true" size={17} strokeWidth={1.5} />
                    <T text={action.label} />
                  </span>
                  <ArrowUpRight className="text-model-accent transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" size={18} />
                </a>
              );
            })}
            <Link
              href="/developer"
              className="model-action-link group flex min-h-24 items-center justify-between gap-4 rounded-[1.5rem] border border-black/15 p-5 transition-all hover:-translate-y-1"
            >
              <span className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.1em]">
                <Code2 aria-hidden="true" size={17} strokeWidth={1.5} />
                <T text="View Developer Portfolio" />
              </span>
              <ArrowUpRight className="text-model-accent transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" size={18} />
            </Link>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
