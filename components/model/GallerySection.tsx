import { SectionHeading } from "@/components/common/SectionHeading";
import { PortfolioGallery } from "@/components/model/PortfolioGallery";
import { modelContent } from "@/data/model";

export function GallerySection() {
  return (
    <section id="portfolio" className="section-space border-y border-black/10 bg-model-surface">
      <div className="site-container">
        <SectionHeading
          eyebrow={modelContent.galleryEyebrow}
          title={modelContent.galleryHeading}
          theme="model"
        />
        <PortfolioGallery />
      </div>
    </section>
  );
}
