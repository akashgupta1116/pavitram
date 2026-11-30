"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";
import type { ProductImage } from "@/types/product";

interface ProductGalleryProps {
  images: ProductImage[];
  productName: string;
}

export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [index, setIndex] = useState(0);
  const current = images[index];
  const hasMultiple = images.length > 1;

  const go = (delta: number) =>
    setIndex((value) => (value + delta + images.length) % images.length);

  return (
    <div className="flex flex-col gap-4 lg:flex-row-reverse">
      <div className="relative aspect-[4/5] flex-1 overflow-hidden rounded-md bg-ivory shadow-soft">
        <Image
          key={current.src}
          src={current.src}
          alt={current.alt}
          fill
          priority
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="animate-fade-in object-cover"
        />
        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-cream/90 text-earth shadow-soft transition-colors hover:bg-cream"
            >
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next image"
              className="absolute right-3 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-cream/90 text-earth shadow-soft transition-colors hover:bg-cream"
            >
              <ChevronRight aria-hidden="true" className="size-5" />
            </button>
          </>
        )}
        <p className="sr-only" aria-live="polite">
          Showing image {index + 1} of {images.length} for {productName}
        </p>
      </div>

      {hasMultiple && (
        <ul className="flex gap-3 lg:w-20 lg:flex-col" aria-label="Product images">
          {images.map((image, imageIndex) => (
            <li key={image.src} className="w-20 lg:w-full">
              <button
                type="button"
                onClick={() => setIndex(imageIndex)}
                aria-label={`Show image ${imageIndex + 1}: ${image.alt}`}
                aria-current={imageIndex === index}
                className={cn(
                  "relative block aspect-[4/5] w-full overflow-hidden rounded bg-ivory ring-offset-2 ring-offset-cream transition-all",
                  imageIndex === index
                    ? "ring-2 ring-earth"
                    : "opacity-70 ring-1 ring-sand hover:opacity-100",
                )}
              >
                <Image src={image.src} alt="" fill sizes="80px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
