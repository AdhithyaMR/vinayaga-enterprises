"use client";

import { useEffect, useRef, useState } from "react";

interface Card3DProps {
  children: React.ReactNode;
  className?: string;
  accentHex?: string;
}

/**
 * Smooth 3D Perspective Card without scroll-state re-renders (zero mobile flicker):
 * - Desktop (pointer: fine): direct CSS variable cursor tilt + subtle light sheen
 * - Mobile (pointer: coarse): clean press feedback with zero scroll-jitter
 */
export function Card3D({
  children,
  className = "",
  accentHex = "#0b3b3c",
}: Card3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const ry = ((x - 0.5) * 8).toFixed(2);
    const rx = ((0.5 - y) * 8).toFixed(2);
    el.style.setProperty("--rx", `${rx}deg`);
    el.style.setProperty("--ry", `${ry}deg`);
    el.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
    el.style.setProperty("--glow", "0.12");
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--glow", "0");
  };

  return (
    <div className={`perspective-1200 ${className}`}>
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          {
            "--rx": "0deg",
            "--ry": "0deg",
            "--gx": "50%",
            "--gy": "50%",
            "--glow": "0",
            transform: "rotateX(var(--rx)) rotateY(var(--ry))",
          } as React.CSSProperties
        }
        className="preserve-3d relative h-full transition-transform duration-300 ease-out active:scale-[0.99]"
      >
        {children}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden rounded-[inherit] transition-opacity duration-300 lg:block"
          style={{
            opacity: "var(--glow)",
            background: `radial-gradient(circle at var(--gx) var(--gy), ${accentHex}, transparent 62%)`,
          }}
        />
      </div>
    </div>
  );
}
