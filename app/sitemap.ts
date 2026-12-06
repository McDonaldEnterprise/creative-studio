import type { MetadataRoute } from "next";
import { clients } from "@/lib/content";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = siteUrl();
  return [
    { url, changeFrequency: "weekly", priority: 1 },
    ...clients.map((client) => ({
      url: `${url}/work/${client.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
