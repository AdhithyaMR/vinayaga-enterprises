import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, Instagram, MessageCircle, ExternalLink } from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/config/siteConfig";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact Us — Puducherry Showroom & Quote Enquiries",
  description:
    "Contact Vinayaga Enterprises in Puducherry for PVC Doors, PVC & UPVC Interiors, UPVC Windows, Wooden Doors, and Water Tanks. Request a quote or WhatsApp enquiry.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <div className="bg-ivory-50 pb-16">
      <section className="bg-forest-950 py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">
            Get In Touch • {siteConfig.city}
          </span>
          <h1 className="mt-2 font-display text-3xl font-semibold sm:text-5xl">
            Contact {siteConfig.businessName}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
            Visit our {siteConfig.city} showroom, send your measurements on WhatsApp, or submit your
            project requirement using the enquiry form below.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 sm:pt-14">
        {/* Placeholder Notice Banner (for owner configuration) */}
        <div className="mb-8 rounded-2xl border border-gold-500/40 bg-gold-50 px-4 py-3 text-xs font-medium text-charcoal-800">
          <strong>Configuration Note:</strong> {siteConfig.contact.isPlaceholderNotice}
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Information Cards */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-3xl border border-charcoal-200 bg-white p-6 shadow-xs">
              <h2 className="font-display text-2xl font-semibold text-charcoal-900">
                Showroom Details
              </h2>

              <div className="mt-5 space-y-4 text-sm text-charcoal-700">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-forest-800" />
                  <div>
                    <div className="font-semibold text-charcoal-900">Address</div>
                    <p className="mt-0.5 leading-relaxed">{siteConfig.contact.fullAddress}</p>
                    <a
                      href={siteConfig.contact.googleMapsDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-forest-900 hover:text-gold-600"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-forest-800" />
                  <div>
                    <div className="font-semibold text-charcoal-900">Phone</div>
                    <a
                      href={siteConfig.contact.phoneHref}
                      className="mt-0.5 block font-medium text-forest-900 hover:text-gold-600"
                    >
                      {siteConfig.contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-forest-800" />
                  <div>
                    <div className="font-semibold text-charcoal-900">Email</div>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="mt-0.5 block break-all text-charcoal-700 hover:text-forest-900"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-forest-800" />
                  <div>
                    <div className="font-semibold text-charcoal-900">Working Hours</div>
                    <ul className="mt-1 space-y-0.5 text-xs text-charcoal-600">
                      {siteConfig.contact.workingHours.map((wh) => (
                        <li key={wh.days}>
                          <span className="font-semibold text-charcoal-800">{wh.days}:</span>{" "}
                          {wh.hours}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-charcoal-200/80 pt-5">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-forest-800 px-4 py-3 text-xs font-semibold text-white transition hover:bg-forest-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={siteConfig.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-charcoal-300 bg-ivory-50 px-4 py-3 text-xs font-semibold text-charcoal-900 transition hover:border-forest-800"
                >
                  <Instagram className="h-4 w-4 text-forest-900" />
                  <span>Instagram</span>
                </a>
              </div>
            </div>

            {/* Google Maps Integration */}
            <div className="overflow-hidden rounded-3xl border border-charcoal-200 bg-white shadow-xs">
              <div className="border-b border-charcoal-200 px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-charcoal-700">
                Puducherry Location Map
              </div>
              <div className="aspect-[16/10] w-full bg-ivory-100">
                <iframe
                  title={`${siteConfig.businessName} Puducherry Location Map`}
                  src={siteConfig.contact.googleMapsEmbedUrl}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-charcoal-200 bg-white p-6 shadow-xs sm:p-8">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
                Quick Quote Form
              </span>
              <h2 className="mt-1.5 font-display text-2xl font-semibold text-charcoal-900 sm:text-3xl">
                Send Your Requirement
              </h2>
              <p className="mt-2 text-sm text-charcoal-600">
                Fill in your contact details and product interest below. Once prepared, you can send
                your formatted requirement directly to our {siteConfig.city} showroom via WhatsApp.
              </p>

              <div className="mt-6">
                <EnquiryForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
