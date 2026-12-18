"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

type GalleryImage = {
  src: string;
  alt: string;
  mobileSrc?: string;
};

type ServiceGalleryKey =
  | "roofing"
  | "roof-removal"
  | "re-roofing"
  | "flat-roof"
  | "slate-roof"
  | "siding"
  | "gutters"
  | "emergency-repair"
  | "dormers"
  | "chimney"
  | "carpentry"
  | "additions";

const SERVICE_GALLERIES: Record<
  ServiceGalleryKey,
  { title: string; images: GalleryImage[] }
> = {
  roofing: {
    title: "Roofing",
    images: [
      { src: "/images/gutama new images/roofing.jpg", alt: "Roofing project" },
      { src: "/images/gutama new images/roof replacement.jpg", alt: "Roof replacement project" },
      { src: "/images/gallery-roof-1.webp", alt: "Roofing detail project" },
      { src: "/images/gallery-roof-2.webp", alt: "Roof repair project" },
      { src: "/images/gallery-roof-3.webp", alt: "Completed roofing project" },
      { src: "/images/after-roof.webp", alt: "Completed roof replacement" },
    ],
  },
  "roof-removal": {
    title: "Roof Removal",
    images: [
      { src: "/images/gutama new images/tear off.jpg", alt: "Roof tear-off project" },
      { src: "/images/before-roof.webp", alt: "Roof before removal" },
      { src: "/images/gallery-roof-1.webp", alt: "Roof deck after tear-off" },
      { src: "/images/gallery-roof-2.webp", alt: "Roof removal project" },
      { src: "/images/gallery-roof-3.webp", alt: "Roof preparation project" },
    ],
  },
  "re-roofing": {
    title: "Roof Replacement",
    images: [
      { src: "/images/gutama new images/roof replacement.jpg", alt: "Roof replacement project" },
      { src: "/images/before-roof.webp", alt: "Roof before replacement" },
      { src: "/images/after-roof.webp", alt: "Roof after replacement" },
      { src: "/images/gallery-roof-1.webp", alt: "Roof replacement detail" },
      { src: "/images/gallery-roof-2.webp", alt: "Completed roof replacement project" },
    ],
  },
  "flat-roof": {
    title: "Flat Roofing",
    images: [
      { src: "/images/service-flat-roof.webp", alt: "Flat roofing project" },
      { src: "/images/before-flat.webp", alt: "Flat roof before repair" },
      { src: "/images/after-flat.webp", alt: "Flat roof after repair" },
      { src: "/images/gallery-roof-2.webp", alt: "Flat roof drainage upgrade" },
      { src: "/images/gallery-roof-3.webp", alt: "Flat roof flashing repair" },
    ],
  },
  "slate-roof": {
    title: "Slate Roofing",
    images: [
      { src: "/images/gutama new images/slate roofing.jpg", alt: "Slate roofing project" },
      { src: "/images/gallery-roof-1.webp", alt: "Slate roof replacement project" },
      { src: "/images/gallery-roof-2.webp", alt: "Slate roof flashing project" },
      { src: "/images/gallery-roof-3.webp", alt: "Completed slate roofing project" },
      { src: "/images/gutama new images/roofing.jpg", alt: "Roofing project" },
    ],
  },
  siding: {
    title: "Siding",
    images: [
      { src: "/images/gutama new images/siding.jpg", alt: "Siding installation project" },
      { src: "/images/before-siding.webp", alt: "Home before siding replacement" },
      { src: "/images/after-siding.webp", alt: "Home after siding replacement" },
      { src: "/images/gallery-siding-1.webp", alt: "Siding and trim project" },
      { src: "/images/gutama new images/exterior.jpg", alt: "Exterior improvement project" },
    ],
  },
  gutters: {
    title: "Gutter Installation & Repair",
    images: [
      { src: "/images/gutama new images/gutter.jpg", alt: "Gutter installation project" },
      { src: "/images/gallery-roof-1.webp", alt: "Roof and gutter project" },
      { src: "/images/gallery-roof-2.webp", alt: "Gutter repair project" },
      { src: "/images/about-aerial.webp", alt: "Exterior drainage project" },
      { src: "/images/gutama new images/exterior.jpg", alt: "Exterior improvement project" },
    ],
  },
  "emergency-repair": {
    title: "Emergency Roof Repair",
    images: [
      { src: "/images/gutama new images/Emergency_roofing.jpg", alt: "Emergency roof repair project" },
      { src: "/images/gallery-roof-1.webp", alt: "Active roof leak repair" },
      { src: "/images/gallery-roof-2.webp", alt: "Storm-damaged roof repair" },
      { src: "/images/gallery-roof-3.webp", alt: "Roof flashing repair" },
      { src: "/images/roof.webp", alt: "Roof repair project" },
    ],
  },
  dormers: {
    title: "Dormer Construction",
    images: [
      { src: "/images/gutama new images/dormer.jpg", alt: "Dormer construction project" },
      { src: "/images/gallery-roof-1.webp", alt: "Dormer roof project" },
      { src: "/images/gallery-roof-2.webp", alt: "Dormer roofline project" },
      { src: "/images/gallery-roof-3.webp", alt: "Completed dormer project" },
      { src: "/images/service-dormers.webp", alt: "Dormer addition project" },
    ],
  },
  chimney: {
    title: "Chimney Repair",
    images: [
      { src: "/images/gutama new images/chimney.jpg", alt: "Chimney restoration project" },
      { src: "/images/gallery-chimney-1.webp", alt: "Chimney masonry repair" },
      { src: "/images/gallery-roof-1.webp", alt: "Roof and chimney flashing project" },
      { src: "/images/gallery-roof-2.webp", alt: "Chimney roofline project" },
      { src: "/images/gallery-roof-3.webp", alt: "Completed chimney repair project" },
    ],
  },
  carpentry: {
    title: "Carpentry",
    images: [
      { src: "/images/gutama new images/exterior.jpg", alt: "Exterior carpentry project" },
      { src: "/images/about-team.webp", alt: "Carpentry work in progress" },
      { src: "/images/service-carpentry.webp", alt: "Home carpentry project" },
      { src: "/images/gallery-siding-1.webp", alt: "Exterior trim project" },
    ],
  },
  additions: {
    title: "Home Additions",
    images: [
      { src: "/images/gutama new images/home additions.jpg", alt: "Home addition project" },
      { src: "/images/gallery-addition-1.webp", alt: "Home addition construction" },
      { src: "/images/service-additions.webp", alt: "Completed home addition" },
      { src: "/images/about-aerial.webp", alt: "Home exterior improvement project" },
    ],
  },
};

