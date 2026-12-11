import type { MetadataRoute } from "next";
import { artifactUrl, base, ethicsUrl, scenarioUrl, walletUrl } from "@/lib/portfolio";

export const dynamic = "force-static";

const origin = "https://coder4421.github.io";

export default function sitemap(): MetadataRoute.Sitemap {
  return [base + "/", artifactUrl, scenarioUrl, ethicsUrl, walletUrl].map(path => ({ url: `${origin}${path}` }));
}
