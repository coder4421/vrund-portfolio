import { Theme, themeScript } from "@/components/theme";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/blocks/portfolio";
import { artifactUrl, base, contactUrl, portfolioOpenGraph } from "@/lib/portfolio";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://coder4421.github.io"),
  title: { default: portfolioOpenGraph.title, template: "%s | Vrund Patel" },
  description: portfolioOpenGraph.description,
  alternates: { canonical: `https://coder4421.github.io${base}/` },
  openGraph: portfolioOpenGraph,
  icons: `${base}/favicon.svg`,
};

const navigation = <nav aria-label="Main navigation">
  <a href={`${base}/#completed-artifacts`}>Projects</a>
  <a href={`${base}/#expertise`}>Expertise</a>
  <a href={`${base}/#about`}>About</a>
  <a href={artifactUrl}>Academic portfolio</a>
  <a href={contactUrl}>Contact</a>
</nav>;

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en" suppressHydrationWarning>
    <head>
      <script dangerouslySetInnerHTML={{ __html: themeScript }} />
    </head>
    <body>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header shell">
        <a className="wordmark" href={`${base}/`}><span aria-hidden="true">◈</span> Vrund Patel</a>
        {navigation}
        <Theme />
        <details className="mobile-menu">
          <summary>Menu</summary>
          {navigation}
        </details>
      </header>
      {children}
      <Footer />
    </body>
  </html>;
}
