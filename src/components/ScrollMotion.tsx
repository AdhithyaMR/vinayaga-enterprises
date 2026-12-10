"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { productCategories } from "@/data/products";
import { buildWhatsAppUrl } from "@/config/siteConfig";

/**
 * Top hairline gold/emerald scroll progress bar (direct DOM width update, zero re-renders)
 */
export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const el = barRef.current;
      if (el) {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
        el.style.width = `${pct}%`;
      }
      raf = 0;
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] bg-transparent"
      aria-hidden="true"
    >
      <div
        ref={barRef}
        className="h-full w-0 bg-gradient-to-r from-forest-700 via-gold-400 to-gold-500"
      />
    </div>
  );
}

/**
 * HeroScrollStage:
 * GPU-composited scroll parallax & vanish using direct DOM refs (no React setState on scroll,
 * no blur() toggling, and stable svh height so mobile swiping never flickers).
 */
export function HeroScrollStage({
  imageSrc,
  imageAlt,
  children,
}: {
  imageSrc: string;
  imageAlt: string;
  children: React.ReactNode;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const fgRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let raf = 0;
    const update = () => {
      const section = sectionRef.current;
      const bg = bgRef.current;
      const fg = fgRef.current;
      if (section && bg && fg) {
        const rect = section.getBoundingClientRect();
        const total = Math.max(1, rect.height * 0.9);
        const scrolled = Math.max(0, -rect.top);
        const ratio = Math.min(1, scrolled / total);

        const contentOpacity = Math.max(0, 1 - ratio * 1.25);
        const contentY = -(ratio * 48);
        const contentScale = 1 - ratio * 0.05;

        fg.style.opacity = contentOpacity.toFixed(3);
        fg.style.transform = `translate3d(0, ${contentY.toFixed(1)}px, 0) scale(${contentScale.toFixed(4)})`;

        const bgScale = 1 + ratio * 0.1;
        const bgOpacity = Math.max(0.28, 0.72 - ratio * 0.35);
        bg.style.transform = `scale(${bgScale.toFixed(4)})`;
        bg.style.opacity = bgOpacity.toFixed(3);

        if (cueRef.current) {
          cueRef.current.style.opacity = Math.max(0, 1 - ratio * 3).toFixed(3);
        }
      }
      raf = 0;
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[540px] overflow-hidden bg-charcoal-950 text-white sm:min-h-[82svh] md:min-h-[88svh]"
    >
      {/* Parallax 4K Backdrop */}
      <div
        ref={bgRef}
        className="absolute inset-0 origin-center will-change-transform"
        style={{ opacity: 0.72 }}
      >
        <img
          src={imageSrc}
          alt={imageAlt}
          className="h-full w-full object-cover object-center"
        />
      </div>

      {/* Atmospheric Vignette & Soft Ambient Orbs */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/65 to-forest-950/55" />
      <div className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-forest-700/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-12 h-72 w-72 rounded-full bg-gold-500/15 blur-3xl" />

      {/* Scroll-Vanishing Foreground Content */}
      <div
        ref={fgRef}
        className="relative mx-auto flex min-h-[540px] max-w-7xl flex-col justify-center px-5 py-14 will-change-transform sm:min-h-[82svh] sm:px-6 md:min-h-[88svh] md:py-24"
      >
        {children}
      </div>

      {/* Bottom Scroll Cue */}
      <div
        ref={cueRef}
        className="pointer-events-none absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-white/70 md:flex"
      >
        <span>Scroll to explore</span>
        <span className="h-6 w-[1.5px] bg-gradient-to-b from-gold-400 to-transparent" />
      </div>
    </section>
  );
}

/**
 * ScrollReveal (Flicker-Free):
 * Observes a non-moving outer wrapper (`ref`) while animating the inner child,
 * preventing IntersectionObserver oscillation when swiping up or down on mobile.
 */
export function ScrollReveal({
  children,
  className = "",
  delayMs = 0,
  direction = "up",
}: {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  direction?: "up" | "scale" | "fade";
}) {
  const outerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const el = outerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      {
        threshold: 0.02,
        rootMargin: "60px 0px 60px 0px",
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenClass =
    direction === "scale"
      ? "opacity-0 scale-[0.96] translate-y-4"
      : direction === "fade"
      ? "opacity-0"
      : "opacity-0 translate-y-4";

  return (
    <div ref={outerRef} className={className}>
      <div
        style={{ transitionDelay: inView ? `${delayMs}ms` : "0ms" }}
        className={`h-full transition-all duration-500 ease-out will-change-transform ${
          !mounted || inView ? "opacity-100 scale-100 translate-y-0" : hiddenClass
        }`}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * Mobile3DCoverflow:
 * Clean, spacious horizontal swipe showcase for mobile without loud rainbow borders
 * or flickering transforms.
 */
export function Mobile3DCoverflow() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const cardWidth = el.clientWidth * 0.82;
    const idx = Math.round(el.scrollLeft / Math.max(1, cardWidth));
    setActiveIdx(Math.max(0, Math.min(productCategories.length - 1, idx)));
  };

  const scrollToIdx = (idx: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const cardWidth = el.clientWidth * 0.82;
    el.scrollTo({ left: idx * cardWidth, behavior: "smooth" });
    setActiveIdx(idx);
  };

  return (
    <div className="lg:hidden">
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        className="perspective-1200 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 py-3 no-scrollbar"
      >
        {productCategories.map((cat, idx) => {
          const isActive = idx === activeIdx;
          const offset = idx - activeIdx;
          const rotateY = offset === 0 ? 0 : offset < 0 ? 10 : -10;
          const scale = isActive ? 1 : 0.94;

          return (
            <div
              key={cat.slug}
              style={{
                transform: `rotateY(${rotateY}deg) scale(${scale})`,
              }}
              className={`w-[82vw] max-w-[340px] shrink-0 snap-center transition-transform duration-300 ease-out ${
                isActive ? "opacity-100" : "opacity-75"
              }`}
            >
              <article className="overflow-hidden rounded-3xl border border-white/15 bg-charcoal-900 text-white shadow-xl">
                <Link
                  href={`/products/${cat.slug}/`}
                  className="relative block aspect-[16/10] overflow-hidden"
                >
                  <img
                    src={cat.heroImage}
                    alt={cat.heroAlt}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/90 via-charcoal-950/20 to-transparent" />
                  <span className="absolute left-3.5 top-3.5 rounded-full border border-white/20 bg-charcoal-950/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-gold-300 backdrop-blur-md">
                    0{idx + 1} • {cat.authorizedBrands[0]}
                  </span>
                  <div className="absolute bottom-3 left-4 right-4">
                    <h3 className="font-display text-2xl font-semibold text-white">
                      {cat.name}
                    </h3>
                  </div>
                </Link>

                <div className="p-5">
                  <p className="line-clamp-2 text-sm leading-relaxed text-white/80">
                    {cat.summary}
                  </p>

                  <div className="mt-3.5 flex items-center gap-2">
                    <span className="text-[11px] font-medium text-white/55">Finishes:</span>
                    {cat.colors.slice(0, 4).map((c) => (
                      <span
                        key={c.name}
                        title={c.name}
                        className="h-3.5 w-3.5 rounded-full border border-white/35"
                        style={{ backgroundColor: c.hex }}
                      />
                    ))}
                  </div>

                  <div className="mt-4 flex gap-2.5">
                    <Link
                      href={`/products/${cat.slug}/`}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gold-500 px-4 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-gold-400"
                    >
                      <span>View Models</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <a
                      href={buildWhatsAppUrl(cat.whatsappEnquiry)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-xs font-semibold text-white"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-gold-300" />
                      <span>Enquire</span>
                    </a>
                  </div>
                </div>
              </article>
            </div>
          );
        })}
      </div>

      {/* Clean Pill Indicators */}
      <div className="mt-4 flex items-center justify-center gap-2 px-4">
        {productCategories.map((cat, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={cat.slug}
              type="button"
              onClick={() => scrollToIdx(idx)}
              aria-label={`Show ${cat.name}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                active ? "w-7 bg-gold-400" : "w-2 bg-white/25"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}

/**
 * StickyScrollShowcase:
 * Desktop 3D tilted pinned stage + Mobile clean swipeable 3D Coverflow Deck
 */
export function StickyScrollShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    stepRefs.current.forEach((el, idx) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveIndex(idx);
          }
        },
        {
          rootMargin: "-38% 0px -38% 0px",
          threshold: 0.05,
        }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const activeCat = productCategories[activeIndex] || productCategories[0];

  return (
    <section className="relative overflow-hidden bg-charcoal-950 py-12 text-white sm:py-24">
      <div className="pointer-events-none absolute -right-24 top-16 h-80 w-80 rounded-full bg-forest-700/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-10 h-80 w-80 rounded-full bg-gold-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
        <div className="mb-7 flex flex-col justify-between gap-3 sm:mb-14 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center rounded-full border border-gold-400/30 bg-white/5 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-300">
              Interactive 3D Showcase
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-5xl">
              Crafted for Every Opening
            </h2>
          </div>
          <p className="max-w-md text-sm text-white/75">
            Swipe the cards on mobile or scroll on desktop to explore each waterproof and
            coastal-ready product line.
          </p>
        </div>
      </div>

      {/* MOBILE: Full-bleed horizontal swipe coverflow */}
      <Mobile3DCoverflow />

      {/* DESKTOP: 3D Pinned Split Stage */}
      <div className="relative mx-auto hidden max-w-7xl gap-10 px-6 lg:grid lg:grid-cols-12 lg:items-start">
        <div className="space-y-5 lg:col-span-5">
          {productCategories.map((cat, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={cat.slug}
                ref={(el) => {
                  stepRefs.current[idx] = el;
                }}
                onClick={() => setActiveIndex(idx)}
                className={`cursor-pointer rounded-2xl border p-5 transition-all duration-500 ${
                  isActive
                    ? "border-gold-400/50 bg-white/10 opacity-100 translate-x-2 shadow-xl backdrop-blur-md"
                    : "border-white/10 bg-white/[0.02] opacity-40 hover:opacity-75"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-gold-500/20 px-2.5 py-0.5 font-mono text-[11px] font-bold text-gold-300">
                    0{idx + 1}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-white/65">
                    {cat.authorizedBrands[0]}
                  </span>
                </div>
                <h3 className="mt-2.5 font-display text-2xl font-semibold text-white">
                  {cat.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/75">{cat.summary}</p>
                {isActive && (
                  <div className="mt-3 pt-1">
                    <Link
                      href={`/products/${cat.slug}/`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-300 hover:text-gold-200"
                    >
                      <span>View Specs &amp; Models</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="perspective-1200 sticky top-28 lg:col-span-7">
          <div
            className="preserve-3d relative overflow-hidden rounded-[28px] border border-white/15 bg-charcoal-900 shadow-2xl transition-all duration-700"
            style={{ transform: "rotateY(-3deg) rotateX(1.5deg)" }}
          >
            <div className="relative aspect-[16/11] w-full overflow-hidden">
              {productCategories.map((cat, idx) => (
                <img
                  key={cat.slug}
                  src={cat.heroImage}
                  alt={cat.heroAlt}
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
                    idx === activeIndex
                      ? "scale-100 opacity-100"
                      : "pointer-events-none scale-105 opacity-0"
                  }`}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/90 via-charcoal-950/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-widest text-gold-300">
                      {activeCat.tagline}
                    </div>
                    <div className="mt-1 font-display text-3xl font-semibold text-white">
                      {activeCat.name}
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Link
                      href={`/products/${activeCat.slug}/`}
                      className="rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-charcoal-950 transition hover:bg-gold-300"
                    >
                      Explore
                    </Link>
                    <a
                      href={buildWhatsAppUrl(activeCat.whatsappEnquiry)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-forest-800 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-forest-700"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>Enquire</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Clean Architectural Brand Marquee
 */
export function BrandMarquee() {
  const items = [
    "Star Plastic (PVC)",
    "Qute (PVC & UPVC)",
    "ARC (UPVC Windows)",
    "Real Plast (UPVC)",
    "Waterproof PVC Doors",
    "Modular PVC Kitchens",
    "UPVC French Windows",
    "Solid Teak Wooden Doors",
    "UV-Stabilized Water Tanks",
    "Puducherry Showroom",
  ];

  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-forest-950 py-3 text-white">
      <div className="animate-marquee flex items-center gap-7">
        {[...items, ...items].map((label, i) => (
          <div key={`${label}-${i}`} className="flex shrink-0 items-center gap-7">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-200/90 sm:text-xs">
              {label}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-gold-400" aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  );
}
