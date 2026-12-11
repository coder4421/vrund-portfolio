import type { MetadataRoute } from "next";
import { base } from "@/lib/portfolio";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: `${base}/` },
    sitemap: `https://coder4421.github.io${base}/sitemap.xml`,
  };
}
