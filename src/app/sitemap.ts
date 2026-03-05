import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://checkmydomain.me",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: "https://checkmydomain.me/domain-checker",
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: "https://checkmydomain.me/#faq",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: "https://checkmydomain.me/about",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: "https://checkmydomain.me/contact",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: "https://checkmydomain.me/privacy",
      lastModified: new Date(),
      priority: 0.3,
    },
    {
      url: "https://checkmydomain.me/terms",
      lastModified: new Date(),
      priority: 0.3,
    },
  ];
}
