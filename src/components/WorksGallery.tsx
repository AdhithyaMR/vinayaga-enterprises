"use client";

import { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight, Maximize2, MessageCircle, Check } from "lucide-react";
import { workCategories, workProjects, WorkProject } from "@/data/works";
import { buildWhatsAppUrl } from "@/config/siteConfig";
import { ScrollReveal } from "@/components/ScrollMotion";
import { Card3D } from "@/components/Card3D";

export function WorksGallery() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered: WorkProject[] =
    selectedCategory === "All"
      ? workProjects
      : workProjects.filter((w) => w.category === selectedCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight")
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % filtered.length));
      if (e.key === "ArrowLeft")
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, filtered.length]);

  const activeWork = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <div>
      {/* Mobile-friendly horizontal scrollable category filters */}
      <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar" role="tablist" aria-label="Filter projects by category">
        {workCategories.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setSelectedCategory(cat);
                setLightboxIndex(null);
              }}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                active
                  ? "bg-forest-900 text-white shadow-sm"
                  : "border border-charcoal-200 bg-white text-charcoal-700 hover:border-forest-800 hover:text-forest-900"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Portfolio Grid */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((work, idx) => (
          <ScrollReveal key={work.id} delayMs={idx * 45} direction="scale">
            <Card3D>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-charcoal-200 bg-white shadow-sm transition duration-300 hover:shadow-xl">
            <button
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="relative aspect-[16/10] w-full overflow-hidden bg-ivory-100 text-left focus:outline-none"
              aria-label={`Open full view of ${work.title}`}
            >
              <img
                src={work.image}
                alt={work.imageAlt}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-charcoal-950/75 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
                <Maximize2 className="h-3 w-3 text-gold-400" />
                View
              </span>
              <span className="absolute left-3 top-3 rounded-full bg-forest-900/90 px-3 py-1 text-[11px] font-semibold text-gold-200">
                {work.category}
              </span>
            </button>

            <div className="flex flex-1 flex-col p-5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-gold-600">
                {work.brandUsed} • {work.location}
              </div>
              <h3 className="mt-1 font-display text-xl font-semibold text-charcoal-900">
                {work.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-600">{work.summary}</p>

              <ul className="mt-4 space-y-1.5 border-t border-charcoal-200/70 pt-3.5 text-xs text-charcoal-700">
                {work.scope.map((s) => (
                  <li key={s} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest-800" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
              </article>
            </Card3D>
          </ScrollReveal>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeWork && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal-950/90 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={activeWork.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-charcoal-950/75 text-white transition hover:bg-charcoal-950"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-[16/10] w-full bg-charcoal-950">
              <img
                src={activeWork.image}
                alt={activeWork.imageAlt}
                className="h-full w-full object-cover"
              />
              {filtered.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev === null ? 0 : (prev - 1 + filtered.length) % filtered.length
                      )
                    }
                    aria-label="Previous project image"
                    className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-charcoal-950/70 text-white hover:bg-charcoal-950"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev === null ? 0 : (prev + 1) % filtered.length
                      )
                    }
                    aria-label="Next project image"
                    className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-charcoal-950/70 text-white hover:bg-charcoal-950"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-gold-600">
                  {activeWork.category} • {activeWork.brandUsed}
                </div>
                <h3 className="mt-1 font-display text-xl font-semibold text-charcoal-900">
                  {activeWork.title}
                </h3>
                <p className="mt-1 text-xs text-charcoal-600 sm:text-sm">{activeWork.summary}</p>
              </div>
              <a
                href={buildWhatsAppUrl(
                  `Hello Vinayaga Enterprises (Puducherry), I saw "${activeWork.title}" in your works gallery and would like a similar quote.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-forest-800 px-4 py-3 text-xs font-semibold text-white transition hover:bg-forest-700"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Request Similar Quote</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
