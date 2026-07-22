import { ArrowRight, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FadeUp } from "@/components/common/Animated";
import { T } from "@/components/common/PreferencesProvider";
import { modelContent } from "@/data/model";
import { personalInfo } from "@/data/personal";

export function ModelHero() {
  return (
    <section id="about" className="portfolio-hero portfolio-hero--model">
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src="/images/model/real-13.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="portfolio-hero-image object-cover object-[66%_38%]"
        />
        <div className="portfolio-hero-shade absolute inset-0" />
      </div>

      <div className="portfolio-hero-inner site-container relative">
        <div className="portfolio-hero-copy">
          <FadeUp>
            <h1 className="portfolio-hero-title">
              <T text={modelContent.heading} />
            </h1>
          </FadeUp>
          <FadeUp delay={0.06}>
            <p className="portfolio-hero-description">
              <T text={modelContent.description} />
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <div className="portfolio-hero-actions">
              <Link href="#portfolio" className="portfolio-hero-primary group">
                <T text="View portfolio" />
                <ArrowRight className="transition-transform group-hover:translate-x-1" aria-hidden="true" size={17} />
              </Link>
              <a
                href={`mailto:${personalInfo.email}?subject=Model%20collaboration`}
                className="portfolio-hero-secondary"
              >
                <Mail aria-hidden="true" size={16} />
                <T text="Booking contact" />
              </a>
            </div>
          </FadeUp>
          <FadeUp delay={0.14}>
            <p className="portfolio-hero-meta">
              <T text="Vietnam · Open for collaboration · 2026" />
            </p>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
