import { readFileSync } from "node:fs";
import type { Metadata } from "next";
import { ConceptsDiagram, ScreenWiseDiagram } from "@/components/artifact-diagrams";
import { ArtifactJumps } from "@/components/artifact-jumps";
import { ProofStrip, Team } from "@/components/blocks/portfolio";
import KeyPointsDeck from "@/components/deck/KeyPointsDeck";
import DataChallengeScenarios from "@/components/scenarios/DataChallengeScenarios";
import { artifactUrl, base, ethicsUrl, scenarioUrl } from "@/lib/portfolio";
import { ArtifactInformation } from "../healthcare-ai-ethics/artifact-information";
import { caseTitle, intro } from "../healthcare-ai-ethics/content";
import { NeuronAndSpirals } from "./spirals";

const canonical = `https://coder4421.github.io${artifactUrl}`;
export const metadata: Metadata = {
  title: "AI Learning Artifacts",
  alternates: { canonical },
  openGraph: {
    url: canonical,
    images: [{ url: `https://coder4421.github.io${base}/portfolio-social.png`, width: 1200, height: 630, alt: "Vrund Patel’s AI learning artifacts" }],
  },
  twitter: { card: "summary_large_image" },
};

function source(file: string) {
  return readFileSync(`artifacts/${file}.html`, "utf8");
}

function ArtifactMarkup({ html }: { html: string }) {
  return <div className="coursework" dangerouslySetInnerHTML={{ __html: html }} />;
}

function lowerHeading(_: string, slash: string, level: string) {
  return `<${slash}h${Number(level) - 1}`;
}

export default function ArtifactPage() {
  const screenwise = source("screenwise")
    .replace(/<(\/?)(h[1-4])\b/g, (_, slash, heading) => `<${slash}h${Number(heading[1]) + 1}`)
    .replace(/<details class="artifact-more"><summary>Design process notes<\/summary>([\s\S]*?)<\/details>/, (_, stages: string) =>
      `<h3>Design process notes</h3><details class="artifact-more"><summary>Read the five design stages</summary>${stages.replace(/<(\/?)h3\b/g, "<$1h4")}</details>`)
    .replace('<div><dt>Team</dt><dd>Vrund, Raghvendra, Mitang, Vincent</dd></div>', "");
  const screenwiseEvidence = screenwise.indexOf('<section class="card artifact-reading-notes">');
  const keyConcepts = source("key-concepts").replace(/<(\/?)h([345])\b/g, lowerHeading);
  const deckStart = keyConcepts.indexOf('<p class="scope-note" id="deck-help">');
  const deckEnd = keyConcepts.indexOf('<details class="artifact-more">', deckStart);
  if (screenwiseEvidence === -1) throw new Error("ScreenWise evidence section is missing");
  if (deckStart === -1 || deckEnd === -1) throw new Error("Key Concepts deck markers are missing");
  const scenarioOverview = source("data-challenges-overview");
  const overview = scenarioOverview.slice(scenarioOverview.indexOf("\n") + 1, scenarioOverview.lastIndexOf("</section>"))
    .replace(/<(\/?)h([345])\b/g, lowerHeading)
    .replaceAll('href="data-challenge-scenarios.html#s', 'href="#s')
    .replace('href="data-challenge-scenarios.html#references"', 'href="#references"')
    .replace('href="data-challenge-scenarios.html"', `href="${scenarioUrl}"`);
  return <main id="main-content" className="shell collection" tabIndex={-1}>
    <header className="collection-head">
      <p className="eyebrow">AIML-500 · Vrund Patel</p>
      <h1>AI Learning Artifacts</h1>
      <p>A team-built chatbot, a comparison of learning models, a course presentation on AI and leading change, three data challenge scenarios, and a featured healthcare AI ethics case study.</p>
      <p className="updated-label"><a href={ethicsUrl}>Read the featured healthcare AI case study</a></p>
      <ProofStrip />
    </header>
    <ArtifactJumps />
    <section id="artifact-1" className="artifact-section" aria-labelledby="screenwise-title">
      <ArtifactMarkup html={screenwise.slice(0, screenwiseEvidence)} />
      <ScreenWiseDiagram />
      <ArtifactMarkup html={screenwise.slice(screenwiseEvidence)} />
      <Team />
    </section>
    <div className="artifact-section">
      <ArtifactMarkup html={source("ml-vs-dl").replace(/<(\/?)h([345])\b/g, lowerHeading).replaceAll('="ml-vs-dl-infographic.png"', `="${base}/ml-vs-dl-infographic.png"`)} />
      <NeuronAndSpirals />
    </div>
    <section id="artifact-3" className="artifact-section" aria-labelledby="key-concepts-title">
      <ArtifactMarkup html={keyConcepts.slice(keyConcepts.indexOf("\n") + 1, deckStart)} />
      <ConceptsDiagram />
      <KeyPointsDeck />
      <ArtifactMarkup html={keyConcepts.slice(deckEnd, keyConcepts.lastIndexOf("</section>"))} />
    </section>
    <section id="artifact-4" className="artifact-section" aria-labelledby="data-challenges-title">
      <ArtifactMarkup html={overview} />
      <DataChallengeScenarios embedded />
    </section>
    <section id="artifact-5" className="artifact-section coursework" aria-labelledby="healthcare-ethics-title">
      <header className="pagehead">
        <p>Artifact 05 · Workshop Six</p>
        <h2 id="healthcare-ethics-title">{caseTitle}</h2>
        <p>{intro}</p>
        <p><a href={ethicsUrl}>Read the case study and try the simulator</a></p>
      </header>
      <ArtifactInformation />
    </section>
    <section id="ai-notes" aria-label="AI notes archive">
      <details className="glass archive">
        <summary>AI notes archive · 2022–2024 <span aria-hidden="true">⌄</span></summary>
        <div className="archive-content"><ArtifactMarkup html={source("ai-learning-notes")} /></div>
      </details>
    </section>
  </main>;
}
