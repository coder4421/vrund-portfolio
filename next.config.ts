import type { NextConfig } from "next";

const config: NextConfig = {
  ...(process.env.NODE_ENV === "development" && { pageExtensions: ["preview.tsx", "tsx", "ts", "jsx", "js"] }),
  turbopack: { root: process.cwd() },
  output: "export",
  trailingSlash: true,
  basePath: "/vrund-portfolio",
  images: { unoptimized: true },
};

export default config;
