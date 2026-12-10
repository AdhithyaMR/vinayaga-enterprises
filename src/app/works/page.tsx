import type { Metadata } from "next";
import { Check, MessageCircle } from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/config/siteConfig";
import { beforeAfterShowcase } from "@/data/works";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { WorksGallery } from "@/components/WorksGallery";

export const metadata: Metadata = {
  title: "Our Works & Project Portfolio",
  description:
    "Explore PVC doors, modular PVC & UPVC interiors, UPVC windows, wooden doors, and water tank showcase installations by Vinayaga Enterprises in Puducherry.",
  alternates: { canonical: "/works/" },
};

export default function WorksPage() {
  return (
    <div className="bg-ivory-50 pb-16">
      <section className="bg-forest-950 py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">
            Project Portfolio • {siteConfig.city}
          </span>
          <h1 className="mt-2 font-display text-3xl font-semibold sm:text-5xl">
            Our Works &amp; Showcase Installations
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
            Filter sample residential and commercial applications by product category, inspect full
            images in lightbox view, and explore our before-and-after renovation comparison.
          </p>
        </div>
      </section>

      {/* Before & After Comparison */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 sm:pt-14">
        <div className="rounded-3xl border border-charcoal-200 bg-white p-5 shadow-xs sm:p-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="rounded-full bg-gold-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-600 ring-1 ring-gold-500/30">
                Before &amp; After Comparison
              </span>
              <h2 className="mt-3 font-display text-2xl font-semibold text-charcoal-900 sm:text-3xl">
                {beforeAfterShowcase.title}
              </h2>
              <p className="mt-1 text-xs font-medium text-forest-800">
                {beforeAfterShowcase.location}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-charcoal-600">
                {beforeAfterShowcase.description}
              </p>
              <ul className="mt-4 space-y-2 text-sm text-charcoal-700">
                {beforeAfterShowcase.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest-800" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a
                href={buildWhatsAppUrl(
                  "Hello Vinayaga Enterprises (Puducherry), I would like to discuss a kitchen/interior renovation."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-forest-900 px-5 py-3 text-xs font-semibold text-white transition hover:bg-forest-800"
              >
                <MessageCircle className="h-4 w-4 text-gold-400" />
                <span>Plan Your Renovation</span>
              </a>
            </div>
            <div className="lg:col-span-7">
              <BeforeAfterSlider
                beforeImage={beforeAfterShowcase.beforeImage}
                beforeAlt={beforeAfterShowcase.beforeAlt}
                afterImage={beforeAfterShowcase.afterImage}
                afterAlt={beforeAfterShowcase.afterAlt}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filterable Works Gallery */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6">
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl font-semibold text-charcoal-900 sm:text-3xl">
              Category Gallery
            </h2>
            <p className="mt-1 text-xs text-charcoal-500">
              Sample showcase entries — replace with your site photography as projects complete.
            </p>
          </div>
        </div>
        <WorksGallery />
      </section>
    </div>
  );
}
