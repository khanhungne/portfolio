"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { GalleryImage } from "@/data/model";
import { usePreferences } from "@/components/common/PreferencesProvider";

type ImageLightboxProps = {
  images: GalleryImage[];
  activeIndex: number | null;
  onClose: () => void;
  onChange: (index: number) => void;
};

export function ImageLightbox({
  images,
  activeIndex,
  onClose,
  onChange,
}: ImageLightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const [direction, setDirection] = useState(0);
  const reducedMotion = useReducedMotion();
  const { translate } = usePreferences();
  const image = activeIndex === null ? null : images[activeIndex];

  const goTo = (index: number, nextDirection: number) => {
    const normalized = (index + images.length) % images.length;
    setDirection(nextDirection);
    onChange(normalized);
  };

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") goTo(activeIndex + 1, 1);
      if (event.key === "ArrowLeft") goTo(activeIndex - 1, -1);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  });

  return (
    <AnimatePresence>
      {image && activeIndex !== null ? (
        <motion.div
          className="theme-static-dark fixed inset-0 z-[100] grid bg-black/95 p-4 text-white md:p-7"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label={`${translate(image.category)}: ${translate(image.caption)}`}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
          onTouchStart={(event) => {
            touchStartX.current = event.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(event) => {
            if (touchStartX.current === null) return;
            const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
            const delta = endX - touchStartX.current;
            if (Math.abs(delta) > 55) {
              goTo(activeIndex + (delta < 0 ? 1 : -1), delta < 0 ? 1 : -1);
            }
            touchStartX.current = null;
          }}
        >
          <div className="pointer-events-none absolute inset-x-4 top-4 z-20 flex items-center justify-between md:inset-x-7 md:top-7">
            <div>
              <p className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-white/50">
                {String(activeIndex + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.13em]">
                {translate(image.category)}
              </p>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              className="pointer-events-auto grid size-12 place-items-center border border-white/30 bg-black/25 transition-colors hover:bg-white hover:text-black"
              onClick={onClose}
              aria-label={translate("Close image")}
            >
              <X aria-hidden="true" size={20} />
            </button>
          </div>

          <div className="relative mx-auto my-16 h-[calc(100dvh-8rem)] w-full max-w-6xl overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={image.id}
                className="absolute inset-0"
                custom={direction}
                initial={reducedMotion ? false : { opacity: 0, x: direction * 36 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -36 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                  priority
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="pointer-events-none absolute inset-x-4 bottom-5 z-20 flex items-end justify-between md:inset-x-7">
            <p className="max-w-xs text-xs text-white/55">{translate(image.caption)}</p>
            <div className="flex gap-2">
              <button
                type="button"
                className="pointer-events-auto grid size-12 place-items-center border border-white/30 bg-black/25 transition-colors hover:bg-white hover:text-black"
                onClick={() => goTo(activeIndex - 1, -1)}
                aria-label={translate("Previous image")}
              >
                <ChevronLeft aria-hidden="true" size={20} />
              </button>
              <button
                type="button"
                className="pointer-events-auto grid size-12 place-items-center border border-white/30 bg-black/25 transition-colors hover:bg-white hover:text-black"
                onClick={() => goTo(activeIndex + 1, 1)}
                aria-label={translate("Next image")}
              >
                <ChevronRight aria-hidden="true" size={20} />
              </button>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
