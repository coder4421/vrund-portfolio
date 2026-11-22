import assert from "node:assert/strict";
import { copyFileSync, readFileSync, readdirSync } from "node:fs";

for (const route of ["artifact", "data-challenge-scenarios"]) {
  copyFileSync(`out/${route}/index.html`, `out/${route}.html`);
}
const home = readFileSync("out/index.html", "utf8");
const artifact = readFileSync("out/artifact.html", "utf8");
const scenarios = readFileSync("out/data-challenge-scenarios.html", "utf8");
for (const page of [home, artifact, scenarios]) {
  assert.match(page, /class="site-header shell"/);
  assert.match(page, /src="\/vrund-portfolio\/_next\/static\//);
}
assert.match(artifact, /src="\/vrund-portfolio\/ml-vs-dl-infographic\.png"/);
assert.match(artifact, /Selected milestones, 2022–2024\./);
assert.doesNotMatch(artifact, /ml-vs-dl-preview\.jpg/);
assert.match(artifact, /id="screenwise-title">ScreenWise Family Companion case study<\/h2>/);
const designNotes = artifact.match(/<h3>Design process notes<\/h3><details[^>]*>([\s\S]*?)<\/details>/);
assert.ok(designNotes, "ScreenWise design notes need a level-three heading and a disclosure");
assert.deepEqual([...designNotes[1].matchAll(/<h([1-6])>([^<]+)<\/h\1>/g)].map(([, level, title]) => [level, title]), [
  ["4", "Empathize"], ["4", "Define"], ["4", "Ideate"], ["4", "Prototype"], ["4", "Test"],
]);
assert.match(home, /href="\/vrund-portfolio\/artifact\.html"/);
assert.deepEqual([...home.matchAll(/href="\/vrund-portfolio\/artifact\.html#(artifact-\d+)"/g)].map(match => match[1]), [
  "artifact-1", "artifact-2", "artifact-3", "artifact-4",
]);
const planned = home.replaceAll("<!-- -->", "").match(/work-planned"[^>]*>(.*?)<span class="work-status">In progress<\/span>/s);
assert.ok(planned);
assert.match(planned[1], /Artifact 05.*?Change Leadership Draft.*?Artifact 06.*?Email Spam Classifier/s);
assert.doesNotMatch(planned[1], /<a\s/);
assert.match(home, /Off-chain HTML export · AIML-500/);
const blocks = [...artifact.matchAll(/<section class="artifact-information"[^>]*>(.*?)<\/section>/gs)];
assert.equal(blocks.length, 4);
const labels = ["Objective", "Value Proposition", "Unique Value", "Title", "Introduction", "Description", "Process", "Tools and Technologies Used", "Relevance", "References"];
for (const [, block] of blocks) {
  assert.match(block, /<details\b[^>]*\bopen(?:=""|(?=[\s>]))[^>]*><summary>Artifact information<\/summary>/);
  assert.deepEqual([...block.matchAll(/<dt>([^<]+)<\/dt>/g)].map(match => match[1]), labels);
}
assert.equal((artifact.match(/aria-label="Go to slide \d+"/g) ?? []).length, 11);
for (const page of [artifact, scenarios]) {
  assert.match(page, /role="status">Shared Cluster Leakage/);
  assert.deepEqual([...page.matchAll(/<h2 id="scenario-([1-3])"/g)].map(match => match[1]), ["1", "2", "3"]);
  assert.deepEqual([...page.matchAll(/href="#scenario-ref-(\d+)"/g)].map(match => Number(match[1])).sort((a, b) => a - b), [1, 2, 3, 4, 5, 6, 7, 8, 9]);
  for (let citation = 1; citation <= 9; citation++) {
    assert.match(page, new RegExp(`id="scenario-ref-${citation}"`));
  }
}
const scenarioFields = scenarios.match(/<dl class="artifact-snapshot scenario-snapshot">(.*?)<\/dl>.*?<dl class="artifact-spec">(.*?)<\/dl>/s);
assert.ok(scenarioFields);
assert.match(scenarios, /<details class="info artifact-information" open=""><summary>Artifact information<\/summary>/);
assert.deepEqual([...scenarioFields.slice(1).join("").matchAll(/<dt>([^<]+)<\/dt>/g)].map(match => match[1]), labels);
assert.match(scenarios, /Bonawitz/);
const forbidden = /Professional reflection|Reflections for this artifact|contact_phone|github\.com\/coder4421|linkedin\.com/i;
assert.equal((home + artifact + scenarios).match(forbidden)?.[0], undefined);
assert.ok(readdirSync("out", { recursive: true }).every(file => !/\.pdf$|web3-preview\.html$/i.test(file)));
console.log("Verified the static instructor URL, 4 ten-field blocks, 11 slide controls, and public export exclusions.");
