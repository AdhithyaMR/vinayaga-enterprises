/**
 * CENTRALIZED BUSINESS CONFIGURATION — VINAYAGA ENTERPRISES
 * ---------------------------------------------------------
 * Update all contact details, address, social links, logos, SEO base URL,
 * and Google Search Console verification tokens in this single file.
 * No phone numbers, addresses, reviews, or certifications are fabricated;
 * replace the marked placeholders with your verified business details.
 */

export interface BrandPartnerConfig {
  id: string;
  name: string;
  tagline: string;
  categories: string[];
  logoPath?: string; // Optional path to uploaded brand logo image in /public/images/brands/
  accentColor: string;
  summary: string;
  catalogueNote: string;
  highlights: string[];
}

export const siteConfig = {
  businessName: "Vinayaga Enterprises",
  brandTitle: "Vinayaga Interiors",
  fullBrandLabel: "Vinayaga Enterprises — Interiors & Building Materials",
  tagline: "Quality Doors. Beautiful Interiors. Better Living.",
  city: "Puducherry",
  region: "Puducherry & Surrounding Regions",
  siteUrl: "https://vinayagaenterprises.example.com", // Replace with your live domain
  googleSiteVerification: "", // Paste your Google Search Console verification meta content token

  contact: {
    // Replace these placeholders with your official showroom numbers & email
    phoneDisplay: "+91 9XXXX XXXXX",
    phoneHref: "tel:+910000000000",
    whatsappNumber: "910000000000", // Digits only with country code (e.g., "919842312345")
    email: "enquiries@vinayagaenterprises.example.com",
    addressLine1: "[Showroom Door No. & Street Name]",
    addressLine2: "[Locality / Main Road], Puducherry – 605001",
    fullAddress: "[Showroom Door No. & Street Name], [Locality / Main Road], Puducherry – 605001",
    workingHours: [
      { days: "Monday – Saturday", hours: "9:30 AM – 8:30 PM (Sample Hours)" },
      { days: "Sunday", hours: "By Appointment / Morning Hours (Sample)" },
    ],
    instagramUrl: "https://instagram.com/vinayaga_enterprises_py", // Replace with actual Instagram URL
    instagramHandle: "@vinayaga_enterprises_py",
    googleMapsEmbedUrl:
      "https://www.google.com/maps?q=Puducherry,India&output=embed", // Replace with exact Google Maps embed URL
    googleMapsDirectionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Puducherry+India", // Replace with exact Google Maps pin URL
    isPlaceholderNotice:
      "Placeholder contact details shown — update phone, WhatsApp, and showroom address in src/config/siteConfig.ts.",
  },

  media: {
    logoPath: "", // Optional: "/images/logo.webp" — renders custom geometric emblem when empty
    heroImage: "/images/hero-interior.webp",
    heroImageAlt:
      "Modern Puducherry home interior with UPVC sliding windows, wooden door, and PVC wall accents by Vinayaga Enterprises",
  },

  navigation: [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products/" },
    { label: "Our Brands", href: "/brands/" },
    { label: "Our Works", href: "/works/" },
    { label: "About Us", href: "/about/" },
    { label: "Contact Us", href: "/contact/" },
  ],

  brandPartners: [
    {
      id: "star-plastic",
      name: "Star Plastic",
      tagline: "Precision PVC Doors & Interior Profiles",
      categories: ["PVC Doors", "PVC Interiors"],
      logoPath: "",
      accentColor: "#0B3B3C",
      summary:
        "Authorized dealer for Star Plastic PVC door panels and interior profile systems engineered for moisture-prone coastal climates like Puducherry.",
      catalogueNote:
        "Available in waterproof solid flush, woodgrain laminated, and designer embossed door series.",
      highlights: [
        "100% Waterproof & Termite-Resistant PVC",
        "Consistent Thickness & Smooth Surface Finish",
        "Ideal for Bathrooms, Kitchens & Utility Spaces",
      ],
    },
    {
      id: "qute",
      name: "Qute",
      tagline: "Modern PVC & UPVC Interior Solutions",
      categories: ["PVC Doors", "PVC Interiors", "UPVC Interiors"],
      logoPath: "",
      accentColor: "#1E2220",
      summary:
        "Authorized dealer for Qute PVC and UPVC systems combining crisp modern textures with durable structural rigidity for kitchens, wardrobes, and doors.",
      catalogueNote:
        "Contemporary solid colors, teak finishes, and modular board profiles for residential interiors.",
      highlights: [
        "Dual-Material Range: PVC & UPVC Systems",
        "Low-Maintenance Washable Surfaces",
        "Clean Edge Profiles for Modular Cabinetry",
      ],
    },
    {
      id: "arc",
      name: "ARC",
      tagline: "Architectural UPVC Profile Systems",
      categories: ["UPVC Windows", "UPVC Interiors"],
      logoPath: "",
      accentColor: "#114E50",
      summary:
        "Authorized dealer for ARC UPVC window and door profiles designed for thermal comfort, acoustic insulation, and coastal weather durability.",
      catalogueNote:
        "Multi-chamber sliding, casement, fixed, and ventilator UPVC profiles with steel reinforcement.",
      highlights: [
        "UV-Stabilized Weather-Resistant Frames",
        "Galvanized Steel Reinforcement Support",
        "Smooth Sliding & Multi-Point Locking Compatibility",
      ],
    },
    {
      id: "real-plast",
      name: "Real Plast",
      tagline: "Durable UPVC Profiles & Interior Boards",
      categories: ["UPVC Interiors", "UPVC Windows"],
      logoPath: "",
      accentColor: "#C44F34",
      summary:
        "Authorized dealer for Real Plast UPVC profiles delivering dependable strength, clean finishes, and long-term performance for homes and commercial spaces.",
      catalogueNote:
        "Engineered UPVC boards and framing profiles for wardrobes, kitchens, and architectural openings.",
      highlights: [
        "Moisture & Corrosion Free in Coastal Humidity",
        "Flame-Retardant & Termite-Proof Material",
        "Precision Fit for Custom Site Measurements",
      ],
    },
  ] as BrandPartnerConfig[],

  testimonials: [
    {
      id: "sample-1",
      name: "[Customer Name Placeholder]",
      location: "Lawspet, Puducherry",
      category: "UPVC Windows & PVC Doors",
      quote:
        "Sample testimonial slot — replace with genuine verified feedback from a Puducherry homeowner regarding product finish, measurement support, and installation.",
      isPlaceholder: true,
    },
    {
      id: "sample-2",
      name: "[Customer Name Placeholder]",
      location: "White Town / Heritage Area, Puducherry",
      category: "Wooden Main Door & PVC Kitchen",
      quote:
        "Sample testimonial slot — highlight real customer experience with material quality, authorized brand options, and timely delivery.",
      isPlaceholder: true,
    },
    {
      id: "sample-3",
      name: "[Customer Name Placeholder]",
      location: "Muthialpet, Puducherry",
      category: "UPVC Wardrobes & Water Tank",
      quote:
        "Sample testimonial slot — share authentic feedback from a residential or commercial client in Puducherry.",
      isPlaceholder: true,
    },
  ],
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    "Hello Vinayaga Enterprises (Puducherry), I would like to enquire about your doors, interiors, windows, or water tanks.";
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${text}`;
}
