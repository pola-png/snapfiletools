import type { MetadataRoute } from "next";
import { GUIDES } from "@/lib/guides";
import { SITE_URL, TOOLS } from "@/lib/tools";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPages = [
    "",
    "/compress-image-to-20kb/",
    "/compress-image-to-50kb/",
    "/compress-image-to-100kb/",
    "/compress-image-to-200kb/",
    "/guides/",
    "/about/",
    "/contact/",
    "/privacy-policy/",
    "/terms-of-service/",
  ];

  const toolPages = TOOLS.map((tool) => `${tool.href}/`);
  const guidePages = GUIDES.map((guide) => `${guide.href}/`);

  return [...staticPages, ...toolPages, ...guidePages].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency:
      path === "" || path === "/guides/" ? "weekly" : "monthly",
    priority:
      path === ""
        ? 1.0
        : path.includes("privacy") || path.includes("terms")
        ? 0.4
        : 0.8,
  }));
}
