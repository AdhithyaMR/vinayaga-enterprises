"use client";

import { useState, useRef } from "react";
import { MoveHorizontal } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeImage: string;
  beforeAlt: string;
  afterImage: string;
  afterAlt: string;
}

export function BeforeAfterSlider({
  beforeImage,
  beforeAlt,
  afterImage,
  afterAlt,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(52);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(5, Math.min(95, pct)));
  };

  return (
    <div className="space-y-3">
      <div
        ref={containerRef}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (e.buttons === 1 || e.pointerType === "touch") {
            updateFromClientX(e.clientX);
          }
        }}
        className="relative aspect-[16/10] w-full cursor-ew-resize select-none overflow-hidden rounded-2xl border border-charcoal-200 bg-charcoal-900 shadow-md touch-pan-y"
        role="group"
        aria-label="Before and after renovation comparison slider"
      >
        {/* After Image (Full Base) */}
        <img
          src={afterImage}
          alt={afterAlt}
          className="h-full w-full object-cover"
          draggable={false}
        />
        <span className="absolute right-3 top-3 rounded-full bg-forest-900/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur-xs">
          After
        </span>

        {/* Before Image (Clipped Overlay) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={beforeImage}
            alt={beforeAlt}
            className="h-full w-full object-cover"
            draggable={false}
          />
          <span className="absolute left-3 top-3 rounded-full bg-charcoal-900/85 px-3 py-1 text-xs font-semibold text-white backdrop-blur-xs">
            Before
          </span>
        </div>

        {/* Vertical Divider & Handle */}
        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-gold-400 shadow-[0_0_12px_rgba(0,0,0,0.5)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-gold-400 bg-forest-900 text-white shadow-lg">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>
      </div>

      {/* Accessible Range Control for Keyboard & Easy Mobile Scrubbing */}
      <div className="flex items-center gap-3 px-1">
        <span className="text-xs font-semibold text-charcoal-600">Before</span>
        <input
          type="range"
          min={5}
          max={95}
          value={Math.round(position)}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label="Adjust before and after comparison slider"
          className="h-2 w-full cursor-pointer accent-forest-900"
        />
        <span className="text-xs font-semibold text-forest-900">After</span>
      </div>
    </div>
  );
}
