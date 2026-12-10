import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MessageCircle, Check, Sparkles, Layers } from "lucide-react";
import { productCategories, getCategoryBySlug } from "@/data/products";
import { buildWhatsAppUrl, siteConfig } from "@/config/siteConfig";
import { ProductGallery } from "@/components/ProductGallery";

export function generateStaticParams() {
  return productCategories.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cat = getCategoryBySlug(slug);
  if (!cat) return {};
  return {
    title: cat.seoTitle,
    description: cat.seoDescription,
    alternates: { canonical: `/products/${cat.slug}/` },
  };
}

export default async function ProductCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  return (
    <div className="bg-white pb-16">
      {/* Breadcrumb & Hero Summary */}
      <section className="border-b border-charcoal-200/70 bg-ivory-50 py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Link
            href="/products/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest-900 hover:text-gold-600"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to All Products</span>
          </Link>

          <div className="mt-5 grid items-start gap-8 lg:grid-cols-12">
            {/* Gallery */}
            <div className="lg:col-span-6">
              <ProductGallery items={category.gallery} />
            </div>

            {/* Product Details */}
            <div className="lg:col-span-6">
              <div className="flex flex-wrap gap-2">
                {category.authorizedBrands.map((b) => (
                  <span
                    key={b}
                    className="rounded-full bg-forest-900 px-3 py-1 text-xs font-semibold text-gold-300"
                  >
                    {b}
                  </span>
                ))}
              </div>

              <h1 className="mt-3 font-display text-3xl font-semibold text-charcoal-900 sm:text-4xl">
                {category.name}
              </h1>
              <p className="mt-1.5 text-sm font-semibold text-gold-600">{category.tagline}</p>
              <p className="mt-4 text-sm leading-relaxed text-charcoal-700 sm:text-base">
                {category.fullDescription}
              </p>

              {/* Colors */}
              <div className="mt-6">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-charcoal-500">
                  Available Colors &amp; Finishes
                </h2>
                <div className="mt-2.5 flex flex-wrap gap-2.5">
                  {category.colors.map((color) => (
                    <div
                      key={color.name}
                      className="inline-flex items-center gap-2 rounded-xl border border-charcoal-200 bg-white px-3 py-1.5 text-xs font-medium text-charcoal-800"
                    >
                      <span
                        className="h-4 w-4 rounded-full border border-charcoal-300"
                        style={{ backgroundColor: color.hex }}
                        aria-hidden="true"
                      />
                      <span>{color.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Applications */}
              <div className="mt-6">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-charcoal-500">
                  Recommended Applications
                </h2>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {category.applications.map((app) => (
                    <div
                      key={app}
                      className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-xs font-medium text-charcoal-800 ring-1 ring-charcoal-200"
                    >
                      <Check className="h-3.5 w-3.5 shrink-0 text-forest-800" />
                      <span>{app}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTAs */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href={buildWhatsAppUrl(category.whatsappEnquiry)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-forest-800 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-forest-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Enquire {category.shortName} on WhatsApp</span>
                </a>
                <Link
                  href="/contact/"
                  className="inline-flex items-center justify-center rounded-xl bg-forest-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-forest-800"
                >
                  Request Site Visit
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Models, Designs & Specifications */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            {/* Available Models */}
            <div>
              <h2 className="flex items-center gap-2 font-display text-2xl font-semibold text-charcoal-900">
                <Layers className="h-5 w-5 text-forest-800" />
                <span>Available Models</span>
              </h2>
              <div className="mt-4 space-y-3">
                {category.models.map((model) => (
                  <div
                    key={model.name}
                    className="rounded-2xl border border-charcoal-200 bg-ivory-50 p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold text-charcoal-900">
                        {model.name}
                      </h3>
                      <span className="rounded-full bg-gold-50 px-3 py-1 text-xs font-semibold text-gold-600 ring-1 ring-gold-500/30">
                        {model.finishType}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal-600">
                      {model.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Design Options */}
            <div>
              <h2 className="flex items-center gap-2 font-display text-2xl font-semibold text-charcoal-900">
                <Sparkles className="h-5 w-5 text-gold-600" />
                <span>Popular Design Styles</span>
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {category.designs.map((design) => (
                  <div
                    key={design}
                    className="flex items-center gap-2.5 rounded-xl border border-charcoal-200 bg-white p-4 text-sm font-medium text-charcoal-800"
                  >
                    <span className="h-2 w-2 rounded-full bg-gold-500" />
                    <span>{design}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Technical Specifications Table */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-charcoal-200 bg-ivory-50 p-6 sm:p-7">
              <h2 className="font-display text-2xl font-semibold text-charcoal-900">
                Technical Specifications
              </h2>
              <p className="mt-1 text-xs text-charcoal-600">
                Standard specifications available at {siteConfig.businessName}, {siteConfig.city}.
              </p>

              <dl className="mt-5 divide-y divide-charcoal-200/80">
                {category.specifications.map((spec) => (
                  <div key={spec.label} className="py-3.5">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-charcoal-500">
                      {spec.label}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-charcoal-900">{spec.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 rounded-2xl bg-forest-900 p-5 text-white">
                <div className="text-sm font-semibold">Need Custom Sizes?</div>
                <p className="mt-1 text-xs leading-relaxed text-white/80">
                  Share your rough width &amp; height measurements on WhatsApp and our team in{" "}
                  {siteConfig.city} will guide you with suitable options.
                </p>
                <a
                  href={buildWhatsAppUrl(category.whatsappEnquiry)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gold-500 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-gold-400"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send Dimensions on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
