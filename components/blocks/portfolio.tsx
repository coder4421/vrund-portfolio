import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { artifactUrl, base, entries, proof } from "@/lib/portfolio";

// Adapted from the MIT-licensed ShadcnSpace hero-01, about-us-section-01,
// feature-01, cta-01, footer-01, and team-01 layouts.
export function Hero() {
  return <section className="hero-grid" aria-labelledby="home-title">
    <div className="hero-copy">
      <p className="eyebrow">ALML-500 · Fall 2026</p>
      <h1 id="home-title">AI Learning<br />Artifacts</h1>
      <p>Four projects by Vrund Patel on building with AI, choosing models, leading change, and making better decisions about data.</p>
      <div className="hero-actions">
        <Button asChild><a href={artifactUrl}>Open full collection</a></Button>
        <Button asChild variant="outline"><a href="#work">Browse artifacts</a></Button>
      </div>
    </div>
    <Card className="glass identity-card">
      <CardHeader>
        <div className="identity-label">Wallet identity preview</div>
      </CardHeader>
      <CardContent>
        <div className="identity-person"><span className="identity-avatar" aria-hidden="true">VP</span><div><CardTitle>Vrund Patel</CardTitle><p className="ens-name">vrund.eth · ENS preview</p></div></div>
        <dl className="wallet-rows">
          <div><dt>Wallet address</dt><dd>Pending</dd></div>
          <div><dt>Artifact proof</dt><dd>Pending</dd></div>
        </dl>
      </CardContent>
    </Card>
  </section>;
}

export function ProofStrip() {
  return <ul className="proof-strip" aria-label="Portfolio at a glance">{proof.map(label => <li key={label}>{label}</li>)}</ul>;
}

export function About() {
  return <section id="about" className="about-section" aria-labelledby="about-title">
    <div><h2 id="about-title">Vrund Patel</h2></div>
    <p>I work with Java and healthcare integrations, including FHIR APIs. This ALML-500 portfolio shows how I approach AI coursework, from testing a team chatbot to evaluating model tradeoffs and privacy risks.</p>
  </section>;
}

export function ArtifactIndex() {
  return <section id="work" aria-labelledby="work-title">
    <h2 id="work-title">Browse the artifacts</h2>
    <div className="work-grid">
      {entries.map((entry, index) => {
        const number = String(index + 1).padStart(2, "0");
        return <Card key={entry.title} className="glass work-card">
          <CardHeader>
            <div className="work-meta">Artifact {number}</div>
            <h3 className="work-title"><a href={`${artifactUrl}#artifact-${index + 1}`}>{entry.title}</a></h3>
          </CardHeader>
          <CardContent><p>{entry.description}</p></CardContent>
          <CardFooter><span>{entry.category}</span><span aria-hidden="true">→</span></CardFooter>
        </Card>;
      })}
    </div>
  </section>;
}

export function Discuss() {
  return <section id="discuss" className="glass discuss">
    <div><h2>Read the full collection</h2><p>Explore the methods, demos, and references behind each artifact.</p></div>
    <Button asChild><a href={artifactUrl}>Open full collection</a></Button>
  </section>;
}

export function Footer() {
  return <footer className="site-footer shell">
    <a className="wordmark" href={`${base}/`}><span aria-hidden="true">◈</span> Vrund Patel</a>
    <span>AI Learning Artifacts · ALML-500</span>
    <a href={artifactUrl}>Artifact collection <span aria-hidden="true">↗</span></a>
  </footer>;
}

export function Team() {
  return <section className="team-strip glass" aria-label="ScreenWise team">
    <h3>ScreenWise team</h3>
    <ul>{["Vrund", "Raghvendra", "Mitang", "Vincent"].map(name => <li key={name}><span aria-hidden="true">{name[0]}</span>{name}</li>)}</ul>
  </section>;
}
