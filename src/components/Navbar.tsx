"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Menu,
  X,
  Phone,
  MessageCircle,
  ChevronRight,
  LayoutGrid,
  FileText,
  Home,
} from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/config/siteConfig";
import { productCategories } from "@/data/products";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/" || pathname === "";
    return pathname?.startsWith(href);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-500 ${
          scrolled ? "lg:px-4 lg:pt-2.5" : ""
        }`}
      >
        {/* Top subtle bar on desktop (fades out cleanly when floating pill activates) */}
        <div
          className={`hidden overflow-hidden bg-forest-950 text-white/85 transition-all duration-300 lg:block ${
            scrolled ? "max-h-0 opacity-0" : "max-h-10 border-b border-white/10 opacity-100"
          }`}
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5 text-xs tracking-wide">
            <p className="flex items-center gap-2">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold-400" />
              Authorized Dealer: Star Plastic • Qute • ARC • Real Plast — {siteConfig.city}
            </p>
            <div className="flex items-center gap-5">
              <a
                href={siteConfig.contact.phoneHref}
                className="inline-flex items-center gap-1.5 transition hover:text-gold-400"
              >
                <Phone className="h-3.5 w-3.5 text-gold-400" />
                {siteConfig.contact.phoneDisplay}
              </a>
              <span className="text-white/25">|</span>
              <span>{siteConfig.contact.workingHours[0].hours}</span>
            </div>
          </div>
        </div>

        {/* Main Navigation Container — morphs into a floating warm-ivory pill on scroll */}
        <div
          className={`mx-auto transition-all duration-500 ${
            scrolled
              ? "max-w-7xl border-b border-charcoal-200/80 bg-ivory-50/90 shadow-lg backdrop-blur-xl lg:max-w-6xl lg:rounded-2xl lg:border lg:border-charcoal-200/90 lg:shadow-[0_14px_40px_rgba(11,59,60,0.12)]"
              : "max-w-full border-b border-charcoal-200/70 bg-ivory-50/95 backdrop-blur-md"
          }`}
        >
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-[68px]">
            {/* Brand Identity */}
            <Link href="/" className="group flex items-center gap-3 focus:outline-none">
              {siteConfig.media.logoPath ? (
                <img
                  src={siteConfig.media.logoPath}
                  alt={siteConfig.businessName}
                  className="h-10 w-auto object-contain"
                />
              ) : (
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-900 text-gold-400 shadow-sm ring-1 ring-gold-500/40 transition-transform duration-300 group-hover:scale-105">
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
                    <circle cx="18.5" cy="19.5" r="1" fill="currentColor" />
                  </svg>
                </div>
              )}
              <div className="leading-tight">
                <div className="font-display text-lg font-semibold tracking-tight text-charcoal-900 sm:text-xl">
                  {siteConfig.businessName}
                </div>
                <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-forest-800 sm:text-[11px]">
                  <span>{siteConfig.brandTitle}</span>
                  <span className="text-gold-600">•</span>
                  <span className="text-charcoal-600">{siteConfig.city}</span>
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
              {siteConfig.navigation.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative rounded-xl px-3.5 py-2 text-sm font-medium transition-all ${
                      active
                        ? "bg-forest-900 text-white font-semibold shadow-xs"
                        : "text-charcoal-700 hover:bg-ivory-100 hover:text-forest-900"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden items-center gap-2.5 lg:flex">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-forest-900/20 bg-white px-4 py-2 text-sm font-semibold text-forest-900 transition hover:border-forest-900 hover:bg-forest-50"
              >
                <MessageCircle className="h-4 w-4 text-forest-700" />
                WhatsApp
              </a>
              <Link
                href="/contact/"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-forest-900 to-forest-800 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:shadow-md active:scale-[0.98]"
              >
                Get a Quote
              </Link>
            </div>

            {/* Mobile Quick Controls */}
            <div className="flex items-center gap-2 lg:hidden">
              <a
                href={siteConfig.contact.phoneHref}
                aria-label="Call Vinayaga Enterprises"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-charcoal-200 bg-ivory-50 text-forest-900 transition active:scale-95"
              >
                <Phone className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-forest-900 px-3.5 text-sm font-semibold text-white shadow-xs transition active:scale-95"
              >
                <Menu className="h-4 w-4" />
                <span>Menu</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile menu"
        >
          <div
            className="fixed inset-0 bg-charcoal-950/65 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-charcoal-200 px-5 py-4">
              <div>
                <div className="font-display text-lg font-semibold text-charcoal-900">
                  {siteConfig.businessName}
                </div>
                <div className="text-xs font-medium text-forest-800">
                  {siteConfig.brandTitle} • {siteConfig.city}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-charcoal-200 text-charcoal-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5">
              <div className="space-y-1.5">
                {siteConfig.navigation.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-medium transition ${
                        active
                          ? "bg-forest-900 text-white shadow-sm"
                          : "text-charcoal-800 hover:bg-ivory-50"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronRight
                        className={`h-4 w-4 ${active ? "text-gold-400" : "text-charcoal-400"}`}
                      />
                    </Link>
                  );
                })}
              </div>

              <div className="mt-6 border-t border-charcoal-200 pt-5">
                <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-charcoal-500">
                  Product Categories
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {productCategories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/products/${cat.slug}/`}
                      className="rounded-xl border border-charcoal-200 bg-ivory-50 px-3 py-2.5 text-xs font-semibold text-charcoal-800 transition hover:border-forest-700 hover:text-forest-900"
                    >
                      {cat.shortName}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-gold-500/30 bg-ivory-50 p-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-gold-600">
                  Puducherry Showroom
                </div>
                <p className="mt-1 text-xs leading-relaxed text-charcoal-600">
                  {siteConfig.contact.fullAddress}
                </p>
                <p className="mt-2 text-xs font-semibold text-charcoal-900">
                  {siteConfig.contact.phoneDisplay}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 border-t border-charcoal-200 bg-white p-4">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-forest-800 px-4 py-3 text-sm font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
              <Link
                href="/contact/"
                className="flex items-center justify-center gap-2 rounded-xl bg-gold-500 px-4 py-3 text-sm font-semibold text-white"
              >
                Get Quote
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Clean Floating Glass Mobile Bottom Dock */}
      <div className="pointer-events-none fixed inset-x-0 bottom-2.5 z-30 px-3 md:hidden">
        <div className="pointer-events-auto mx-auto grid max-w-md grid-cols-4 gap-1 rounded-2xl border border-white/15 bg-charcoal-950/92 p-1.5 text-white shadow-[0_12px_36px_rgba(0,0,0,0.4)] backdrop-blur-xl">
          <Link
            href="/"
            className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-2 text-[10px] font-semibold transition ${
              isActive("/") ? "bg-white/15 text-gold-300" : "text-white/80 active:bg-white/10"
            }`}
          >
            <Home className="h-4 w-4" />
            <span>Home</span>
          </Link>
          <Link
            href="/products/"
            className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-2 text-[10px] font-semibold transition ${
              isActive("/products/") ? "bg-white/15 text-gold-300" : "text-white/80 active:bg-white/10"
            }`}
          >
            <LayoutGrid className="h-4 w-4" />
            <span>Products</span>
          </Link>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center gap-0.5 rounded-xl bg-forest-800 py-2 text-[10px] font-semibold text-white active:scale-95"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>
          <Link
            href="/contact/"
            className="flex flex-col items-center justify-center gap-0.5 rounded-xl bg-gold-500 py-2 text-[10px] font-bold text-white active:scale-95"
          >
            <FileText className="h-4 w-4" />
            <span>Quote</span>
          </Link>
        </div>
      </div>
    </>
  );
}
