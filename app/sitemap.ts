import type { MetadataRoute } from "next";
import { articleHref, articles, projectHref, projects } from "../lib/content";
import { siteUrl } from "../lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/studio", "/projects", "/projects/aether-house/details", "/services", "/materials", "/projects/aether-house/model", "/process", "/journal", "/contact", "/privacy", ...projects.map(projectHref), ...articles.map(articleHref)]
    .map(path => ({ url: new URL(path, siteUrl).href }));
}
