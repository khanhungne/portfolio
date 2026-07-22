import { PortfolioGallery } from "@/components/model/PortfolioGallery";
import { T } from "@/components/common/PreferencesProvider";
import { modelContent } from "@/data/model";

export function GallerySection() {
  return (
    <section id="portfolio" className="portfolio-next-panel portfolio-next-panel--model section-space border-y border-black/10 bg-model-surface">
      <div className="site-container">
        <header className="portfolio-panel-heading">
          <h2 className="portfolio-panel-title">
            <span><T text={modelContent.galleryHeading} /></span>{" "}
            <span className="portfolio-panel-title-muted">
              <T text="Editorial, lifestyle and portrait work in one visual story." />
            </span>
          </h2>
        </header>
        <PortfolioGallery />
      </div>
    </section>
  );
}
