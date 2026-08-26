"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface ProductGalleryProps {
  mainImage: string;
  additionalImages: string[];
  productName: string;
}

export default function ProductGallery({
  mainImage,
  additionalImages,
  productName,
}: ProductGalleryProps) {
  const allImages = [mainImage, ...additionalImages].filter(Boolean);
  const [active, setActive] = useState(0);
  const [broken, setBroken] = useState<Set<number>>(new Set());

  if (allImages.length === 0) return null;

  const visibleImages = allImages.filter((_, i) => !broken.has(i));
  const showThumbs = visibleImages.length > 1;
  const activeIndex = broken.has(active) ? allImages.findIndex((_, i) => !broken.has(i)) : active;

  if (activeIndex === -1) return null;

  const goToPrev = () =>
    setActive((prev) => (prev - 1 + allImages.length) % allImages.length);
  const goToNext = () =>
    setActive((prev) => (prev + 1) % allImages.length);

  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* Imagen principal */}
      <div
        className="relative overflow-hidden rounded-xl aspect-[4/3] cursor-zoom-in group"
        style={{ background: "var(--color-bg)" }}
      >
        <Image
          key={activeIndex}
          src={allImages[activeIndex]}
          alt={`${productName} - imagen ${activeIndex + 1}`}
          fill
          className="object-contain transition-transform duration-300 ease-out group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 50vw"
          unoptimized
          onError={() =>
            setBroken((prev) => new Set(prev).add(activeIndex))
          }
        />
        {showThumbs && (
          <>
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Imagen anterior"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/50 hover:bg-black/80 transition-colors duration-200 flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>
            <button
              type="button"
              onClick={goToNext}
              aria-label="Siguiente imagen"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/50 hover:bg-black/80 transition-colors duration-200 flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {showThumbs && (
        <div className="flex gap-3 mt-4 flex-wrap">
          {allImages.map((img, i) => {
            if (broken.has(i)) return null;
            return (
              <button
                key={img}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Ver imagen ${i + 1} de ${productName}`}
                className="relative w-20 h-20 rounded-lg overflow-hidden border-2 transition-all duration-200 cursor-pointer"
                style={{
                  borderColor: i === activeIndex ? "var(--color-accent)" : "transparent",
                  opacity: i === activeIndex ? 1 : 0.6,
                }}
              >
                <Image
                  src={img}
                  alt={`${productName} vista ${i + 1}`}
                  fill
                  className="object-cover"
                  sizes="80px"
                  unoptimized
                  onError={() => setBroken((prev) => new Set(prev).add(i))}
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
