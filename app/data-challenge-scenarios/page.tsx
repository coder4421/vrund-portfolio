import { ArtifactLayout } from "@/components/artifact-layout";
import { portfolioOpenGraph, scenarioUrl } from "@/lib/portfolio";
import { readFileSync } from "node:fs";
import DataChallengeScenarios from "@/components/scenarios/DataChallengeScenarios";

const title = "Data Challenge Scenarios";
const description = "Three worked scenarios on data quality, responsible scaling, and privacy in collaborative learning.";
const url = `https://coder4421.github.io${scenarioUrl}`;
export const metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { ...portfolioOpenGraph, title, description, url },
};


export default function ScenarioPage() {
  const overview = readFileSync("artifacts/data-challenges-overview.html", "utf8");
  const information = overview.match(/<section class="artifact-information"[^>]*>([\s\S]*?)<\/section>/)?.[1];
  if (!information) throw new Error("Data Challenge Scenarios artifact information is missing");

  const html = information.replace(/<(\/?)h([45])\b/g, (_, slash, level) => `<${slash}h${Number(level) - 1}`)
    .replace('href="data-challenge-scenarios.html#references"', 'href="#references"');
  return <main id="main-content" className="scenario-page" tabIndex={-1}>
    <ArtifactLayout id="artifact-4" standalone>
    <DataChallengeScenarios artifactInformation={<div className="artifact-information" dangerouslySetInnerHTML={{ __html: html }} />} />
    </ArtifactLayout>
  </main>;
}
