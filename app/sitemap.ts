import type { MetadataRoute } from "next";
import { listPublishedProfiles } from "@/lib/store";
import { absoluteUrl } from "@/lib/utils";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const profiles = await listPublishedProfiles();
  const staticPages: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), changeFrequency: "daily", priority: 1 },
    { url: absoluteUrl("/about"), changeFrequency: "monthly", priority: 0.5 },
    { url: absoluteUrl("/for-students"), changeFrequency: "monthly", priority: 0.6 },
  ];
  const profilePages: MetadataRoute.Sitemap = profiles.map((p) => ({
    url: absoluteUrl(`/students/${p.slug}`),
    lastModified: p.updatedAt ? new Date(p.updatedAt) : undefined,
    changeFrequency: "monthly",
    priority: p.featured ? 0.9 : 0.7,
  }));
  const markdownPages: MetadataRoute.Sitemap = profiles.map((p) => ({
    url: absoluteUrl(`/students/${p.slug}/markdown`),
    lastModified: p.updatedAt ? new Date(p.updatedAt) : undefined,
    changeFrequency: "monthly",
    priority: 0.4,
  }));
  return [...staticPages, ...profilePages, ...markdownPages];
}
