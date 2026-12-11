import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getPublishedPosts } from "@/lib/posts";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = ["", "/about", "/book", "/journal", "/causes", "/launch-team", "/28-days", "/contact"];
  const posts = await getPublishedPosts();

  return [
    ...staticRoutes.map((r) => ({
      url: `${site.url}${r}`,
      lastModified: new Date()
    })),
    ...posts.map((p) => ({
      url: `${site.url}/journal/${p.slug}`,
      lastModified: new Date(p.updated_at || p.created_at)
    }))
  ];
}
