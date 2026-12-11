import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/blocks/portfolio";
import { artifactUrl, base, contactUrl } from "@/lib/portfolio";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "AI Learning Artifacts | Vrund Patel", template: "%s | Vrund Patel" },
  description: "Five AI learning artifacts by Vrund Patel, featuring a case study on racial bias in healthcare prediction algorithms.",
  icons: `${base}/favicon.svg`,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en" className="dark">
    <body>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header shell">
        <a className="wordmark" href={`${base}/`}><span aria-hidden="true">◈</span> Vrund Patel</a>
        <nav aria-label="Main navigation">
          <a href={artifactUrl}>Artifacts</a>
          <a href={`${base}/#about`}>About</a>
          <a href={`${base}/#audience`}>Target Audience</a>
          <a href={contactUrl}>Contact</a>
        </nav>
      </header>
      {children}
      <Footer />
    </body>
  </html>;
}
