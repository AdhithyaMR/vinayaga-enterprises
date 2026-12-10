import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Compass, Target, Award, ArrowRight, MessageCircle } from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/config/siteConfig";
import { ScrollReveal } from "@/components/ScrollMotion";

export const metadata: Metadata = {
  title: "About Us — Vinayaga Enterprises (Vinayaga Interiors)",
  description:
    "Learn about Vinayaga Enterprises in Puducherry — authorized dealer for Star Plastic, Qute, ARC, and Real Plast offering doors, modular interiors, UPVC windows & water tanks.",
  alternates: { canonical: "/about/" },
};

const highlights = [
  {
    title: "Multi-Category Showroom",
    text: "PVC Doors, PVC Interiors, UPVC Interiors, UPVC Windows, Wooden Doors, and Water Tanks under one roof in Puducherry.",
  },
  {
    title: "Authorized Brand Partnerships",
    text: "Direct dealership support for Star Plastic, Qute, ARC, and Real Plast.",
  },
  {
    title: "Coastal-Climate Focus",
    text: "Materials curated to resist salt-air humidity, heavy monsoon moisture, termites, and UV exposure.",
  },
  {
    title: "Guidance From Selection to Supply",
    text: "Clear guidance on thickness, glass options, hardware compatibility, and measurement coordination.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white pb-16">
      <section className="bg-forest-950 py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">
            Company Profile • {siteConfig.city}
          </span>
          <h1 className="mt-2 font-display text-3xl font-semibold sm:text-5xl">
            About {siteConfig.businessName}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
            Serving homeowners, builders, and contractors in {siteConfig.city} with dependable
            doors, waterproof interiors, architectural UPVC windows, and hygienic water storage.
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-forest-800">
              Who We Are
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold text-charcoal-900">
              {siteConfig.tagline}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-charcoal-700 sm:text-base">
              <strong className="font-semibold text-charcoal-900">{siteConfig.businessName}</strong>{" "}
              ({siteConfig.brandTitle}) is a {siteConfig.city}-based interior and building materials
              enterprise focused on long-lasting, practical, and refined architectural products.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-charcoal-700 sm:text-base">
              Whether you are constructing a new residence, upgrading damp kitchen cabinetry, or
              replacing ageing timber windows with energy-efficient UPVC frames, we provide genuine
              materials from authorized brands—Star Plastic, Qute, ARC, and Real Plast—alongside
              solid wooden entrance doors and multi-layer water tanks.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-charcoal-200 shadow-sm">
              <img
                src={siteConfig.media.heroImage}
                alt={siteConfig.media.heroImageAlt}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Quality Commitment */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6">
        <div className="grid gap-6 md:grid-cols-3">
          <ScrollReveal delayMs={0} direction="scale">
            <div className="h-full rounded-3xl border border-charcoal-200 bg-ivory-50 p-6 shadow-xs">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-900 text-gold-400">
              <Target className="h-5 w-5" />
            </div>
            <h2 className="mt-4 font-display text-2xl font-semibold text-charcoal-900">
              Our Mission
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-charcoal-600">
              To make waterproof, termite-proof, and visually refined doors, interiors, windows, and
              water tanks easily accessible to families and builders across {siteConfig.city} with
              transparent material guidance.
            </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={70} direction="scale">
            <div className="h-full rounded-3xl border border-charcoal-200 bg-ivory-50 p-6 shadow-xs">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-900 text-gold-400">
              <Compass className="h-5 w-5" />
            </div>
            <h2 className="mt-4 font-display text-2xl font-semibold text-charcoal-900">
              Our Vision
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-charcoal-600">
              To be the most trusted building materials and interior solutions partner in{" "}
              {siteConfig.region}, recognized for genuine brand quality, responsive support, and
              thoughtful craftsmanship.
            </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={140} direction="scale">
            <div className="h-full rounded-3xl border border-charcoal-200 bg-ivory-50 p-6 shadow-xs">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-900 text-gold-400">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h2 className="mt-4 font-display text-2xl font-semibold text-charcoal-900">
              Quality Commitment
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-charcoal-600">
              We source exclusively through authorized brand channels—Star Plastic, Qute, ARC, and
              Real Plast—so customers receive verified profile thickness, UV stability, and clean
              factory finishes.
            </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Business Highlights */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6">
        <div className="rounded-3xl border border-charcoal-200 bg-forest-950 p-6 text-white sm:p-10">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">
            <Award className="h-4 w-4" />
            <span>Business Highlights</span>
          </div>
          <h2 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
            Why Homeowners &amp; Builders Work With Us
          </h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {highlights.map((h) => (
              <div key={h.title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <h3 className="font-display text-lg font-semibold text-gold-300">{h.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/80">{h.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/products/"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-gold-400"
            >
              <span>Explore Our Products</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Speak With Our Team</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
