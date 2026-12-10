import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle, Check } from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/config/siteConfig";
import { productCategories } from "@/data/products";
import { ScrollReveal } from "@/components/ScrollMotion";
import { Card3D } from "@/components/Card3D";

export const metadata: Metadata = {
  title: "Products — PVC Doors, UPVC Windows, Interiors & Water Tanks",
  description:
    "Browse all 6 product categories at Vinayaga Enterprises, Puducherry: PVC Doors, PVC Interiors, UPVC Interiors, UPVC Windows, Wooden Doors, and Water Tanks.",
  alternates: { canonical: "/products/" },
};

export default function ProductsPage() {
  return (
    <div className="bg-ivory-50 pb-16">
      {/* Page Header */}
      <section className="border-b border-charcoal-200/70 bg-forest-950 py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">
            Product Catalogue • {siteConfig.city}
          </span>
          <h1 className="mt-2 font-display text-3xl font-semibold sm:text-5xl">
            Doors, Interiors, Windows &amp; Water Tanks
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
            Explore our complete range of waterproof, termite-proof, and architectural building
            materials from Star Plastic, Qute, ARC, and Real Plast.
          </p>

          {/* Quick Jump Category Pills (Great on Mobile!) */}
          <div className="mt-6 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {productCategories.map((cat) => (
              <a
                key={cat.slug}
                href={`#${cat.slug}`}
                className="shrink-0 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:border-gold-400 hover:bg-gold-500 hover:text-white"
              >
                {cat.shortName}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Category Sections */}
      <section className="mx-auto max-w-7xl space-y-8 px-5 pt-10 sm:px-6 sm:pt-14">
        {productCategories.map((cat, idx) => (
          <ScrollReveal key={cat.slug} direction="scale">
            <Card3D>
              <article
                id={cat.slug}
                className="scroll-mt-24 overflow-hidden rounded-3xl border border-charcoal-200 bg-white shadow-sm transition hover:shadow-xl"
              >
            <div className={`grid lg:grid-cols-12 ${idx % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
              <div className={`lg:col-span-5 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                <Link href={`/products/${cat.slug}/`} className="block h-full">
                  <div className="aspect-[16/10] h-full w-full overflow-hidden bg-ivory-100 lg:aspect-auto lg:min-h-[340px]">
                    <img
                      src={cat.heroImage}
                      alt={cat.heroAlt}
                      loading={idx < 2 ? "eager" : "lazy"}
                      className="h-full w-full object-cover transition duration-500 hover:scale-105"
                    />
                  </div>
                </Link>
              </div>

              <div className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    {cat.authorizedBrands.map((b) => (
                      <span
                        key={b}
                        className="rounded-full bg-forest-50 px-3 py-1 text-[11px] font-semibold text-forest-900 ring-1 ring-forest-900/10"
                      >
                        {b}
                      </span>
                    ))}
                  </div>

                  <h2 className="mt-3 font-display text-2xl font-semibold text-charcoal-900 sm:text-3xl">
                    {cat.name}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-gold-600">{cat.tagline}</p>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal-600">
                    {cat.fullDescription}
                  </p>

                  {/* Models Preview */}
                  <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
                    {cat.models.map((m) => (
                      <div
                        key={m.name}
                        className="rounded-xl border border-charcoal-200/80 bg-ivory-50 p-3"
                      >
                        <div className="text-xs font-semibold text-charcoal-900">{m.name}</div>
                        <div className="mt-1 text-[11px] text-forest-800">{m.finishType}</div>
                      </div>
                    ))}
                  </div>

                  {/* Key Specs Highlights */}
                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-charcoal-700">
                    {cat.applications.map((app) => (
                      <span key={app} className="inline-flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 text-forest-800" />
                        {app}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-3 border-t border-charcoal-200/70 pt-5 sm:flex-row">
                  <Link
                    href={`/products/${cat.slug}/`}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-forest-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-forest-800"
                  >
                    <span>Explore Specs, Colors &amp; Gallery</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={buildWhatsAppUrl(cat.whatsappEnquiry)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-forest-900/20 bg-forest-50 px-5 py-3 text-sm font-semibold text-forest-900 transition hover:bg-forest-100"
                  >
                    <MessageCircle className="h-4 w-4 text-forest-800" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                </div>
              </div>
            </div>
              </article>
            </Card3D>
          </ScrollReveal>
        ))}
      </section>
    </div>
  );
}
