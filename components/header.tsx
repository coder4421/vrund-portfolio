"use client";

import { usePathname } from "next/navigation";
import { Theme } from "@/components/theme";
import { artifactUrl, base } from "@/lib/portfolio";

export function Header() {
  const path = usePathname();
  const home = path.startsWith("/v2/") ? "./" : `${base}/`;
  const navigation = <nav aria-label="Main navigation">
  <a href={`${home}#completed-artifacts`}>{path === "/" ? "Selected Work" : "Projects"}</a>
  <a href={`${home}#expertise`}>Expertise</a>
  {path === "/" ? <a href="#experience">Experience</a> : <a href={`${home}#about`}>About</a>}
  <a href={artifactUrl}>Academic portfolio</a>
  <a href={`${home}#contact`}>Contact</a>
</nav>;

  return <header className="site-header shell">
        <a className="wordmark" href={home}><span aria-hidden="true">◈</span> Vrund Patel</a>
        {navigation}
        <Theme />
        <details className="mobile-menu">
          <summary>Menu</summary>
          {navigation}
        </details>
      </header>;
}
