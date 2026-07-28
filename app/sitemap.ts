import type { MetadataRoute } from "next";
import { PUBLIC_SITE_URL } from "../lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "politica-de-privacidade/",
    "termos-de-uso/",
    "exclusao-de-dados/",
    "contato/",
  ];

  return routes.map((route) => ({
    url: new URL(route, PUBLIC_SITE_URL).toString(),
    lastModified: new Date("2026-07-28"),
    changeFrequency: route === "" ? "monthly" : "yearly",
    priority: route === "" ? 1 : 0.7,
  }));
}
