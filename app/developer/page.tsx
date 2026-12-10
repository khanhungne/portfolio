import type { Metadata } from "next";
import { Header } from "@/components/common/Header";
import { Footer } from "@/components/common/Footer";
import { DeveloperHero } from "@/components/developer/DeveloperHero";
import { DeveloperContact } from "@/components/developer/DeveloperContact";
import { ExperienceTimeline } from "@/components/developer/ExperienceTimeline";
import { ProjectsSection } from "@/components/developer/ProjectsSection";
import { SkillsSection } from "@/components/developer/SkillsSection";
import { developerNavigation } from "@/data/navigation";

export const metadata: Metadata = {
  title: "Nguyễn Khánh Hưng — Full-stack Developer",
  description:
    "Backend and Full-stack Developer portfolio of Nguyễn Khánh Hưng, focused on C#, ASP.NET, SQL Server, Node.js and reliable business systems.",
  alternates: { canonical: "/developer" },
  openGraph: {
    title: "Nguyễn Khánh Hưng — Full-stack Developer",
    description:
      "Banking integrations, CRM workflows and full-stack applications by Nguyễn Khánh Hưng.",
    url: "/developer",
    images: ["/images/model/real-05.webp"],
  },
};

export default function DeveloperPage() {
  return (
    <div className="developer-page-shell bg-dev-bg text-white">
      <Header
        navigation={developerNavigation}
        theme="developer"
        alternateHref="/model"
        alternateLabel="Model"
      />
      <main id="main-content">
        <DeveloperHero />
        <ProjectsSection />
        <SkillsSection />
        <ExperienceTimeline />
        <DeveloperContact />
      </main>
      <Footer theme="developer" />
    </div>
  );
}
