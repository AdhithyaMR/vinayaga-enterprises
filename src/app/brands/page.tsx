import type { Metadata } from "next";
import Link from "next/link";
import { Check, MessageCircle, FileDown, ArrowRight } from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/config/siteConfig";
import { BrandLogo } from "@/components/BrandLogo";
import { ScrollReveal } from "@/components/ScrollMotion";

export const metadata: Metadata = {
  title: "Our Authorized Brands — Star Plastic, Qute, ARC & Real Plast",
  description:
    "Vinayaga Enterprises in Puducherry is an authorized dealer of Star Plastic (PVC), Qute (PVC & UPVC), ARC (UPVC), and Real Plast (UPVC).",
  alternates: { canonical: "/brands/" },
};

export default function BrandsPage() {
  return (
    <div className="bg-ivory-50 pb-16">
      <section className="bg-forest-950 py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">
            Authorized Dealership • {siteConfig.city}
          </span>
          <h1 className="mt-2 font-display text-3xl font-semibold sm:text-5xl">
            Our Brand Partners
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
            We partner directly with trusted PVC and UPVC manufacturers to ensure authentic
            profiles, consistent board thickness, and dependable finish quality.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-8 px-4 pt-10 sm:px-6 sm:pt-14">
        {siteConfig.brandPartners.map((brand) => (
          <ScrollReveal key={brand.id} direction="scale">
            <article
              id={brand.id}
              className="scroll-mt-24 rounded-3xl border border-charcoal-200 bg-white p-6 shadow-sm transition hover:shadow-xl sm:p-8"
            >
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <BrandLogo brand={brand} />
                <p className="mt-2 text-sm font-semibold text-forest-800">{brand.tagline}</p>
                <p className="mt-3 text-sm leading-relaxed text-charcoal-600 sm:text-base">
                  {brand.summary}
                </p>

                <div className="mt-5">
                  <div className="text-xs font-semibold uppercase tracking-wider text-charcoal-500">
                    Supplied Product Categories
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {brand.categories.map((cat) => (
                      <span
                        key={cat}
                        className="rounded-full bg-forest-50 px-3.5 py-1.5 text-xs font-semibold text-forest-900 ring-1 ring-forest-900/15"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>

                <ul className="mt-5 space-y-2">
                  {brand.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-charcoal-700">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest-800" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Brand Catalogue Section */}
              <div className="flex flex-col justify-between rounded-2xl border border-gold-500/30 bg-ivory-50 p-5 sm:p-6 lg:col-span-5">
                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-gold-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-600">
                    <FileDown className="h-3.5 w-3.5" />
                    <span>Brand Catalogue &amp; Samples</span>
                  </div>
                  <h2 className="mt-3 font-display text-xl font-semibold text-charcoal-900">
                    {brand.name} Shade &amp; Profile Catalogue
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-600">
                    {brand.catalogueNote}
                  </p>
                </div>

                <div className="mt-6 space-y-2.5">
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Vinayaga Enterprises (Puducherry), please send the latest ${brand.name} catalogue and shade card.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-forest-800 px-4 py-3 text-sm font-semibold text-white transition hover:bg-forest-700"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Request {brand.name} Catalogue</span>
                  </a>
                  <Link
                    href="/products/"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-charcoal-300 bg-white px-4 py-2.5 text-xs font-semibold text-charcoal-800 transition hover:bg-ivory-100"
                  >
                    <span>Browse Related Products</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
            </article>
          </ScrollReveal>
        ))}
      </section>
    </div>
  );
}
