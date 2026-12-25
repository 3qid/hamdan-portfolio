import type { MetadataRoute } from "next";
import { featuredProjects } from "@/data/projects";

export const dynamic = "force-static";

const base = "https://hamdan-portfolio.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: base, lastModified: new Date("2026-12-24"), changeFrequency: "monthly", priority: 1 },
    ...featuredProjects.map((p) => ({
      url: `${base}/case-studies/${p.slug}`,
      lastModified: new Date("2026-12-24"),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
