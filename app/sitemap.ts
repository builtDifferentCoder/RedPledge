import type { MetadataRoute } from "next";

import { getAllServices } from "@/content/services";
import { siteConfig } from "@/content/site";
import { getAllWorkEntries } from "@/content/work";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || siteConfig.url).replace(
    /\/$/,
    ""
  );
  const currentDate = new Date();

  // Core static routes
  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/services",
    "/work",
    "/about",
    "/industries",
    "/contact",
    "/book-a-call",
    "/privacy",
    "/terms",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: currentDate,
    changeFrequency: "weekly",
    priority: route === "" ? 1.0 : 0.8,
  }));

  // Service dynamic routes
  const serviceRoutes: MetadataRoute.Sitemap = getAllServices().map(
    (service) => ({
      url: `${baseUrl}/services/${service.slug}`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.9,
    })
  );

  // Work dynamic routes (drafts excluded unless preview flag is enabled)
  const workRoutes: MetadataRoute.Sitemap = getAllWorkEntries().map((work) => ({
    url: `${baseUrl}/work/${work.slug}`,
    lastModified: currentDate,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes, ...workRoutes];
}
