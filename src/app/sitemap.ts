import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://nextgensmartfilm.com";
  const routes = ["", "/privacy", "/products/switchable-smart-film", "/products/transparent-led-display", "/products/utd-projection-film", "/products/digital-billboards"];
  const modified = new Date("2026-12-21T00:00:00.000Z");
  return routes.map((route) => ({ url: `${baseUrl}${route}`, lastModified: modified, changeFrequency: route === "" ? "weekly" : "monthly", priority: route === "" ? 1 : 0.8 }));
}
