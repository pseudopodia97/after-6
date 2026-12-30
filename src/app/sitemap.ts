import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { getPosts, getSpots } from "@/lib/repository";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [spots, posts] = await Promise.all([getSpots(), getPosts()]);
  return [
    { url: site.url },
    { url: `${site.url}/blog` },
    ...spots.filter((s) => !s.placeholder).map((s) => ({ url: `${site.url}/spot/${s.slug}` })),
    ...posts.filter((p) => !p.draft).map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: p.date })),
  ];
}
