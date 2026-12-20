import type { MetadataRoute } from "next";
import lastmod from "@/lib/lastmod.json";

const SITE = "https://www.aegosintel.com";

/**
 * lastmod is the page's last real change, from the git history of its own
 * source files (lib/lastmod.json, written by `npm run lastmod`), not the
 * build time.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE,
      lastModified: lastmod["/"],
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
