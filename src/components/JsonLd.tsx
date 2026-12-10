import { siteConfig } from "@/config/siteConfig";
import { productCategories } from "@/data/products";

export function JsonLd() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: siteConfig.businessName,
    alternateName: siteConfig.brandTitle,
    description:
      "Authorized dealer and interior solutions provider in Puducherry for PVC Doors, PVC Interiors, UPVC Interiors, UPVC Windows, Wooden Doors, and Water Tanks from Star Plastic, Qute, ARC, and Real Plast.",
    url: siteConfig.siteUrl,
    telephone: siteConfig.contact.phoneDisplay,
    email: siteConfig.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.contact.addressLine1,
      addressLocality: "Puducherry",
      addressRegion: "Puducherry",
      postalCode: "605001",
      addressCountry: "IN",
    },
    areaServed: {
      "@type": "City",
      name: "Puducherry",
    },
    sameAs: [siteConfig.contact.instagramUrl],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Doors, Interiors, UPVC Windows & Water Tanks",
      itemListElement: productCategories.map((cat) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: cat.name,
          description: cat.summary,
        },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
    />
  );
}
