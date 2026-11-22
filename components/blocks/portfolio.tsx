import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { artifactUrl, base, entries, proof } from "@/lib/portfolio";

// Adapted from the MIT-licensed ShadcnSpace hero-01, about-us-section-01,
// feature-01, cta-01, footer-01, and team-01 layouts.
export function Hero() {
  return <section className="hero-grid" aria-labelledby="home-title">
    <div className="hero-copy">
      <p className="eyebrow">AIML-500 · Fall 2026</p>
      <h1 id="home-title">AI Learning<br />Artifacts</h1>
      <p>Four projects by Vrund Patel on building with AI, choosing models, leading change, and making better decisions about data.</p>
      <div className="hero-actions">
        <Button asChild><a href={artifactUrl}>Open full collection</a></Button>
        <Button asChild variant="outline"><a href="#work">Browse artifacts</a></Button>
      </div>
    </div>
    <Card className="glass identity-card">
      <CardHeader>
        <div className="identity-label">Wallet identity preview <span className="identity-status">Preview only</span></div>
      </CardHeader>
      <CardContent>
        <div className="identity-person"><span className="identity-avatar" aria-hidden="true">VP</span><div><CardTitle>Vrund Patel</CardTitle><p className="ens-name">vrund.eth · ENS preview</p></div></div>
        <dl className="wallet-rows">
          <div><dt>Wallet address</dt><dd>Unregistered — awaiting ENS setup</dd></div>
          <div><dt>Artifact proof</dt><dd>Off-chain HTML export · AIML-500</dd></div>
        </dl>
      </CardContent>
      <CardFooter className="identity-note">Wallet connection and on-chain verification go live after vrund.eth is registered.</CardFooter>
    </Card>
  </section>;
}

export function ProofStrip() {
  return <ul className="proof-strip" aria-label="Portfolio at a glance">{proof.map(label => <li key={label}>{label}</li>)}</ul>;
}

export function About() {
  return <section id="about" className="about-section" aria-labelledby="about-title">
    <div><h2 id="about-title">Vrund Patel</h2></div>
    <p>I work with Java and healthcare integrations, including FHIR APIs. This AIML-500 portfolio shows how I approach AI coursework, from testing a team chatbot to evaluating model tradeoffs and privacy risks.</p>
  </section>;
}

export function ArtifactIndex() {
  const previews = [
    <><div className="preview-pills"><span>Quest Master</span><span>Family Coach</span></div><p className="sample-prompt">“2 hours, medium energy”</p></>,
    <figure className="ml-preview">
      <Image src={`${base}/ml-vs-dl-infographic.png`} width={1536} height={1024} alt="Crop of the feature engineering and neural layers infographic" />
      <figcaption>
        <div className="preview-pills"><span>2–32–32–1 · 99.8%</span><span>1-unit · 68.8%</span></div>
        <p>Reported two-spirals results from the course deck</p>
      </figcaption>
    </figure>,
    <div className="deck-preview"><span aria-hidden="true" />11 Slides · 9 Diagrams</div>,
    <div className="preview-pills"><span>Row Split</span><span aria-hidden="true">/</span><span>Cluster Split</span></div>,
  ];
  return <section id="work" aria-labelledby="work-title">
    <h2 id="work-title">Browse the artifacts</h2>
    <div className="work-grid">
      {entries.map((entry, index) => {
        const number = String(index + 1).padStart(2, "0");
        return <Card key={entry.title} className="glass work-card">
          <CardHeader>
            <div className="work-meta">Artifact {number}</div>
            <div className="work-preview">{previews[index]}</div>
            <h3 className="work-title"><a href={`${artifactUrl}#artifact-${index + 1}`}>{entry.title}</a></h3>
          </CardHeader>
          <CardContent><p>{entry.description}</p></CardContent>
          <CardFooter><span>AIML-500 · {entry.category}</span><span className="work-arrow" aria-hidden="true">↗</span></CardFooter>
        </Card>;
      })}
      <Card className="glass work-card work-planned">
        {["Change Leadership Draft", "Email Spam Classifier"].map((title, index) =>
          <CardHeader key={title}>
            <div className="work-meta">Artifact {index === 0 ? "05" : "06"}</div>
            <h3 className="work-title">{title}</h3>
          </CardHeader>
        )}
        <CardFooter><span className="work-status">In progress</span></CardFooter>
      </Card>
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
    <span>AI Learning Artifacts · AIML-500</span>
    <a href={artifactUrl}>Artifact collection <span aria-hidden="true">↗</span></a>
  </footer>;
}

export function Team() {
  return <section className="team-strip glass" aria-label="ScreenWise team">
    <h3>ScreenWise team</h3>
    <ul>{["Vrund", "Raghvendra", "Mitang", "Vincent"].map(name => <li key={name}><span aria-hidden="true">{name[0]}</span>{name}</li>)}</ul>
  </section>;
}
