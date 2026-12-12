import { readFileSync } from "node:fs";
import type { Metadata } from "next";
import { ConceptsDiagram, ScreenWiseDiagram } from "@/components/artifact-diagrams";
import { ArtifactJumps } from "@/components/artifact-jumps";
import { ProofStrip, Team } from "@/components/blocks/portfolio";
import KeyPointsDeck from "@/components/deck/KeyPointsDeck";
import DataChallengeScenarios from "@/components/scenarios/DataChallengeScenarios";
import { artifactUrl, base, ethicsUrl, portfolioOpenGraph, scenarioUrl } from "@/lib/portfolio";
import { ArtifactInformation } from "../healthcare-ai-ethics/artifact-information";
import { caseTitle, intro } from "../healthcare-ai-ethics/content";
import { NeuronAndSpirals } from "./spirals";

const canonical = `https://coder4421.github.io${artifactUrl}`;
export const metadata: Metadata = {
  title: "AI Learning Artifacts",
  alternates: { canonical },
  openGraph: { ...portfolioOpenGraph, title: "AI Learning Artifacts | Vrund Patel", url: canonical },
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

function sectionBody(file: string) {
  const body = source(file).match(/^\s*<section\b[^>]*>([\s\S]*)<\/section>\s*$/)?.[1];
  if (!body) throw new Error(`Missing outer section in ${file}`);
  return body.replace(/<(\/?)h([345])\b/g, lowerHeading);
}

export default function ArtifactPage() {
  const screenwise = source("screenwise")
    .replace(/<(\/?)(h[1-4])\b/g, (_, slash, heading) => `<${slash}h${Number(heading[1]) + 1}`);
  const [concepts, notes] = sectionBody("key-concepts").split(/<p\b[^>]*id="deck-help"[^>]*>[\s\S]*?(?=<details\b)/);
  if (!concepts || !notes) throw new Error("Key Concepts deck markers are missing");
  const overview = sectionBody("data-challenges-overview")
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
    <p className="jump-hint">Scroll sideways for all five artifacts <span aria-hidden="true">↔</span></p>
    <ArtifactJumps />
    <section id="artifact-1" className="artifact-section" aria-labelledby="screenwise-title">
      <ArtifactMarkup html={screenwise} />
      <div className="journey">
        <ScreenWiseDiagram />
        <div>
          <h3>What the team tested</h3>
          <p>“2 hours, medium energy” led to three offline quests. The tester chose Create-a-Game and developed the rules for Jimmie Bimmie.</p>
          <p>The shared session documents the child journey. The parent journey still needs testing.</p>
          <a href="#proof-title">Review the recorded interaction ↑</a>
        </div>
      </div>
      <Team />
    </section>
    <div className="artifact-section">
      <ArtifactMarkup html={source("ml-vs-dl").replace(/<(\/?)h([345])\b/g, lowerHeading).replaceAll('="ml-vs-dl-infographic.png"', `="${base}/ml-vs-dl-infographic.png"`).replaceAll('="ml-vs-dl-infographic.webp"', `="${base}/ml-vs-dl-infographic.webp"`)} />
      <div className="model-choice">
        <h3>Which model would I test first?</h3>
        <div><h4>Spam detection</h4><p>Start with word frequencies weighted by how distinctive each word is (TF-IDF). Check which legitimate messages the baseline blocks.</p></div>
        <div><h4>Image classification</h4><p>Compare a convolutional network with a simpler baseline on held-out images. Check performance across sites before considering clinical use.</p></div>
        <p>These are proposed comparisons. The measured results below come from the separate two-spirals experiment.</p>
      </div>
      <NeuronAndSpirals />
    </div>
    <section id="artifact-3" className="artifact-section" aria-labelledby="key-concepts-title">
      <ArtifactMarkup html={concepts} />
      <div className="journey">
        <ConceptsDiagram />
        <div><h3>Follow a prediction from training to use</h3>
          <p>For a spam filter, the model learns from labeled messages. A missed appointment reminder shows why false positives matter to the people using it.</p>
          <a href="#deck">Open the slide deck ↓</a> · <a href="#deck-references">Sources</a>
        </div>
      </div>
      <KeyPointsDeck />
      <ArtifactMarkup html={notes} />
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
