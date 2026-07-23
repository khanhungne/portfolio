"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Expand } from "lucide-react";
import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import { ImageLightbox } from "@/components/model/ImageLightbox";
import { usePreferences } from "@/components/common/PreferencesProvider";
import {
  galleryCategories,
  galleryImages,
  type GalleryCategory,
} from "@/data/model";
import { cn } from "@/lib/utils";

const itemLayout: Record<string, string> = {
  "denim-standing": "md:col-span-5 md:row-span-2",
  "record-room-seated": "md:col-span-4 md:col-start-8 md:mt-20",
  "stair-editorial": "md:col-span-6 md:col-start-6 md:-mt-16",
  "denim-profile": "md:col-span-4 md:col-start-2 md:mt-10",
  "mirror-full-length": "md:col-span-5 md:col-start-8 md:-mt-10",
  "lounge-editorial": "md:col-span-4 md:col-start-2 md:mt-24",
  "record-room-wide": "md:col-span-7 md:col-start-6 md:mt-8",
  "mirror-composition": "md:col-span-4 md:col-start-1 md:-mt-8",
  "back-profile": "md:col-span-4 md:col-start-6 md:mt-20",
  "stair-portrait": "md:col-span-4 md:col-start-9 md:-mt-12",
};

const itemTilt: Record<string, string> = {
  "denim-standing": "md:-rotate-1",
  "record-room-seated": "md:rotate-2",
  "stair-editorial": "md:rotate-1",
  "denim-profile": "md:-rotate-2",
  "mirror-full-length": "md:rotate-1",
  "lounge-editorial": "md:rotate-2",
  "record-room-wide": "md:-rotate-1",
  "mirror-composition": "md:rotate-1",
  "back-profile": "md:-rotate-2",
  "stair-portrait": "md:rotate-2",
};

const itemAspect: Record<string, string> = {
  "denim-standing": "aspect-[3/4]",
  "record-room-seated": "aspect-[4/5]",
  "stair-editorial": "aspect-[4/3]",
  "denim-profile": "aspect-[3/4]",
  "mirror-full-length": "aspect-[3/4]",
  "lounge-editorial": "aspect-[3/4]",
  "record-room-wide": "aspect-[4/3]",
  "mirror-composition": "aspect-[3/4]",
  "back-profile": "aspect-[3/4]",
  "stair-portrait": "aspect-[3/4]",
};

export function PortfolioGallery() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const reducedMotion = useReducedMotion();
  const { translate } = usePreferences();

  const visibleImages = useMemo(
    () =>
      activeCategory === "All"
        ? galleryImages
        : galleryImages.filter((image) => image.category === activeCategory),
    [activeCategory],
  );

  const closeLightbox = () => {
    setActiveIndex(null);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  };

  return (
    <>
      <div
        className="portfolio-gallery-filters mt-12 flex w-fit max-w-full flex-wrap gap-2 rounded-[1.5rem] border border-black/12 bg-model-bg/45 p-2"
        aria-label={translate("Gallery filter")}
      >
        {galleryCategories.map((category) => (
          <button
            key={category}
            type="button"
            className={cn(
              "relative min-h-10 rounded-full px-4 text-[0.68rem] font-semibold uppercase tracking-[0.15em] transition-colors",
              activeCategory === category
                ? "bg-model-accent text-white shadow-[0_8px_24px_rgba(111,67,220,0.22)]"
                : "text-black/45 hover:bg-black/[0.05] hover:text-black",
            )}
            aria-pressed={activeCategory === category}
            onClick={() => {
              setActiveCategory(category);
              setActiveIndex(null);
            }}
          >
            {translate(category)}
          </button>
        ))}
      </div>

      <motion.div layout className="portfolio-gallery-grid mt-12 grid grid-cols-1 gap-8 md:grid-flow-dense md:grid-cols-12 md:gap-x-6 md:gap-y-14">
        <AnimatePresence mode="popLayout">
          {visibleImages.map((image, index) => (
            <motion.figure
              layout
              key={image.id}
              className={cn("group relative", activeCategory === "All" ? itemLayout[image.id] : "md:col-span-6")}
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            >
              <button
                type="button"
                ref={activeIndex === index ? triggerRef : undefined}
                className={cn(
                  "portfolio-gallery-action relative block w-full overflow-hidden rounded-[2rem] bg-[#dfddd7] text-left shadow-[0_22px_60px_rgba(0,0,0,0.16)] transition-transform duration-500 focus-visible:outline-model-accent md:hover:rotate-0 md:hover:scale-[1.015]",
                  activeCategory === "All" ? itemAspect[image.id] : "aspect-[4/5]",
                  activeCategory === "All" ? itemTilt[image.id] : "",
                )}
                onClick={(event) => {
                  triggerRef.current = event.currentTarget;
                  setActiveIndex(index);
                }}
                aria-label={`${translate("Open")} ${translate(image.category)} ${translate("image")}: ${translate(image.caption)}`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="portfolio-gallery-image object-cover grayscale transition duration-700 ease-out group-hover:scale-[1.025] group-hover:grayscale-0"
                  style={{ objectPosition: image.position }}
                />
                <span className="portfolio-gallery-expand absolute right-3 top-3 grid size-10 translate-y-1 place-items-center rounded-full bg-model-bg/90 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <Expand aria-hidden="true" size={16} />
                </span>
                <span className="portfolio-gallery-overlay theme-static-dark absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/45 to-transparent px-4 pb-4 pt-16 text-left text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="block text-xs font-semibold uppercase tracking-[0.12em]">{image.category}</span>
                  <span className="mt-1 block text-xs text-white/70">{translate(image.caption)}</span>
                </span>
              </button>
              <figcaption className="portfolio-gallery-caption mt-3 flex items-center justify-between gap-4">
                <span className="font-mono text-[0.56rem] uppercase tracking-[0.14em] text-black/42">
                  {String(index + 1).padStart(2, "0")} · {translate(image.category)}
                </span>
                <span className="text-xs text-black/50">{translate(image.caption)}</span>
              </figcaption>
            </motion.figure>
          ))}
        </AnimatePresence>
      </motion.div>

      <ImageLightbox
        images={visibleImages}
        activeIndex={activeIndex}
        onClose={closeLightbox}
        onChange={setActiveIndex}
      />
    </>
  );
}
