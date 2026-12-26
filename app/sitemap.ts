import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-data";

const ROUTES: Array<{
  path: string;
  lastModified: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "", lastModified: "2026-12-26", changeFrequency: "monthly", priority: 1.0 },
  { path: "/the-stay", lastModified: "2026-12-26", changeFrequency: "monthly", priority: 0.9 },
  { path: "/explore-lucknow", lastModified: "2026-12-26", changeFrequency: "monthly", priority: 0.85 },
  { path: "/gallery", lastModified: "2026-12-26", changeFrequency: "monthly", priority: 0.8 },
  { path: "/our-story", lastModified: "2026-12-26", changeFrequency: "yearly", priority: 0.75 },
  { path: "/contact", lastModified: "2026-12-26", changeFrequency: "monthly", priority: 0.75 },
  { path: "/privacy", lastModified: "2026-12-26", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", lastModified: "2026-12-26", changeFrequency: "yearly", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((route) => ({
    url: SITE_URL + route.path,
    lastModified: new Date(route.lastModified),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
