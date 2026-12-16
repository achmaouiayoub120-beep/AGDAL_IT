import type { MetadataRoute } from "next";
import { ARTICLES_DATA, SOLUTIONS_DATA } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://agdal-it.ma";
  const staticRoutes = [
    "",
    "/a-propos",
    "/solutions",
    "/expertises",
    "/etudes-conseils",
    "/contact",
    "/mentions-legales",
    "/confidentialite",
    "/conditions",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
  }));

  const solutionRoutes = SOLUTIONS_DATA.map((s) => ({
    url: `${baseUrl}/solutions/${s.slug}`,
    lastModified: new Date(),
  }));

  const articleRoutes = ARTICLES_DATA.map((a) => ({
    url: `${baseUrl}/etudes-conseils/${a.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...solutionRoutes, ...articleRoutes];
}
