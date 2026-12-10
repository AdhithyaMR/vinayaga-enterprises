import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/siteConfig";
import { productCategories } from "@/data/products";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, "");
  const lastModified = new Date();

  const staticRoutes = [
    "",
    "/about/",
    "/products/",
    "/brands/",
    "/works/",
    "/contact/",
  ].map((route) => ({
    url: `${baseUrl}${route || "/"}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.85,
  }));

  const productRoutes = productCategories.map((cat) => ({
    url: `${baseUrl}/products/${cat.slug}/`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  return [...staticRoutes, ...productRoutes];
}
