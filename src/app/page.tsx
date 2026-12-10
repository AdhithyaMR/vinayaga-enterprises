import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Droplets,
  Ruler,
  Sparkles,
  Check,
  MessageCircle,
  MapPin,
  Quote,
  ArrowUpRight,
} from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/config/siteConfig";
import { productCategories } from "@/data/products";
import { workProjects, beforeAfterShowcase } from "@/data/works";
import { BrandLogo } from "@/components/BrandLogo";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { Card3D } from "@/components/Card3D";
import {
  HeroScrollStage,
  BrandMarquee,
  StickyScrollShowcase,
  ScrollReveal,
} from "@/components/ScrollMotion";

const whyChooseItems = [
  {
    icon: ShieldCheck,
    title: "Authorized Brand Supply",
    description:
      "Genuine factory-sourced profiles and panels from Star Plastic, Qute, ARC, and Real Plast.",
  },
  {
    icon: Droplets,
    title: "Coastal Puducherry Durability",
    description:
      "100% waterproof, termite-proof, and UV-stabilized materials suited to coastal humidity.",
  },
  {
    icon: Ruler,
    title: "Tailored Site Measurements",
    description:
      "Precision sizing for doors, modular kitchens, wardrobes, and multi-chamber UPVC windows.",
  },
  {
    icon: Sparkles,
    title: "Complete Home Solutions",
    description:
      "One trusted destination in Puducherry for doors, interiors, windows, and overhead water tanks.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* 1. CINEMATIC 3D SCROLL-VANISHING HERO */}
      <HeroScrollStage
        imageSrc={siteConfig.media.heroImage}
        imageAlt={siteConfig.media.heroImageAlt}
      >
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-gold-200 backdrop-blur-md">
              <MapPin className="h-3.5 w-3.5 text-gold-400" />
              <span>
                {siteConfig.businessName} • {siteConfig.city}
              </span>
            </div>

            <h1 className="mt-5 font-display text-[36px] font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[62px]">
              Quality Doors.{" "}
              <span className="bg-gradient-to-r from-gold-200 via-gold-400 to-gold-200 bg-clip-text text-transparent">
                Beautiful Interiors.
              </span>{" "}
              Better Living.
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:mt-5 sm:text-lg">
              Puducherry’s dedicated showroom for waterproof PVC Doors, modular PVC &amp; UPVC
              Interiors, multi-chamber UPVC Windows, solid Wooden Doors, and UV-stabilized Water
              Tanks.
            </p>

            {/* Clean Thumb-Friendly CTAs */}
            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center">
              <Link
                href="/products/"
                className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-gold-500 px-6 py-4 text-sm font-bold text-white shadow-lg transition hover:bg-gold-400 active:scale-[0.98]"
              >
                <span>Explore Products</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <div className="grid grid-cols-2 gap-3 sm:flex sm:items-center">
                <Link
                  href="/contact/"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-5 py-4 text-sm font-semibold text-white backdrop-blur-md transition hover:border-gold-400 hover:bg-white/20"
                >
                  <span>Get a Quote</span>
                </Link>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-forest-800 px-5 py-4 text-sm font-semibold text-white shadow-lg transition hover:bg-forest-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Authorized Brand Chips */}
            <div className="mt-8 border-t border-white/15 pt-5 sm:mt-10 sm:pt-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-300">
                Authorized Dealer For
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2 sm:gap-3">
                {siteConfig.brandPartners.map((brand) => (
                  <Link
                    key={brand.id}
                    href={`/brands/#${brand.id}`}
                    className="rounded-xl border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md transition hover:border-gold-400/60 hover:text-gold-200 sm:text-sm"
                  >
                    {brand.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Floating 3D Glass Highlight Card (Desktop right) */}
          <div className="hidden lg:col-span-4 lg:block">
            <div className="perspective-1200">
              <div className="animate-float-3d preserve-3d rounded-[28px] border border-white/15 bg-charcoal-950/80 p-6 shadow-2xl backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-forest-900 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-300">
                    6 Core Categories
                  </span>
                  <span className="text-xs font-semibold text-white/70">Puducherry</span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  {productCategories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/products/${cat.slug}/`}
                      className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-2 transition hover:border-gold-400/40 hover:bg-white/10"
                    >
                      <div className="aspect-[16/10] overflow-hidden rounded-xl">
                        <img
                          src={cat.heroImage}
                          alt={cat.shortName}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="mt-2 px-1 text-[11px] font-semibold text-white">
                        {cat.shortName}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </HeroScrollStage>

      {/* 2. ARCHITECTURAL MARQUEE */}
      <BrandMarquee />

      {/* 3. INTERACTIVE 3D SHOWCASE (Mobile Swipeable Coverflow + Desktop Pinned 3D Stage) */}
      <StickyScrollShowcase />

      {/* 4. CLEAN BENTO PRODUCT CATALOGUE (No loud coloured borders, spacious mobile rhythm) */}
      <section className="bg-ivory-50 py-14 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="inline-flex items-center rounded-full bg-forest-100 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-forest-900">
                  Complete Catalogue
                </span>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-charcoal-900 sm:text-5xl">
                  Built for Modern Puducherry Homes
                </h2>
              </div>
              <Link
                href="/products/"
                className="group inline-flex items-center gap-2 self-start rounded-full border border-charcoal-300 bg-white px-5 py-2.5 text-xs font-semibold text-charcoal-900 transition hover:border-forest-900 hover:bg-forest-900 hover:text-white sm:self-auto"
              >
                <span>View All 6 Categories</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-12">
            {productCategories.map((cat, idx) => {
              const isHeroBento = idx < 2;
              return (
                <ScrollReveal
                  key={cat.slug}
                  delayMs={idx * 45}
                  direction="scale"
                  className={isHeroBento ? "lg:col-span-6" : "lg:col-span-3"}
                >
                  <Card3D>
                    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-charcoal-200/80 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl">
                      <Link
                        href={`/products/${cat.slug}/`}
                        className={`relative block overflow-hidden bg-ivory-100 ${
                          isHeroBento ? "aspect-[16/10]" : "aspect-[16/11] lg:aspect-[4/3]"
                        }`}
                      >
                        <img
                          src={cat.heroImage}
                          alt={cat.heroAlt}
                          loading="lazy"
                          className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/55 via-transparent to-transparent" />
                        <div className="absolute left-3.5 top-3.5 rounded-full border border-white/15 bg-charcoal-950/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-gold-200 backdrop-blur-md">
                          {cat.authorizedBrands[0]}
                        </div>
                        <span className="absolute bottom-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-charcoal-950 shadow-md transition duration-300 group-hover:scale-110">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </Link>

                      <div className="flex flex-1 flex-col p-5 sm:p-6">
                        <Link href={`/products/${cat.slug}/`}>
                          <h3 className="font-display text-xl font-semibold text-charcoal-900 transition group-hover:text-forest-900">
                            {cat.name}
                          </h3>
                        </Link>
                        <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal-600 line-clamp-3">
                          {cat.summary}
                        </p>

                        <div className="mt-4 flex items-center gap-1.5">
                          {cat.colors.slice(0, 4).map((c) => (
                            <span
                              key={c.name}
                              title={c.name}
                              className="h-3.5 w-3.5 rounded-full border border-charcoal-300"
                              style={{ backgroundColor: c.hex }}
                            />
                          ))}
                        </div>

                        <div className="mt-5 flex items-center gap-2.5 border-t border-charcoal-200/70 pt-4">
                          <Link
                            href={`/products/${cat.slug}/`}
                            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-forest-900 px-4 py-3 text-xs font-semibold text-white transition hover:bg-forest-800"
                          >
                            <span>View Models</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                          <a
                            href={buildWhatsAppUrl(cat.whatsappEnquiry)}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`WhatsApp enquiry for ${cat.name}`}
                            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-forest-900/20 bg-forest-50 px-4 py-3 text-xs font-semibold text-forest-900 transition hover:bg-forest-100"
                          >
                            <MessageCircle className="h-3.5 w-3.5 text-forest-800" />
                            <span>Enquire</span>
                          </a>
                        </div>
                      </div>
                    </article>
                  </Card3D>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. GLASSMORPHIC BRAND PARTNERS STAGE */}
      <section className="relative overflow-hidden bg-forest-950 py-14 text-white sm:py-24">
        <div className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-forest-700/20 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-gold-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
          <ScrollReveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center rounded-full border border-gold-400/30 bg-white/5 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-300">
                Trusted Material Partners
              </span>
              <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-5xl">
                Authorized Brand Partners
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
                Every door, window, and interior panel is sourced directly from recognized PVC and
                UPVC manufacturing brands.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.brandPartners.map((brand, idx) => (
              <ScrollReveal key={brand.id} delayMs={idx * 55} direction="scale">
                <Card3D>
                  <div className="flex h-full flex-col justify-between rounded-3xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-xl transition hover:border-gold-400/40">
                    <div>
                      <div className="rounded-2xl bg-white p-3.5 shadow-sm">
                        <BrandLogo brand={brand} compact />
                      </div>
                      <p className="mt-4 text-sm leading-relaxed text-white/80">{brand.summary}</p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {brand.categories.map((cat) => (
                          <span
                            key={cat}
                            className="rounded-lg border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-gold-200"
                          >
                            {cat}
                          </span>
                        ))}
                      </div>
                    </div>
                    <Link
                      href={`/brands/#${brand.id}`}
                      className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold-300 transition hover:text-gold-200"
                    >
                      <span>Explore {brand.name}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </Card3D>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BEFORE & AFTER INTERACTIVE SPLIT */}
      <section className="bg-[#FFFDF9] py-14 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <ScrollReveal>
                <span className="inline-flex items-center rounded-full bg-gold-50 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-600 ring-1 ring-gold-500/30">
                  Interactive Comparison
                </span>
                <h2 className="mt-3 font-display text-3xl font-semibold text-charcoal-900 sm:text-4xl">
                  See the Transformation
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-charcoal-600 sm:text-base">
                  {beforeAfterShowcase.description}
                </p>
                <ul className="mt-5 space-y-2.5">
                  {beforeAfterShowcase.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-charcoal-700">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-forest-100 text-forest-800">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-7">
                  <Link
                    href="/works/"
                    className="inline-flex items-center gap-2 rounded-2xl bg-forest-900 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-forest-800"
                  >
                    <span>Open Full Works Gallery</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-7">
              <ScrollReveal direction="scale">
                <div className="rounded-3xl border border-charcoal-200 bg-ivory-50 p-3 shadow-lg sm:p-4">
                  <BeforeAfterSlider
                    beforeImage={beforeAfterShowcase.beforeImage}
                    beforeAlt={beforeAfterShowcase.beforeAlt}
                    afterImage={beforeAfterShowcase.afterImage}
                    afterAlt={beforeAfterShowcase.afterAlt}
                  />
                </div>
              </ScrollReveal>
            </div>
          </div>

          {/* 3 Highlighted Works */}
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {workProjects.slice(0, 3).map((work, idx) => (
              <ScrollReveal key={work.id} delayMs={idx * 55} direction="scale">
                <Card3D>
                  <Link
                    href="/works/"
                    className="group block overflow-hidden rounded-3xl border border-charcoal-200 bg-ivory-50 shadow-sm transition duration-300 hover:shadow-xl"
                  >
                    <div className="aspect-[16/10] overflow-hidden">
                      <img
                        src={work.image}
                        alt={work.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-forest-800">
                        {work.category} • {work.brandUsed}
                      </div>
                      <h3 className="mt-1 font-display text-lg font-semibold text-charcoal-900">
                        {work.title}
                      </h3>
                    </div>
                  </Link>
                </Card3D>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. WHY CHOOSE US */}
      <section className="bg-architectural-grid bg-ivory-50 py-14 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <ScrollReveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center rounded-full bg-forest-900 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-300">
                Why Choose {siteConfig.businessName}
              </span>
              <h2 className="mt-3 font-display text-3xl font-semibold text-charcoal-900 sm:text-5xl">
                Dependable Materials, Honest Guidance
              </h2>
            </div>
          </ScrollReveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whyChooseItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <ScrollReveal key={item.title} delayMs={idx * 55} direction="scale">
                  <Card3D>
                    <div className="h-full rounded-3xl border border-charcoal-200 bg-white p-6 shadow-sm">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-900 text-gold-400 shadow-sm">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-5 font-display text-xl font-semibold text-charcoal-900">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-charcoal-600">
                        {item.description}
                      </p>
                    </div>
                  </Card3D>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. CUSTOMER TESTIMONIALS (Mobile Snap Carousel) */}
      <section className="border-t border-charcoal-200/70 bg-[#FFFDF9] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                  Client Feedback
                </span>
                <h2 className="mt-2 font-display text-3xl font-semibold text-charcoal-900 sm:text-4xl">
                  Homeowners Across Puducherry
                </h2>
              </div>
              <p className="text-xs text-charcoal-500">
                Sample slots — update verified client reviews in{" "}
                <code className="rounded bg-ivory-100 px-1.5 py-0.5 text-forest-900">
                  siteConfig.ts
                </code>
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 no-scrollbar md:grid md:grid-cols-3 md:overflow-visible">
            {siteConfig.testimonials.map((t, idx) => (
              <ScrollReveal
                key={t.id}
                delayMs={idx * 55}
                className="min-w-[85%] snap-start sm:min-w-[60%] md:min-w-0"
              >
                <div className="h-full rounded-3xl border border-charcoal-200 bg-ivory-50 p-6 shadow-xs">
                  <Quote className="h-6 w-6 text-gold-500" />
                  <p className="mt-4 text-sm leading-relaxed text-charcoal-700">{t.quote}</p>
                  <div className="mt-5 border-t border-charcoal-200/70 pt-4">
                    <div className="text-sm font-semibold text-charcoal-900">{t.name}</div>
                    <div className="text-xs text-charcoal-500">
                      {t.location} • {t.category}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CLEAN CTA CARD */}
      <section className="bg-ivory-50 py-14 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <ScrollReveal direction="scale">
            <div className="relative overflow-hidden rounded-[30px] border border-forest-800/30 bg-gradient-to-br from-forest-950 via-forest-900 to-charcoal-950 px-6 py-12 text-white shadow-2xl sm:px-14 sm:py-16">
              <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-gold-500/15 blur-3xl" />
              <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
                    Planning a New Home or Renovation in {siteConfig.city}?
                  </span>
                  <h2 className="mt-2 font-display text-3xl font-semibold text-white sm:text-5xl">
                    Request a Free Site Visit &amp; Material Estimate
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
                    Share your door sizes, window openings, kitchen dimensions, or water tank
                    capacities and receive tailored product guidance from{" "}
                    {siteConfig.businessName}.
                  </p>
                </div>
                <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                  <Link
                    href="/contact/"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gold-500 px-6 py-4 text-sm font-bold text-white shadow-lg transition hover:bg-gold-400"
                  >
                    <span>Get a Quote</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-6 py-4 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
                  >
                    <MessageCircle className="h-4 w-4 text-gold-300" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
