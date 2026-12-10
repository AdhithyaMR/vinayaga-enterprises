import { BrandPartnerConfig } from "@/config/siteConfig";

interface BrandLogoProps {
  brand: BrandPartnerConfig;
  compact?: boolean;
}

export function BrandLogo({ brand, compact = false }: BrandLogoProps) {
  // If user configured an image logo path in siteConfig.ts, render it cleanly
  if (brand.logoPath) {
    return (
      <div className="flex items-center gap-3">
        <img
          src={brand.logoPath}
          alt={`${brand.name} authorized brand logo`}
          className={compact ? "h-9 w-auto object-contain" : "h-12 w-auto object-contain"}
          loading="lazy"
        />
      </div>
    );
  }

  // Bespoke typographic architectural emblem for each authorized brand
  return (
    <div className="inline-flex items-center gap-3">
      <div
        className={`flex items-center justify-center rounded-xl border border-gold-500/35 shadow-sm ${
          compact ? "h-10 w-10" : "h-12 w-12"
        }`}
        style={{ backgroundColor: brand.accentColor }}
        aria-hidden="true"
      >
        {brand.id === "star-plastic" && (
          <svg viewBox="0 0 32 32" className="h-6 w-6 text-gold-400" fill="none">
            <path
              d="M16 4L19.4 11.8L28 12.6L21.5 18.2L23.4 26.6L16 22.1L8.6 26.6L10.5 18.2L4 12.6L12.6 11.8L16 4Z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </svg>
        )}
        {brand.id === "qute" && (
          <svg viewBox="0 0 32 32" className="h-6 w-6 text-gold-400" fill="none">
            <circle cx="15" cy="15" r="8.5" stroke="currentColor" strokeWidth="2" />
            <path d="M19 19L26 26" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        )}
        {brand.id === "arc" && (
          <svg viewBox="0 0 32 32" className="h-6 w-6 text-gold-400" fill="none">
            <path
              d="M6 25C6 14 11 7 16 7C21 7 26 14 26 25"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path d="M10 19H22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        )}
        {brand.id === "real-plast" && (
          <svg viewBox="0 0 32 32" className="h-6 w-6 text-gold-400" fill="none">
            <rect x="6" y="6" width="9" height="20" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
            <rect x="17" y="10" width="9" height="16" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
          </svg>
        )}
      </div>
      <div>
        <div className={`font-display font-semibold tracking-tight text-charcoal-900 ${compact ? "text-lg" : "text-xl"}`}>
          {brand.name}
        </div>
        <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-gold-600">
          Authorized Partner
        </div>
      </div>
    </div>
  );
}
