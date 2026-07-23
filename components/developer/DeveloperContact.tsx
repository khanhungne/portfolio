import { ArrowUpRight, Download, Mail, Phone } from "lucide-react";
import Link from "next/link";
import { SectionHeading } from "@/components/common/SectionHeading";
import { FadeUp } from "@/components/common/Animated";
import { SocialLinks } from "@/components/common/SocialLinks";
import { developerContent } from "@/data/developer";
import { personalInfo } from "@/data/personal";
import { T } from "@/components/common/PreferencesProvider";

export function DeveloperContact() {
  return (
    <section id="contact" className="developer-flow-section developer-flow-section--contact section-space relative overflow-hidden bg-dev-bg">
      <div className="absolute right-[-8vw] top-[-8vw] size-[34vw] min-h-80 min-w-80 rounded-full border border-dev-accent/15" aria-hidden="true" />
      <div className="absolute right-[2vw] top-[2vw] size-[18vw] min-h-44 min-w-44 rounded-full border border-dev-accent/15" aria-hidden="true" />
      <div className="site-container relative">
        <SectionHeading
          title={developerContent.contactHeading}
          theme="developer"
        />
        <div className="mt-16 grid border-t border-white/15 pt-8 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <FadeUp>
            <div className="space-y-5">
              <a
                className="group flex items-center gap-4 text-lg tracking-[-0.03em] text-white/78 transition-colors hover:text-dev-accent"
                href={`mailto:${personalInfo.email}`}
              >
                <Mail aria-hidden="true" size={18} strokeWidth={1.5} />
                <span className="break-all">{personalInfo.email}</span>
              </a>
              <a
                className="group flex items-center gap-4 text-lg tracking-[-0.03em] text-white/78 transition-colors hover:text-dev-accent"
                href={`tel:${personalInfo.phone}`}
              >
                <Phone aria-hidden="true" size={18} strokeWidth={1.5} />
                {personalInfo.phone}
              </a>
              <SocialLinks className="pt-3" />
            </div>
          </FadeUp>
          <FadeUp className="mt-12 lg:mt-0">
            <div className="developer-contact-actions flex flex-wrap gap-3 lg:justify-end">
              <a
                href={`mailto:${personalInfo.email}`}
                className="developer-solid-cta inline-flex min-h-12 items-center gap-3 rounded-full px-6 text-xs font-semibold uppercase tracking-[0.16em] transition-colors hover:bg-white"
              >
                <T text="Send email" /> <Mail aria-hidden="true" size={15} />
              </a>
              <a
                href={personalInfo.cvPath}
                download
                className="inline-flex min-h-12 items-center gap-3 rounded-full border border-white/25 px-6 text-xs font-semibold uppercase tracking-[0.16em] hover:border-white"
              >
                <T text="Download CV" /> <Download aria-hidden="true" size={15} />
              </a>
              <Link
                href="/model"
                className="inline-flex min-h-12 items-center gap-3 rounded-full border border-white/25 px-6 text-xs font-semibold uppercase tracking-[0.16em] hover:border-model-accent hover:text-model-accent"
              >
                <T text="Model portfolio" /> <ArrowUpRight aria-hidden="true" size={15} />
              </Link>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
