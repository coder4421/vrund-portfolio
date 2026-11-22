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
const blocks = [...artifact.matchAll(/<details[^>]+class="[^"]*artifact-information[^"]*"[^>]*>(.*?)<\/details>/gs)];
assert.equal(blocks.length, 4);
const labels = ["Title", "Introduction", "Description", "Objective", "Process", "Tools and Technologies Used", "Value Proposition", "Unique Value", "Relevance", "References"];
for (const [, block] of blocks) {
  assert.deepEqual([...block.matchAll(/<dt>([^<]+)<\/dt>/g)].map(match => match[1]), labels);
}
assert.equal((artifact.match(/aria-label="Go to slide \d+"/g) ?? []).length, 11);
assert.match(scenarios, /Bonawitz/);
const forbidden = /Professional reflection|Reflections for this artifact|contact_phone|github\.com\/coder4421|linkedin\.com/i;
assert.equal((home + artifact + scenarios).match(forbidden)?.[0], undefined);
assert.ok(readdirSync("out", { recursive: true }).every(file => !/\.pdf$|web3-preview\.html$/i.test(file)));
console.log("Verified the static instructor URL, 4 ten-field blocks, 11 slide controls, and public export exclusions.");
