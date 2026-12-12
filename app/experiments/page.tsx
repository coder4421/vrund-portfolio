import { portfolioOpenGraph, walletUrl } from "@/lib/portfolio";
import { WalletIdentity } from "@/components/blocks/portfolio";
import { Playground, WalletDemo } from "@/components/portfolio-controls";

const title = "Experiments";
const description = "Explore the portfolio’s components, architecture, and Ethereum Name Service (ENS) identity preview.";
const url = `https://coder4421.github.io${walletUrl}`;
export const metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { ...portfolioOpenGraph, title, description, url },
};


const layers = [
  ["Content", "Five completed artifacts with eleven required fields each."],
  ["Components", "shadcn/ui and Radix for tabs and accordions."],
  ["Theme", "Shared colors for light, dark, and system themes."],
  ["Framework", "Next.js App Router and TypeScript static export."],
  ["Hosting", "GitHub Pages with a direct instructor link."],
];

export default function ExperimentsPage() {
  return <main id="main-content" className="shell home" tabIndex={-1}>
    <section className="hero-grid" aria-labelledby="experiments-title">
      <div className="hero-copy">
        <h1 id="experiments-title">Experiments</h1>
        <p>Explore the portfolio’s components, architecture, and Ethereum Name Service (ENS) identity preview.</p>
        <div className="hero-actions"><WalletDemo /></div>
      </div>
      <WalletIdentity />
    </section>
    <section id="architecture" aria-labelledby="architecture-title">
      <h2 id="architecture-title">Five-layer architecture</h2>
      <ol className="architecture-grid">
        {layers.map(([name, detail]) => <li key={name} className="glass"><h3>{name}</h3><p>{detail}</p></li>)}
      </ol>
    </section>
    <Playground />
  </main>;
}
