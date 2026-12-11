import type { MetadataRoute } from "next";
import { JOURNAL_POSTS } from "@/data/journal";

const BASE_URL = "https://veraia-estate.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/suites",
    "/rooms",
    "/dining",
    "/wellness",
    "/experiences",
    "/gatherings",
    "/gallery",
    "/journal",
    "/contact",
    "/privacy",
    "/terms",
  ];

  const journalRoutes = JOURNAL_POSTS.map((p) => `/journal/${p.slug}`);

  return [...staticRoutes, ...journalRoutes].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date("2026-12-11"),
    changeFrequency: route === "" || route === "/suites" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/privacy" || route === "/terms" ? 0.3 : 0.8,
  }));
}
