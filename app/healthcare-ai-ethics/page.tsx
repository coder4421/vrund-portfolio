import { isValidElement, type ReactNode } from "react";
import type { Metadata } from "next";
import { artifactUrl, entries, ethicsUrl, portfolioOpenGraph } from "@/lib/portfolio";
import { ArtifactInformation } from "./artifact-information";
import { BiasSimulator } from "./controls";
import {
  architecture, chartNote, competencies, finding, flow, gap, intro, issues,
  information, references, reflection, representation, studyUrl, technical,
} from "./content";
import "./ethics.css";

const canonical = `https://coder4421.github.io${ethicsUrl}`;
const title = "Racial Bias in Healthcare Prediction Algorithms";
const description = "An interactive AI ethics case study on how predicting healthcare costs distorted access to care, with research data and a proposed FHIR workflow.";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: { ...portfolioOpenGraph, title, description, url: canonical, type: "article" },
  twitter: { card: "summary", title, description },
};

// Count the static article, excluding navigation and the interactive exercise.
function wordCount(node: ReactNode, deep: boolean): number {
  if (typeof node === "string") return node.match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu)?.length ?? 0;
  if (Array.isArray(node)) return node.reduce((sum, child) => sum + wordCount(child, deep), 0);
  if (!isValidElement<{ children?: ReactNode; className?: string }>(node)) return 0;
  if (node.type === ArtifactInformation) return wordCount(Object.entries(information), deep);
  if (!deep && node.props.className === "ethics-technical") return 0;
  return wordCount(node.props.children, deep);
}

