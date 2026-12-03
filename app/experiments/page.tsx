import { WalletIdentity } from "@/components/blocks/portfolio";
import { WalletDemo } from "@/components/portfolio-controls";

export const metadata = { title: "Experiments" };

export default function ExperimentsPage() {
  return <main id="main-content" className="shell home" tabIndex={-1}>
    <section className="hero-grid" aria-labelledby="experiments-title">
      <div className="hero-copy">
        <h1 id="experiments-title">Experiments</h1>
        <p>A preview of an Ethereum Name Service (ENS) identity card.</p>
        <div className="hero-actions"><WalletDemo /></div>
      </div>
      <WalletIdentity />
    </section>
  </main>;
}
