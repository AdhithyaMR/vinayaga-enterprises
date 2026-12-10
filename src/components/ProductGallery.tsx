"use client";

import { useState } from "react";

interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
}

export function ProductGallery({ items }: { items: GalleryItem[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = items[activeIndex] || items[0];

  return (
    <div className="space-y-3">
      <div className="overflow-hidden rounded-2xl border border-charcoal-200 bg-white shadow-sm">
        <div className="aspect-[16/10] w-full overflow-hidden bg-ivory-100">
          <img
            src={current.src}
            alt={current.alt}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="border-t border-charcoal-200/70 bg-white px-4 py-2.5 text-xs font-medium text-charcoal-700">
          {current.caption}
        </div>
      </div>

      {items.length > 1 && (
        <div className="flex gap-2.5 overflow-x-auto pb-1 no-scrollbar">
          {items.map((item, idx) => (
            <button
              key={item.src + idx}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-xl border-2 transition ${
                idx === activeIndex
                  ? "border-forest-900 ring-2 ring-gold-400/50"
                  : "border-charcoal-200 opacity-75 hover:opacity-100"
              }`}
              aria-label={`View image ${idx + 1}: ${item.caption}`}
            >
              <img src={item.src} alt={item.alt} className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
