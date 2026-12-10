import type { Metadata, Viewport } from "next";
import "./globals.css";
import { siteConfig } from "@/config/siteConfig";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { JsonLd } from "@/components/JsonLd";
import { ScrollProgressBar } from "@/components/ScrollMotion";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B3B3C",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.businessName} | PVC Doors, UPVC Windows, Interiors & Water Tanks in ${siteConfig.city}`,
    template: `%s | ${siteConfig.businessName} (${siteConfig.city})`,
  },
  description:
    "Vinayaga Enterprises (Vinayaga Interiors) in Puducherry offers PVC Doors, PVC & UPVC Interiors, UPVC Windows, Wooden Doors, and Water Tanks. Authorized dealer of Star Plastic, Qute, ARC & Real Plast.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.businessName,
    title: `${siteConfig.businessName} — ${siteConfig.tagline}`,
    description:
      "Authorized dealer in Puducherry for Star Plastic, Qute, ARC & Real Plast. Explore PVC Doors, UPVC Windows, Modular Interiors, Wooden Doors & Water Tanks.",
    images: [
      {
        url: siteConfig.media.heroImage,
        width: 1600,
        height: 1000,
        alt: siteConfig.media.heroImageAlt,
      },
    ],
  },
  verification: siteConfig.googleSiteVerification
    ? { google: siteConfig.googleSiteVerification }
    : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="min-h-screen bg-ivory-50 text-charcoal-900 antialiased selection:bg-forest-900 selection:text-ivory-50">
        <ScrollProgressBar />
        <JsonLd />
        <Navbar />
        <main className="min-h-[70vh]">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
