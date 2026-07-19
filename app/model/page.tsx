import type { Metadata } from "next";
import { Footer } from "@/components/common/Footer";
import { Header } from "@/components/common/Header";
import { BookingSection } from "@/components/model/BookingSection";
import { CollaborationSection } from "@/components/model/CollaborationSection";
import { GallerySection } from "@/components/model/GallerySection";
import { ModelHero } from "@/components/model/ModelHero";
import { ModelStats } from "@/components/model/ModelStats";
import { modelNavigation } from "@/data/navigation";

export const metadata: Metadata = {
  title: "Nguyễn Khánh Hưng — Model Portfolio",
  description:
    "Editorial, lifestyle, commercial and portrait model portfolio of Nguyễn Khánh Hưng, an emerging model based in Vietnam.",
  alternates: { canonical: "/model" },
  openGraph: {
    title: "Nguyễn Khánh Hưng — Model Portfolio",
    description:
      "Emerging model based in Vietnam, open to editorial, lifestyle, commercial and creative collaborations.",
    url: "/model",
    images: ["/images/model/real-05.webp"],
  },
};

export default function ModelPage() {
  return (
    <div className="bg-model-bg text-black">
      <Header
        navigation={modelNavigation}
        theme="model"
        alternateHref="/developer"
        alternateLabel="Developer"
      />
      <main id="main-content">
        <ModelHero />
        <GallerySection />
        <CollaborationSection />
        <ModelStats />
        <BookingSection />
      </main>
      <Footer theme="model" />
    </div>
  );
}
