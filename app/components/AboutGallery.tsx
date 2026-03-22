"use client";

import { useEffect, useState } from "react";

type GalleryImage = {
  src: string;
  alt: string;
};

export default function AboutGallery({
  images,
  title = "Field images from the lab",
  kicker = "Gallery",
  description = "A visual strip of reference shots, atmosphere studies, and layout tests pulled from the current asset pool.",
}: {
  images: GalleryImage[];
  title?: string;
  kicker?: string;
  description?: string;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = () => setActiveIndex(null);
  const prev = () => setActiveIndex((current) => {
    if (current === null) return current;
    return (current - 1 + images.length) % images.length;
  });
  const next = () => setActiveIndex((current) => {
    if (current === null) return current;
    return (current + 1) % images.length;
  });

  useEffect(() => {
    if (activeIndex === null) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") prev();
      if (event.key === "ArrowRight") next();
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, images.length]);

  return (
    <>
      <section className="mt-6">
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-white/42 md:text-xs">{kicker}</p>
            <h2 className="mt-2 text-2xl font-semibold md:text-3xl">{title}</h2>
          </div>
          <p className="hidden max-w-md text-right text-sm leading-6 text-white/50 md:block">
            {description}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-2 sm:gap-3 xl:grid-cols-3">
          {images.map((image, index) => (
            <button
              key={image.src}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="group relative aspect-square overflow-hidden bg-white/[0.03] text-left shadow-[0_16px_34px_rgba(0,0,0,0.22)]"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03] group-hover:brightness-90"
              />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,transparent_65%,rgba(0,0,0,0.45)_100%)]" />
            </button>
          ))}
        </div>
      </section>

      {activeIndex !== null ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={close}
        >
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              prev();
            }}
            className="absolute left-4 top-1/2 z-[101] -translate-y-1/2 bg-black/45 px-3 py-2 text-2xl text-white/90 shadow-[0_10px_24px_rgba(0,0,0,0.35)] hover:bg-black/65"
            aria-label="Previous image"
          >
            ‹
          </button>

          <div className="relative max-h-[90vh] max-w-6xl" onClick={(event) => event.stopPropagation()}>
            <img
              src={images[activeIndex].src}
              alt={images[activeIndex].alt}
              className="max-h-[90vh] max-w-full object-contain shadow-[0_22px_60px_rgba(0,0,0,0.5)]"
            />
          </div>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              next();
            }}
            className="absolute right-4 top-1/2 z-[101] -translate-y-1/2 bg-black/45 px-3 py-2 text-2xl text-white/90 shadow-[0_10px_24px_rgba(0,0,0,0.35)] hover:bg-black/65"
            aria-label="Next image"
          >
            ›
          </button>
        </div>
      ) : null}
    </>
  );
}
