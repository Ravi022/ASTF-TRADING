import { SITE_URL, sitemapPaths } from "@/data/seoData";

export default function sitemap() {
  return sitemapPaths.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
