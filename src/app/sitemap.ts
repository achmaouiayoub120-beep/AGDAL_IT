import type { MetadataRoute } from "next";
import { ARTICLES_DATA } from "@/content/site";
import { SOLUTIONS_V2 } from "@/content/solutions-v2";
import { SITE_URL } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL;
  const staticRoutes = [
    "",
    "/a-propos",
    "/solutions",
    "/expertises",
    "/tarifs",
    "/methode",
    "/demo",
    "/chiffres-cles",
    "/trust-center",
    "/faq",
    "/etudes-conseils",
    "/contact",
    "/mentions-legales",
    "/confidentialite",
    "/conditions",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
  }));

  const solutionRoutes = SOLUTIONS_V2.map((s) => ({
    url: `${baseUrl}/solutions/${s.slug}`,
    lastModified: new Date(),
  }));

  const articleRoutes = ARTICLES_DATA.map((a) => ({
    url: `${baseUrl}/etudes-conseils/${a.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...solutionRoutes, ...articleRoutes];
}
