import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { artifactUrl, base, entries, proof } from "@/lib/portfolio";

// Adapted from the MIT-licensed ShadcnSpace hero-01, about-us-section-01,
// feature-01, cta-01, footer-01, and team-01 layouts.
export function Hero() {
  return <section className="hero-grid" aria-labelledby="home-title">
    <div className="hero-copy">
      <p className="eyebrow"><span className="signal" aria-hidden="true" /> AI LEARNING PORTFOLIO / ALML-500</p>
      <h1 id="home-title">AI Learning<br /><em>Artifacts.</em></h1>
      <p>Four projects by Vrund Patel on building with AI, choosing models, leading change, and making better decisions about data.</p>
      <div className="hero-actions">
        <Button asChild className="gradient-button"><a href={artifactUrl}>View artifacts <span aria-hidden="true">↗</span></a></Button>
        <Button asChild variant="outline"><a href="#about">About the work</a></Button>
      </div>
    </div>
    <Card className="glass identity-card">
      <CardHeader>
        <div className="identity-label"><span>DEVELOPER IDENTITY</span><Badge variant="outline">Preview</Badge></div>
      </CardHeader>
      <CardContent>
        <div className="identity-person"><span className="identity-avatar" aria-hidden="true">VP</span><div><CardTitle>Vrund Patel</CardTitle><p className="ens-name">vrund.eth · ENS preview</p></div></div>
        <dl className="wallet-rows">
          <div><dt>Wallet address</dt><dd>Preview · pending</dd></div>
          <div><dt>Artifact proof</dt><dd>Preview · pending</dd></div>
        </dl>
      </CardContent>
      <CardFooter><span className="signal" aria-hidden="true" /> ALML-500 · Fall 2026</CardFooter>
    </Card>
  </section>;
}

export function ProofStrip() {
  return <ul className="proof-strip" aria-label="Portfolio at a glance">{proof.map(label => <li key={label}>{label}</li>)}</ul>;
}

export function About() {
  return <section id="about" className="about-section" aria-labelledby="about-title">
    <div><p className="eyebrow">ABOUT</p><h2 id="about-title">Vrund Patel</h2></div>
    <p>I work with Java and healthcare integrations, including FHIR APIs. This ALML-500 portfolio shows how I approach AI coursework, from testing a team chatbot to evaluating model tradeoffs and privacy risks.</p>
  </section>;
}

export function ArtifactIndex() {
  return <section id="work" aria-labelledby="work-title">
    <p className="eyebrow">PORTFOLIO</p>
    <h2 id="work-title">Selected work</h2>
    <div className="work-grid">
      {entries.map((entry, index) => {
        const number = String(index + 1).padStart(2, "0");
        const live = "description" in entry;
        return <Card key={entry.title} className={`glass work-card ${live ? "" : "work-planned"}`}>
          <CardHeader>
            <div className="work-meta"><span>ARTIFACT {number}</span><Badge className={live ? "verified" : "planned"}>{live ? "Verified" : "In progress"}</Badge></div>
            <h3 className="work-title">{live ? <a href={`${artifactUrl}#artifact-${index + 1}`}>{entry.title}</a> : entry.title}</h3>
          </CardHeader>
          {live && <CardContent><p>{entry.description}</p></CardContent>}
          {live && <CardFooter><span>{entry.category}</span><span aria-hidden="true">↗</span></CardFooter>}
        </Card>;
      })}
    </div>
    <p className="work-key">Verified indicates published coursework.</p>
  </section>;
}

export function Discuss() {
  return <section id="discuss" className="glass discuss">
    <div><h2>Discuss this work</h2><p>Explore the methods, demos, and references behind each artifact.</p></div>
    <Button asChild className="gradient-button"><a href={artifactUrl}>Open the collection <span aria-hidden="true">↗</span></a></Button>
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
