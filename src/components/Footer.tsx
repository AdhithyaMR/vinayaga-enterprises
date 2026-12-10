import Link from "next/link";
import { MapPin, Phone, Mail, Clock, Instagram, ArrowUpRight } from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/config/siteConfig";
import { productCategories } from "@/data/products";

export function Footer() {
  return (
    <footer className="border-t border-charcoal-800 bg-charcoal-950 pb-28 text-white md:pb-12">
      <div className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:pt-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Intro */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-900 text-gold-400 ring-1 ring-gold-500/40">
                <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
                  <path
                    d="M6 26V8L16 4L26 8V26"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M11 26V13H21V26"
                    stroke="#FFFFFF"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div>
                <div className="font-display text-xl font-semibold text-white">
                  {siteConfig.businessName}
                </div>
                <div className="text-xs font-medium uppercase tracking-[0.15em] text-gold-400">
                  {siteConfig.brandTitle} • {siteConfig.city}
                </div>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-charcoal-200/80">
              {siteConfig.tagline} Supplying waterproof PVC &amp; UPVC doors, modular interiors,
              multi-chamber UPVC windows, solid wooden doors, and UV-stabilized water tanks across{" "}
              {siteConfig.city}.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {siteConfig.brandPartners.map((brand) => (
                <span
                  key={brand.id}
                  className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-gold-200"
                >
                  {brand.name}
                </span>
              ))}
            </div>
          </div>

          {/* Product Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-base font-semibold text-white">Products</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-charcoal-200/80">
              {productCategories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/products/${cat.slug}/`}
                    className="inline-flex items-center gap-1.5 transition hover:text-gold-400"
                  >
                    <span>{cat.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-base font-semibold text-white">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-charcoal-200/80">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition hover:text-gold-400">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-base font-semibold text-white">
              Showroom &amp; Enquiries
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-charcoal-200/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <span>{siteConfig.contact.fullAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold-400" />
                <a href={siteConfig.contact.phoneHref} className="hover:text-gold-400">
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-gold-400" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="break-all hover:text-gold-400"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <span>{siteConfig.contact.workingHours[0].hours}</span>
              </li>
            </ul>

            <div className="mt-5 flex items-center gap-3">
              <a
                href={siteConfig.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white transition hover:border-gold-400/60 hover:text-gold-400"
              >
                <Instagram className="h-4 w-4" />
                Instagram
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-forest-800 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-forest-700"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-charcoal-400 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {siteConfig.businessName} ({siteConfig.brandTitle}),{" "}
            {siteConfig.city}. All rights reserved.
          </p>
          <p className="text-charcoal-400/90">
            Authorized Dealer: Star Plastic • Qute • ARC • Real Plast
          </p>
        </div>
      </div>
    </footer>
  );
}
