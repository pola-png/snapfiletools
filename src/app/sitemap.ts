import type { MetadataRoute } from "next";
import { SITE_URL, TOOLS } from "@/lib/tools";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPages = [
    "",
    "/about/",
    "/contact/",
    "/privacy-policy/",
    "/terms-of-service/",
  ];

  const toolPages = TOOLS.map((tool) => `${tool.href}/`);

  return [...staticPages, ...toolPages].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1.0 : path.includes("privacy") || path.includes("terms") ? 0.4 : 0.8,
  }));
}
