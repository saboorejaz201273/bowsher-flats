"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function PropertyGallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);

  const next = () => setActive((i) => (i + 1) % images.length);
  const prev = () => setActive((i) => (i - 1 + images.length) % images.length);

  return (
    <div>
      <div className="relative h-72 w-full overflow-hidden rounded-2xl sm:h-[420px]">
        <Image src={images[active]} alt={`${name} photo ${active + 1}`} fill priority className="object-cover" />
        <button
          onClick={prev}
          aria-label="Previous photo"
          className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-secondary shadow-md hover:bg-white"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={next}
          aria-label="Next photo"
          className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-secondary shadow-md hover:bg-white"
        >
          <ChevronRight size={18} />
        </button>
        <span className="absolute bottom-3 right-3 rounded-full bg-secondary/80 px-3 py-1 text-xs font-semibold text-white">
          {active + 1} / {images.length}
        </span>
      </div>

      <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
        {images.map((img, i) => (
          <button
            key={img}
            onClick={() => setActive(i)}
            className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition-colors ${
              active === i ? "border-primary" : "border-transparent opacity-70"
            }`}
          >
            <Image src={img} alt={`${name} thumbnail ${i + 1}`} fill className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
