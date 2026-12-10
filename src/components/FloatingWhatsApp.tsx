"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/siteConfig";
import { productCategories } from "@/data/products";

export function FloatingWhatsApp() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Detect if visitor is currently viewing a specific product category
  const activeCategory = productCategories.find((cat) =>
    pathname?.includes(`/products/${cat.slug}`)
  );

  const contextualMessage = activeCategory
    ? activeCategory.whatsappEnquiry
    : pathname?.includes("/brands")
    ? "Hello Vinayaga Enterprises (Puducherry), I would like catalogues and pricing for Star Plastic / Qute / ARC / Real Plast."
    : pathname?.includes("/works")
    ? "Hello Vinayaga Enterprises (Puducherry), I saw your project showcase and would like a quotation for my home."
    : "Hello Vinayaga Enterprises (Puducherry), I would like to enquire about doors, interiors, UPVC windows, or water tanks.";

  return (
    <div className="fixed bottom-24 right-4 z-40 flex flex-col items-end gap-3 md:bottom-6 md:right-6">
      {open && (
        <div className="w-72 overflow-hidden rounded-2xl border border-charcoal-200 bg-white shadow-2xl sm:w-80">
          <div className="flex items-center justify-between bg-forest-900 px-4 py-3 text-white">
            <div>
              <div className="text-sm font-semibold">Quick WhatsApp Enquiry</div>
              <div className="text-[11px] text-gold-200">
                Vinayaga Enterprises • Puducherry
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp quick menu"
              className="rounded-lg p-1 text-white/80 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="p-3.5">
            <p className="text-xs font-medium text-charcoal-600">
              {activeCategory
                ? `Enquiring about ${activeCategory.name}:`
                : "Select a category to send a pre-filled WhatsApp message:"}
            </p>

            <a
              href={buildWhatsAppUrl(contextualMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 flex w-full items-center justify-between rounded-xl bg-forest-800 px-3.5 py-2.5 text-xs font-semibold text-white transition hover:bg-forest-700"
            >
              <span>
                {activeCategory
                  ? `Enquire ${activeCategory.shortName} Now`
                  : "Start General Enquiry"}
              </span>
              <Send className="h-3.5 w-3.5" />
            </a>

            <div className="mt-3 grid grid-cols-2 gap-1.5">
              {productCategories.map((cat) => (
                <a
                  key={cat.slug}
                  href={buildWhatsAppUrl(cat.whatsappEnquiry)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-charcoal-200 bg-ivory-50 px-2.5 py-1.5 text-[11px] font-medium text-charcoal-800 transition hover:border-forest-700 hover:bg-forest-50 hover:text-forest-900"
                >
                  {cat.shortName}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Open WhatsApp enquiry options"
        className="group relative flex items-center gap-2.5 rounded-full bg-forest-900 px-4 py-3 text-white shadow-lg ring-2 ring-ivory-50 transition hover:scale-105 hover:bg-forest-800 active:scale-95"
      >
        <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-ivory-50 bg-gold-500" />
        <MessageCircle className="h-5 w-5 shrink-0" />
        <span className="hidden text-sm font-semibold sm:inline">
          {activeCategory ? `Enquire ${activeCategory.shortName}` : "WhatsApp Quote"}
        </span>
      </button>
    </div>
  );
}
