import type { MetadataRoute } from "next";
import { getAllContentPaths } from "@/lib/content";

const FIXED_LASTMOD = new Date("2026-12-03T00:00:00Z");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://beyondthesestarsgame.wiki";
  const staticPaths = ["/", "/guide", "/features", "/comparisons"];
  const contentPaths = await getAllContentPaths("en");
  const dynamicPaths = contentPaths.map((item) => `/${[item.contentType, ...item.slug].join("/")}`);
  const paths = Array.from(new Set([...staticPaths, ...dynamicPaths]));

  return paths.map((path) => ({
    url: `${siteUrl}${path === "/" ? "" : path}`,
    lastModified: FIXED_LASTMOD,
  }));
}
