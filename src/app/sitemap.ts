import { MetadataRoute } from "next";
import { getAllServiceSlugs } from "@/lib/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.suncityvegas.com";
  // No lastmod: a build-time date would tell Google every URL changed on each deploy.

  // Blog post slugs - keep in sync with blog routes
  const blogPosts = [
    "pros-and-cons-sun-city-summerlin",
    "best-sun-city-summerlin-neighborhoods",
    "california-to-sun-city-summerlin",
    "sun-city-summerlin-gates-and-security",
    "sun-city-summerlin-floor-plans",
    "sun-city-summerlin-hoa-fees",
    "sun-city-summerlin-vs-sun-city-anthem",
    "sun-city-summerlin-vs-other-55-communities",
    "what-55-buyers-spend-sun-city-summerlin",
    "selling-home-sun-city-summerlin",
    // Posts served by src/app/blog/[slug]/page.tsx
    "welcome-to-sun-city-summerlin",
    "golf-courses-at-sun-city-summerlin",
    "nevada-tax-benefits-for-retirees",
    "80-clubs-and-activities",
    "recreation-centers-guide",
    "why-sun-city-summerlin",
  ];

  const amenitySlugs = ["mountain-shadows", "sun-shadows", "desert-vista", "pinnacle", "golf"];
  const lifestyleSlugs = ["clubs", "events", "restaurants"];
  const resourceSlugs = ["market-insights", "moving-guide", "first-time-buyers"];

  const staticPages: MetadataRoute.Sitemap = [
    // Homepage - use trailing slash to match canonical (fixes "Duplicate, Google chose different canonical than user")
    {
      url: `${baseUrl}/`,
      changeFrequency: "daily",
      priority: 1.0,
    },
    // Main Pages - Priority 0.9, Daily
    {
      url: `${baseUrl}/homes-for-sale`,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    // Secondary Pages - Priority 0.8
    {
      url: `${baseUrl}/amenities`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/nearby-amenities`,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/lifestyle`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/floor-plans`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/community`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/resources`,
      changeFrequency: "weekly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/selling`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    // Tertiary Pages - Priority 0.7
    {
      url: `${baseUrl}/home-value`,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/faq`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog`,
      changeFrequency: "daily",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/flyers`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    // Lower Priority Pages
    {
      url: `${baseUrl}/testimonials`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/review`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/schedule`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/flyers/sun-city-summerlin-guide`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/accessibility`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/sitemap-page`,
      changeFrequency: "monthly",
      priority: 0.4,
    },
  ];

  const blogPages: MetadataRoute.Sitemap = blogPosts.map((slug) => ({
    url: `${baseUrl}/blog/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const amenityPages: MetadataRoute.Sitemap = amenitySlugs.map((slug) => ({
    url: `${baseUrl}/amenities/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));

  const lifestylePages: MetadataRoute.Sitemap = lifestyleSlugs.map((slug) => ({
    url: `${baseUrl}/lifestyle/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));

  const communityPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/community/history`,
      changeFrequency: "monthly" as const,
      priority: 0.65,
    },
    {
      url: `${baseUrl}/community/neighborhood`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
  ];

  const resourcePages: MetadataRoute.Sitemap = resourceSlugs.map((slug) => ({
    url: `${baseUrl}/resources/${slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.65,
  }));

  const servicePages: MetadataRoute.Sitemap = getAllServiceSlugs().map((slug) => ({
    url: `${baseUrl}/services/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticPages, ...blogPages, ...amenityPages, ...lifestylePages, ...communityPages, ...resourcePages, ...servicePages];
}
