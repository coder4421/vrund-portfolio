import { ConceptsDiagram, ScreenWiseDiagram, SpiralsPreview, SplitDiagram } from "@/components/artifact-diagrams";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { artifactUrl, base, contactUrl, entries, ethicsUrl, proof, scenarioUrl, walletUrl } from "@/lib/portfolio";

// Adapted from the MIT-licensed ShadcnSpace hero-01, about-us-section-01,
// feature-01, cta-01, footer-01, and team-01 layouts.
export function Hero() {
  return <section className="hero-grid" aria-labelledby="home-title">
    <div className="hero-copy">
      <p className="eyebrow">Vrund Patel</p>
      <h1 id="home-title">Healthcare software.<br />Connected systems.<br /><span>Responsible AI.</span></h1>
    </div>
    <div className="hero-intro">
      <p>I’m a Java full-stack developer focused on healthcare IT. I work with Spring Boot and FHIR APIs to connect systems, and I study how machine learning shapes decisions about patient care.</p>
      <div className="hero-actions">
        <Button asChild><a href="#completed-artifacts">Explore projects ↓</a></Button>
        <a href={artifactUrl}>Academic portfolio →</a>
      </div>
    </div>
  </section>;
}

export function Expertise() {
  return <section id="expertise" className="about-section" aria-labelledby="expertise-title">
    <h2 id="expertise-title">How I approach engineering</h2>
    <dl>
      <div><dt>Trace the data</dt><dd>FHIR gives systems a common format. I still need to check what a code means at each hospital. <a href={`${ethicsUrl}#responsible-architecture`}>Proposed Spring Boot and FHIR workflow</a></dd></div>
      <div><dt>Test the assumptions</dt><dd>Two versions of one review can end up in training and testing. <a href={`${scenarioUrl}#s1`}>Compare two ways to split the data</a></dd></div>
      <div><dt>Keep decisions accountable</dt><dd>Before trusting a score, I ask who might be missed and who can review the decision. <a href={`${ethicsUrl}#ethics-issues`}>Explore the ethical issues</a></dd></div>
    </dl>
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
  return <section id="target-audience" className="about-section" aria-labelledby="audience">
    <h2 id="audience">Target Audience</h2>
    <ul className="audience-list">
      <li><strong>AIML-500 instructors and classmates</strong> can review each artifact’s objective, process, evidence, and sources.</li>
      <li><strong>Healthcare IT hiring teams and engineering peers</strong> can see how I explain technical decisions and approach interoperability, data quality, and privacy in AI projects.</li>
    </ul>
  </section>;
}

export function ArtifactIndex() {
  const previews = [
    <ScreenWiseDiagram key="screenwise" />,
    <SpiralsPreview key="spirals" />,
    <ConceptsDiagram key="key-concepts" />,
    <SplitDiagram key="data-challenges" />,
  ];
  return <section id="completed-artifacts" aria-labelledby="work-title">
    <div className="project-heading">
      <h2 id="work-title">Selected projects</h2>
      <a href={artifactUrl}>AIML-500 · All five in course order →</a>
    </div>
    <article className="work-card featured-artifact">
      <div>
        <p className="work-meta">05 / Featured case study · Healthcare AI ethics</p>
        <h3 className="work-title"><a href={ethicsUrl}>Who gets the next call?</a></h3>
        <p>A hospital can reach one more patient. Ranking people by expected spending can put someone with greater medical need last. See how changing the prediction target changes the queue.</p>
        <span className="work-arrow" aria-hidden="true">Read the study and try the simulator →</span>
      </div>
      <figure className="target-comparison">
        <figcaption>First in line · Synthetic example</figcaption>
        <dl>
          <div><dt>By expected spending</dt><dd>Patient A <span>$9,000</span></dd></div>
          <div><dt>By medical need</dt><dd>Patient B <span>90/100</span></dd></div>
        </dl>
      </figure>
    </article>
    <div className="work-grid">
      {entries.slice(0, 4).map((entry, index) => {
        const number = String(index + 1).padStart(2, "0");
        return <Card key={entry.id} className="glass work-card">
          <CardHeader>
            <div className="work-meta">{number} / {entry.category}</div>
            <div className="work-preview">{previews[index]}</div>
            <h3 className="work-title"><a href={`${artifactUrl}#${entry.id}`}>{entry.title}</a></h3>
          </CardHeader>
          <CardContent><p>{entry.description}</p></CardContent>
          <CardFooter><span className="work-arrow" aria-hidden="true">{index === 0 ? "Explore the team prototype" : "Explore project"} →</span></CardFooter>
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

export function Footer() {
  return <footer className="site-footer shell">
    <a className="wordmark" href={`${base}/`}><span aria-hidden="true">◈</span> Vrund Patel</a>
    <span>AI Learning Artifacts · AIML-500</span>
    <a href={artifactUrl}>Artifacts</a>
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
