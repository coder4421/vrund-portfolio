import { Header } from "@/components/header";
import { themeScript } from "@/components/theme";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/blocks/portfolio";
import { base, portfolioOpenGraph } from "@/lib/portfolio";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://coder4421.github.io"),
  title: { default: portfolioOpenGraph.title, template: "%s | Vrund Patel" },
  description: portfolioOpenGraph.description,
  alternates: { canonical: `https://coder4421.github.io${base}/` },
  openGraph: portfolioOpenGraph,
  icons: `${base}/favicon.svg`,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en" suppressHydrationWarning>
    <head>
      <script id="portfolio-theme-script" dangerouslySetInnerHTML={{ __html: themeScript }} />
    </head>
    <body>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      {children}
      <Footer />
    </body>
  </html>;
}
