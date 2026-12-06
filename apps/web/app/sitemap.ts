import type { MetadataRoute } from "next";

const siteUrl = "https://career.ronineymessjrstudio.cn";
const lastModified = "2026-12-06";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/playground`, lastModified, changeFrequency: "weekly", priority: 1.0 },
    { url: `${siteUrl}/updates`, lastModified, changeFrequency: "weekly", priority: 0.7 },
    { url: `${siteUrl}/privacy`, lastModified, changeFrequency: "monthly", priority: 0.5 },
  ];
}
