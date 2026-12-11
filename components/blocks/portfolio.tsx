import Image from "next/image";
import { ConceptsDiagram, ScreenWiseDiagram, SplitDiagram } from "@/components/artifact-diagrams";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { artifactUrl, base, contactUrl, entries, ethicsUrl, proof, walletUrl } from "@/lib/portfolio";

const linkedInUrl = process.env.NEXT_PUBLIC_LINKEDIN_URL;

// Adapted from the MIT-licensed ShadcnSpace hero-01, about-us-section-01,
// feature-01, cta-01, footer-01, and team-01 layouts.
export function Hero() {
  return <section className="hero-grid" aria-labelledby="home-title">
    <div className="hero-copy">
      <p className="eyebrow">AIML-500 · Fall 2026</p>
      <h1 id="home-title">AI Learning Artifacts</h1>
      <p>Five AIML-500 projects by Vrund Patel on building with AI, evaluating models, and deciding when to trust them.</p>
      <div className="hero-actions">
        <Button asChild><a href={ethicsUrl}>Read the featured case study</a></Button>
        <Button asChild variant="outline"><a href="#completed-artifacts">Browse artifacts</a></Button>
      </div>
    </div>
    <Card className="glass identity-card">
      <CardHeader>
        <div className="identity-person">
          <span className="identity-avatar" aria-hidden="true">VP</span>
          <h2 className="profile-title">Java full-stack development and responsible AI</h2>
        </div>
      </CardHeader>
      <CardContent>
        <p className="profile-copy">I bring an integration developer’s perspective to AI. I look at how data moves between systems, what can go wrong, and what teams need to test before relying on a model.</p>
      </CardContent>
    </Card>
  </section>;
}

export function WalletIdentity() {
  return <Card className="glass identity-card">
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
}

export function ProofStrip() {
  return <ul className="proof-strip" aria-label="Portfolio at a glance">{proof.map(label => <li key={label}>{label}</li>)}</ul>;
}

export function About() {
  return <section id="about" className="about-section" aria-labelledby="about-title">
    <h2 id="about-title">About Vrund Patel</h2>
    <p>My focus is Java full-stack development in healthcare IT, including Spring Boot and Fast Healthcare Interoperability Resources (FHIR) APIs. In AIML-500, I apply that interest in interoperability to responsible AI and machine learning. The artifacts show how I document a prototype test, explain model choices, and identify data quality, fairness, and privacy checks for proposed deployments.</p>
  </section>;
}

export function TargetAudience() {
  return <section id="audience" className="about-section" aria-labelledby="audience-title">
    <h2 id="audience-title">Target Audience</h2>
    <ul className="audience-list">
      <li><strong>AIML-500 instructors and classmates</strong> can review each artifact’s objective, process, evidence, and sources.</li>
      <li><strong>Healthcare IT hiring teams and engineering peers</strong> can see how I explain technical decisions and approach interoperability, data quality, and privacy in AI projects.</li>
    </ul>
  </section>;
}

export function ArtifactIndex() {
  const previews = [
    <ScreenWiseDiagram />,
    <figure className="ml-preview">
      <Image src={`${base}/ml-vs-dl-infographic.png`} width={1536} height={1024} alt="Crop of the feature engineering and neural layers infographic" />
      <figcaption>
        <div className="preview-pills"><span>2–32–32–1 · 99.8%</span><span>1-unit · 68.8%</span></div>
        <p>On the two-spirals test, the simpler model scored 68.8% accuracy and the multilayer network scored 99.8%.</p>
      </figcaption>
    </figure>,
    <ConceptsDiagram />,
    <SplitDiagram />,
  ];
  return <section id="completed-artifacts" aria-labelledby="work-title">
    <h2 id="work-title">Completed artifacts</h2>
    <ProofStrip />
    <p><a className="text-[var(--accent-link)] underline underline-offset-4" href={artifactUrl}>View artifacts in course order (01–05)</a></p>
    <div className="work-grid">
      <Card className="glass work-card featured-artifact">
        <CardHeader>
          <div className="work-meta">Featured case study · Artifact 05</div>
          <h3 className="work-title"><a href={ethicsUrl}>When AI Gets Healthcare Wrong</a></h3>
        </CardHeader>
        <CardContent><p>Explore how a healthcare algorithm used spending to rank medical need, and how changing the target changes who gets help.</p></CardContent>
        <CardFooter><span>AIML-500 · AI Ethics Critical Thinking</span><span className="work-arrow" aria-hidden="true">View artifact →</span></CardFooter>
      </Card>
      {entries.map((entry, index) => {
        const number = String(index + 1).padStart(2, "0");
        return <Card key={entry.title} className="glass work-card">
          <CardHeader>
            <div className="work-meta">Artifact {number}</div>
            <div className="work-preview">{previews[index]}</div>
            <h3 className="work-title"><a href={`${artifactUrl}#artifact-${index + 1}`}>{entry.title}</a></h3>
          </CardHeader>
          <CardContent><p>{entry.description}</p></CardContent>
          <CardFooter><span>AIML-500 · {entry.category}</span><span className="work-arrow" aria-hidden="true">View artifact →</span></CardFooter>
        </Card>;
      })}
    </div>
  </section>;
}

export function WorkInProgress() {
  return <section id="in-progress" className="about-section" aria-labelledby="in-progress-title">
    <h2 id="in-progress-title">Other planned projects</h2>
    <ul className="audience-list">
      <li>Change Leadership Plan (Planned: Workshop 6) — Apply structured change management to clinical AI adoption.</li>
      <li>Email Spam Classifier (Planned: Workshop 7) — Compare a TF-IDF baseline with a neural text classifier.</li>
    </ul>
  </section>;
}

export function Contact() {
  return <section id="contact" className="glass discuss" aria-labelledby="contact-title">
    <div>
      <h2 id="contact-title">Contact</h2>
      <p>Email me for resume requests or hiring inquiries. Your message goes directly to my inbox and stays private.</p>
    </div>
    <div className="hero-actions">
      <Button asChild variant="outline"><a href="https://github.com/coder4421">GitHub profile <span aria-hidden="true">↗</span></a></Button>
      <Button asChild variant="outline"><a href="mailto:pvrund32@gmail.com?subject=Resume%20Request%20%E2%80%94%20Healthcare%20IT%20%2F%20AI%20Engineering">Email for resume or hiring inquiries</a></Button>
      {linkedInUrl && <Button asChild variant="outline"><a href={linkedInUrl}>LinkedIn <span aria-hidden="true">↗</span></a></Button>}
    </div>
  </section>;
}

export function Footer() {
  return <footer className="site-footer shell">
    <a className="wordmark" href={`${base}/`}><span aria-hidden="true">◈</span> Vrund Patel</a>
    <span>AI Learning Artifacts · AIML-500</span>
    <a href={artifactUrl}>Artifact collection</a>
    <a href={walletUrl}>Experiments</a>
    <a href={contactUrl}>Contact</a>
  </footer>;
}

export function Team() {
  return <section className="team-strip glass" aria-label="ScreenWise team">
    <h3>ScreenWise team</h3>
    <ul>{["Vrund", "Raghvendra", "Mitang", "Vincent"].map(name => <li key={name}><span aria-hidden="true" data-initial={name[0]} />{name}</li>)}</ul>
  </section>;
}
