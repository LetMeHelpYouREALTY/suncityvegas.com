import type { MetadataRoute } from "next";

const AI_CRAWLERS = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "anthropic-ai",
  "PerplexityBot",
  "Google-Extended",
  "cohere-ai",
  "Applebot-Extended",
  "Amazonbot",
  "meta-externalagent",
  "meta-externalfetcher",
  "YouBot",
  "Diffbot",
  "CCBot",
  "Bytespider",
] as const;

export default async function robots(): Promise<MetadataRoute.Robots> {
  const baseUrl = "https://www.suncityvegas.com";

  // Do not Disallow /_next/static — Google needs CSS/JS for rendering.
  // Stale hashed chunks are handled with X-Robots-Tag: noindex (next.config.js)
  // and are expected GSC “Not found (404)” exclusions. See docs/GSC-404-EXCLUSIONS.md.
  // mta-sts.suncityvegas.com has its own robots Disallow: / via Worker duffy-mta-sts.
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/signin",
          "/signup",
          "/blog-details",
          "/blog-sidebar",
          "/floor-plans-simple",
        ],
      },
      ...AI_CRAWLERS.map((userAgent) => ({
        userAgent,
        allow: "/",
      })),
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