export function ServiceGallerySection({
  service,
}: {
  service: ServiceGalleryKey;
}) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(3);
  const [activeImage, setActiveImage] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);
  const gallery = SERVICE_GALLERIES[service];
  const maxIndex = Math.max(0, gallery.images.length - visible);
  const currentIndex = Math.min(index, maxIndex);

  useEffect(() => {
    const updateVisible = () => {
      const width = window.innerWidth;
      setVisible(width < 640 ? 1 : width < 1024 ? 2 : 3);
    };

    updateVisible();
    window.addEventListener("resize", updateVisible);
    return () => window.removeEventListener("resize", updateVisible);
  }, []);

  const closeLightbox = useCallback(() => {
    setActiveImage(null);
    setZoom(1);
  }, []);

  const changeImage = useCallback(
    (direction: number) => {
      setActiveImage((current) =>
        current === null
          ? null
          : (current + direction + gallery.images.length) % gallery.images.length,
      );
      setZoom(1);
    },
    [gallery.images.length],
  );

  useEffect(() => {
    if (activeImage === null) return;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowRight") changeImage(1);
      if (event.key === "ArrowLeft") changeImage(-1);
      if (event.key === "+" || event.key === "=") {
        setZoom((current) => Math.min(current + 0.2, 3));
      }
      if (event.key === "-") {
        setZoom((current) => Math.max(current - 0.2, 1));
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeImage, changeImage, closeLightbox]);

  const pages = Array.from({ length: maxIndex + 1 }, (_, pageIndex) =>
    gallery.images.slice(pageIndex, pageIndex + visible),
  );

  return (
    <section className="w-full bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
            Project Gallery
          </p>
          <h2 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
            Our {gallery.title} Gallery
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
            Browse recent {gallery.title.toLowerCase()} projects completed by
            Gutama Home Improvement.
          </p>
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() =>
              setIndex((current) => Math.max(0, Math.min(current, maxIndex) - 1))
            }
            disabled={currentIndex === 0}
            aria-label="Previous projects"
            className="absolute -left-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-xl text-gray-800 shadow-lg transition hover:bg-secondary hover:text-white disabled:cursor-not-allowed disabled:opacity-40 sm:-left-5"
          >
            &#10094;
          </button>

          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {pages.map((page, pageIndex) => (
                <div
                  key={pageIndex}
                  className="grid w-full shrink-0 gap-5"
                  style={{ gridTemplateColumns: `repeat(${visible}, minmax(0, 1fr))` }}
                >
                  {page.map((image, offset) => {
                    const imageIndex = pageIndex + offset;
                    return (
                      <article key={`${image.src}-${imageIndex}`} className="group min-w-0">
                        <button
                          type="button"
                          onClick={() => {
                            setActiveImage(imageIndex);
                            setZoom(1);
                          }}
                          aria-label={`View image: ${image.alt}`}
                          className="relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-xl bg-gray-100 shadow-md"
                        >
                          {"mobileSrc" in image && image.mobileSrc ? (
                            <picture>
                              <source
                                media="(max-width: 639px)"
                                srcSet={image.mobileSrc}
                              />
                              <Image
                                src={image.src}
                                alt={image.alt}
                                fill
                                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                                className="object-cover transition duration-500 group-hover:scale-110"
                              />
                            </picture>
                          ) : (
                            <Image
                              src={image.src}
                              alt={image.alt}
                              fill
                              sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                              className="object-cover transition duration-500 group-hover:scale-110"
                            />
                          )}
                          <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition duration-300 group-hover:bg-black/30">
                            <span className="translate-y-3 rounded-full bg-white/90 px-5 py-2 text-sm font-semibold text-gray-900 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                              View Image
                            </span>
                          </span>
                        </button>
                        <p className="mt-3 text-center text-sm font-medium text-gray-700">
                          {image.alt}
                        </p>
                      </article>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              setIndex((current) => Math.min(maxIndex, Math.min(current, maxIndex) + 1))
            }
            disabled={currentIndex >= maxIndex}
            aria-label="Next projects"
            className="absolute -right-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-xl text-gray-800 shadow-lg transition hover:bg-secondary hover:text-white disabled:cursor-not-allowed disabled:opacity-40 sm:-right-5"
          >
            &#10095;
          </button>
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {pages.map((_, pageIndex) => (
            <button
              key={pageIndex}
              type="button"
              onClick={() => setIndex(pageIndex)}
              aria-label={`Go to slide ${pageIndex + 1}`}
              aria-current={currentIndex === pageIndex ? "true" : undefined}
              className={`h-2.5 rounded-full transition-all ${
                currentIndex === pageIndex
                  ? "w-7 bg-secondary"
                  : "w-2.5 bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>

      {activeImage !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={gallery.images[activeImage].alt}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4"
          onClick={closeLightbox}
        >
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close image"
            className="absolute right-5 top-5 z-50 text-4xl text-white transition hover:text-gray-300"
          >
            &times;
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              changeImage(-1);
            }}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 z-50 -translate-y-1/2 rounded-full bg-white/10 px-4 py-3 text-2xl text-white hover:bg-white/20 sm:left-8"
          >
            &#10094;
          </button>

          <div
            className="flex h-full w-full flex-col items-center justify-center overflow-hidden"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative flex min-h-0 w-full max-w-6xl flex-1 items-center justify-center overflow-hidden">
              <Image
                src={gallery.images[activeImage].src}
                alt={gallery.images[activeImage].alt}
                fill
                sizes="100vw"
                draggable={false}
                className="object-contain transition-transform duration-200"
                style={{ transform: `scale(${zoom})` }}
              />
            </div>

            <div className="mt-5 flex shrink-0 items-center gap-3">
              <button
                type="button"
                onClick={() => setZoom((current) => Math.max(1, current - 0.2))}
                disabled={zoom <= 1}
                aria-label="Zoom out"
                className="rounded-lg bg-white/15 px-4 py-2 text-xl text-white hover:bg-white/30 disabled:opacity-40"
              >
                −
              </button>
              <span className="min-w-16 text-center text-sm text-white">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setZoom((current) => Math.min(3, current + 0.2))}
                disabled={zoom >= 3}
                aria-label="Zoom in"
                className="rounded-lg bg-white/15 px-4 py-2 text-xl text-white hover:bg-white/30 disabled:opacity-40"
              >
                +
              </button>
              <button
                type="button"
                onClick={() => setZoom(1)}
                className="rounded-lg bg-white/15 px-4 py-2 text-sm text-white hover:bg-white/30"
              >
                Reset
              </button>
            </div>

            <p className="mt-3 text-sm text-gray-300">
              {gallery.images[activeImage].alt}
            </p>
          </div>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              changeImage(1);
            }}
            aria-label="Next image"
            className="absolute right-3 top-1/2 z-50 -translate-y-1/2 rounded-full bg-white/10 px-4 py-3 text-2xl text-white hover:bg-white/20 sm:right-8"
          >
            &#10095;
          </button>
        </div>
      )}
    </section>
  );
}
