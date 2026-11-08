import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://www.checkmydomain.me/",
      lastModified: new Date("2026-11-01"),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: "https://www.checkmydomain.me/tool",
      lastModified: new Date("2026-11-02"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: "https://www.checkmydomain.me/domain-checker",
      lastModified: new Date("2026-11-02"),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: "https://www.checkmydomain.me/faq",
      lastModified: new Date("2026-11-09"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://www.checkmydomain.me/about",
      lastModified: new Date("2026-11-06"),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: "https://www.checkmydomain.me/contact",
      lastModified: new Date("2026-11-06"),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: "https://www.checkmydomain.me/privacy",
      lastModified: new Date("2026-11-06"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: "https://www.checkmydomain.me/terms",
      lastModified: new Date("2026-11-06"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: "https://www.checkmydomain.me/cookie-policy",
      lastModified: new Date("2026-11-06"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
