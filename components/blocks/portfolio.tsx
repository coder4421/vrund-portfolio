import { AuroraBackground } from "@/components/aurora-background";
import { Heart, Workflow } from "@/components/healthcare";
import { ConceptsDiagram, ScreenWiseDiagram, SpiralsPreview, SplitDiagram } from "@/components/artifact-diagrams";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { artifactUrl, base, contactUrl, entries, ethicsUrl, proof, scenarioUrl, walletUrl } from "@/lib/portfolio";

const positions = [
  ["2023–present", "Cigna Evernorth", "Full Stack Developer"],
  ["2023", "Centene", "Java/Python Developer · Contract"],
  ["2022–2023", "Gentiva Health", "Full Stack Developer"],
  ["2018–2021", "MyMonograph", "Java Developer"],
  ["2015–2018", "EPU IT Services", "Web Developer"],
];

// Adapted from the MIT-licensed ShadcnSpace hero-01, about-us-section-01,
// feature-01, cta-01, footer-01, and team-01 layouts.
export function Hero() {
  return <>
  <AuroraBackground />
  <section className="pulse-intro" aria-labelledby="home-title">
    <div>
      <p className="byline">Healthcare engineering</p>
      <h1 id="home-title">Vrund Patel</h1>
      <p>Java Full Stack Developer building healthcare systems with <em>responsible AI.</em></p>
      <p className="tools">Java · Spring Boot · FHIR interoperability · AI/ML</p>
      <div className="hero-actions">
        <Button asChild><a href="#completed-artifacts">Explore my work ↓</a></Button>
        <a href={artifactUrl}>Academic portfolio →</a>
      </div>
    </div>
    <Heart />
  </section>
  <ul className="proof-strip" aria-label="Portfolio at a glance">
    <li><b>{entries.length}</b> artifacts</li><li><b>11</b> slides</li>
    <li><b>3</b> project diagrams</li><li><b>{positions.length}</b> roles</li>
  </ul>
  </>;
}

export function Experience() {
  return <section id="experience" aria-labelledby="career">
    <h2 id="career">Experience</h2>
    <ol>{positions.map(([date, company, role]) => <li key={company}>
      <span>{date}</span><div><strong>{company}</strong>{role}</div>
    </li>)}</ol>
  </section>;
}

export function Expertise({ hybrid }: { hybrid: boolean }) {
  return <section id="expertise" className="about-section" aria-labelledby="expertise-title">
    <div className={hybrid ? undefined : "contents"}>
    <h2 id="expertise-title">How I approach engineering</h2>
    {hybrid && <ul className="stack">
      <li><b>Services</b> Java, Spring Boot, Spring Security</li>
      <li><b>Interoperability</b> FHIR, REST APIs</li>
      <li><b>Interface</b> React, Next.js, TypeScript, Tailwind CSS</li>
      <li><b>Models</b> Python, AI/ML</li>
    </ul>}
    <dl>
      <div><dt>Trace the data</dt><dd>FHIR gives systems a common format. I still need to check what a code means at each hospital. <a href={`${ethicsUrl}#responsible-architecture`}>Proposed Spring Boot and FHIR workflow</a></dd></div>
      <div><dt>Test the assumptions</dt><dd>Two versions of one review can end up in training and testing. <a href={`${scenarioUrl}#s1`}>Compare two ways to split the data</a></dd></div>
      <div><dt>Keep decisions accountable</dt><dd>Before trusting a score, I ask who might be missed and who can review the decision. <a href={`${ethicsUrl}#ethics-issues`}>Explore the ethical issues</a></dd></div>
    </dl>
    </div>
    {hybrid && <div>
      <h3>Proposed healthcare AI architecture</h3>
      <p>Explore six stages of a proposed Spring Boot referral workflow, from FHIR records to ongoing monitoring.</p>
      <Workflow />
    </div>}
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

export function ArtifactIndex({ hybrid }: { hybrid: boolean }) {
  const projects = hybrid ? [entries[4], ...entries.slice(0, 4)] : entries;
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
    <div className="work-grid">
      {projects.map(entry => {
        const index = entry.order - 1;
        if (entry.order === 5) return <article key={entry.id} data-artifact={hybrid ? entry.id : undefined} className="work-card featured-artifact">
          <div>
            <p className="work-meta">{hybrid ? <b>{entry.number}</b> : entry.number} / <span className="featured-label">Featured</span> case study · {entry.category}</p>
            <h3 className="work-title"><a href={ethicsUrl}>Who gets the next call?</a></h3>
            <p>A hospital can reach one more patient. Ranking people by expected spending can put someone with greater medical need last. See how changing the prediction target changes the queue.</p>
            {hybrid ? <a className="work-arrow" href={ethicsUrl + "#simulator"}>Try the full simulator →</a>
              : <span className="work-arrow" aria-hidden="true">Read the study and try the simulator →</span>}
          </div>
          {hybrid ? <fieldset className="ranking">
            <legend>Synthetic example · Rank by</legend>
            <label><input type="radio" name="priority" defaultChecked aria-describedby="cost-result" /> Expected spending</label>
            <label><input type="radio" name="priority" aria-describedby="need-result" /> Medical need</label>
            <div role="status" aria-atomic="true">
              <p id="cost-result"><strong>Patient A</strong> is first with $9,000 in expected spending.</p>
              <p id="need-result"><strong>Patient B</strong> is first with a medical need score of 90/100.</p>
            </div>
          </fieldset> : <figure className="target-comparison">
            <figcaption>First in line · Synthetic example</figcaption>
            <dl>
              <div><dt>By expected spending</dt><dd>Patient A <span>$9,000</span></dd></div>
              <div><dt>By medical need</dt><dd>Patient B <span>90/100</span></dd></div>
            </dl>
          </figure>}
        </article>;
        return <Card key={entry.id} data-artifact={hybrid ? entry.id : undefined} className="glass work-card">
          <CardHeader>
            <div className="work-meta">{hybrid ? <b>{entry.number}</b> : entry.number} / {hybrid ? ["Chatbot · Two modes", "Neural networks · Classification", "AI/ML · Model evaluation", "Validation · Data privacy"][index] : entry.category}</div>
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