export default function HealthcareAiEthics() {
  const body = <>
      <section className="ethics-technical" aria-labelledby="technical-title">
        <h2 id="technical-title">How to evaluate the model</h2>
        <dl>{technical.map(([heading, body]) => <div key={heading}><dt>{heading}</dt><dd>{body}</dd></div>)}</dl>
      </section>
        <section id="research" className="ethics-section" aria-labelledby="research-title">
          <h2 id="research-title">How spending became a risk score</h2>
          <p>{finding}</p>
          <ol className="ethics-flow" role="list" aria-label="How patients were prioritized">
            {flow.map(([step, body]) => <li key={step}><strong>{step}</strong><p>{body}</p></li>)}
          </ol>
          <figure className="ethics-chart" aria-labelledby="representation-title">
            <h3 id="representation-title">Who was automatically flagged for extra care?</h3>
            <p>Share of Black patients in the group flagged for extra care</p>
            <div className="chart-scale" aria-hidden="true">{[0, 25, 50, 75, 100].map(tick => <span key={tick}>{tick}%</span>)}</div>
            <dl className="chart-values">{representation.map(({ label, value }) => <div key={label}>
              <dt>{label}</dt><dd>{value}%<span className="chart-track" aria-hidden="true"><span style={{ width: `${value}%` }} /></span></dd>
            </div>)}</dl>
            <p className="chart-gap">Difference of {gap} percentage points</p>
            <figcaption>{chartNote} <a href={studyUrl} target="_blank" rel="noopener noreferrer">Obermeyer et al. (2019), Figure 1B</a> · <a href="https://eliassi.org/obermeyer_science_2019.pdf" target="_blank" rel="noopener noreferrer">Full paper (PDF)</a></figcaption>
          </figure>
        </section>
        <section id="simulator" className="ethics-section" aria-labelledby="simulator-title">
          <h2 id="simulator-title">One outreach slot. Who goes first?</h2>
          <p>Change what the ranking values. Watch how the same three patients move in the queue.</p>
          <p className="ethics-note">All patient profiles, costs and need scores are fictional. This educational example uses a simple sort and is not a validated medical model.</p>
          <BiasSimulator />
        </section>
        <section id="ethics-issues" className="ethics-section" aria-labelledby="issues-title">
          <h2 id="issues-title">Three ethical issues</h2>
          {issues.map((issue, index) => <section key={issue.title} className="ethics-issue" aria-labelledby={`issue-${index + 1}`}>
            <h3 id={`issue-${index + 1}`}><span aria-hidden="true">0{index + 1}</span> {issue.title}</h3>
            <dl>
              <div><dt>Why I selected it</dt><dd>{issue.why}</dd></div>
              <div><dt>My critical thinking process</dt><dd>{issue.reasoning}</dd></div>
              <div><dt>Potential consequences</dt><dd>{issue.consequences}</dd></div>
              <div><dt>Proposed mitigation</dt><dd>{issue.mitigation}</dd></div>
              <div className="ethics-technical"><dt>Technical application</dt><dd>{issue.technical}</dd></div>
            </dl>
          </section>)}
        </section>
        <section id="responsible-architecture" className="ethics-section" aria-labelledby="architecture-title">
          <h2 id="architecture-title">Proposed responsible AI architecture</h2>
          <p>Spring Boot could host the Java integration and review services. FHIR R4 provides a shared format for exchanging clinical data, and HAPI FHIR can check records against profiles. This is a design proposal. Expand each step to see who owns it and where it can fail.</p>
          <ol className="ethics-pipeline" role="list" aria-label="Proposed workflow in order">
            {architecture.map(([step, body]) => <li key={step}><details><summary>{step}</summary><p>{body}</p></details></li>)}
          </ol>
        </section>
        <section id="reflection" className="ethics-section ethics-reflection" aria-labelledby="reflection-title">
          <h2 id="reflection-title">Critical reflection</h2>
          {reflection.map(body => <p key={body}>{body}</p>)}
        </section>
        <section className="ethics-section" aria-labelledby="competencies-title">
          <h2 id="competencies-title">Professional competencies</h2>
          <ul className="ethics-competencies">{competencies.map(skill => <li key={skill}>{skill}</li>)}</ul>
        </section>
        <section id="ethics-references" className="ethics-section" aria-labelledby="ethics-references-title">
          <h2 id="ethics-references-title">References</h2>
          <ol className="ethics-sources">{references.map(([author, work, journal, url, label]) => <li key={url}>{author} {work} {journal && <cite>{journal}</cite>} <a href={url} target="_blank" rel="noopener noreferrer">{label}</a></li>)}</ol>
          <p>Architecture documentation</p>
          <ul className="ethics-links">
            <li><a href="https://hl7.org/fhir/R4/overview.html" target="_blank" rel="noopener noreferrer">HL7 FHIR R4 overview</a></li>
            <li><a href="https://spring.io/projects/spring-boot/" target="_blank" rel="noopener noreferrer">Spring Boot</a></li>
            <li><a href="https://hapifhir.io/hapi-fhir/docs/validation/instance_validator.html" target="_blank" rel="noopener noreferrer">HAPI FHIR instance validation</a></li>
          </ul>
          <ArtifactInformation />
        </section>
  </>;
  const minutes = (deep: boolean) => Math.ceil((wordCount(intro, deep) + wordCount(body, deep)) / 220);

  return <main id="main-content" className="shell ethics" tabIndex={-1}>
    <article aria-labelledby="ethics-title">
      <header className="ethics-hero">
        <div>
          <p className="ethics-label"><a href={artifactUrl}>AIML-500</a> / Artifact 05</p>
          <h1 id="ethics-title">When AI Gets<br /> Healthcare Wrong</h1>
          <p className="ethics-intro">{intro}</p>
          <p className="ethics-byline">Vrund Patel <span aria-hidden="true">·</span> <span className="general-time">Approx. {minutes(false)} min read · General Audience</span>
            <span className="deep-time">Approx. {minutes(true)} min read · Technical Deep Dive</span></p>
        </div>
        <figure className="ethics-illustration">
          <svg viewBox="0 0 400 280" aria-hidden="true" focusable="false">
            <path d="M38 32H286V214H38Z M85 64H240 M85 96H193 M85 128H240 M85 160H169" className="illustration-record" />
            <path d="M38 54V32H60 M264 32H286V54 M38 192V214H60" className="illustration-guide" />
            <circle cx="262" cy="159" r="69" className="illustration-lens" />
            <path d="M310 208L355 253" className="illustration-handle" />
            <path d="M211 160H236L246 138L261 183L274 150L281 160H312" className="illustration-pulse" />
          </svg>
          <figcaption>A risk score can hide who needs care.</figcaption>
        </figure>
      </header>
      <dl className="ethics-stats">
        <div><dt>Difference in the share of Black patients flagged for extra care</dt><dd>+{gap} <span className="ethics-stat-unit">percentage points</span></dd></div>
        <div><dt>Research publication</dt><dd>2019</dd></div>
        <div><dt>Ethical issues analyzed</dt><dd>{issues.length}</dd></div>
      </dl>
      <nav className="ethics-nav" aria-label="On this page">
        <a href="#research">Research</a><a href="#simulator">Simulator</a><a href="#ethics-issues">Ethical issues</a>
        <a href="#responsible-architecture">Architecture</a><a href="#reflection">Reflection</a><a href="#ethics-references">References</a>
      </nav>
      <fieldset className="ethics-options ethics-reading">
        <legend>Reading mode</legend>
        <label><input type="radio" name="reading-mode" defaultChecked /> General Audience</label>
        <label><input type="radio" name="reading-mode" id="deep-mode" /> Technical Deep Dive</label>
      </fieldset>
      {body}
      <nav className="ethics-section ethics-other" aria-label="Other AIML-500 artifacts">
        <h2>Explore the other artifacts</h2>
        <ol>{entries.slice(0, 4).map(({ title, id }) => <li key={id}><a href={`${artifactUrl}#${id}`}>{title}</a></li>)}</ol>
      </nav>
    </article>
  </main>;
}
