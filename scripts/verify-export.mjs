import assert from "node:assert/strict";
import { copyFileSync, existsSync, readFileSync, readdirSync, statSync } from "node:fs";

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
const experiments = readFileSync("out/experiments/index.html", "utf8");
const homepage = home.replaceAll("<!-- -->", "");
assert.match(homepage, /id="home-title">AI Learning Artifacts<\/h1>.*?class="profile-title".*?id="completed-artifacts".*?id="about".*?id="audience-title">Target Audience<\/h2>/s);
assert.doesNotMatch(home, /id="(?:architecture|playground-title)"/);
assert.match(experiments, /id="architecture"/);
assert.match(experiments, /id="playground-title"/);
const completed = homepage.match(/id="completed-artifacts"[^>]*>(.*?)<\/section>/s);
const planned = homepage.match(/id="in-progress"[^>]*>(.*?)<\/section>/s);
assert.ok(completed && planned);
assert.doesNotMatch(completed[1], /Change Leadership Plan|Email Spam Classifier/);
assert.match(planned[1], /Artifact 05.*?Change Leadership Plan \(Planned: Workshop 6\).*?clinical AI adoption.*?Artifact 06.*?Email Spam Classifier \(Planned: Workshop 7\).*?neural text classifier/s);
assert.doesNotMatch(planned[1], /<a\s/);
for (const page of [home, artifact, scenarios]) {
  assert.doesNotMatch(page, /Wallet preview|ENS preview|vrund\.eth/);
}
assert.match(experiments, /Wallet preview/);
assert.match(experiments, /vrund\.eth/);

const labels = ["Artifact Title", "Introduction", "Objective", "Description", "Process", "Tools and Technologies Used", "Value Proposition", "Unique Value", "Relevance", "Target Audience", "References (APA 7)"];
const fieldBlocks = html => [...html.matchAll(/<h3>Artifact information<\/h3>\s*<div class="artifact-spec">([\s\S]*?References \(APA 7\)<\/h4>[\s\S]*?<\/p>)/g)];
const collectionFields = fieldBlocks(artifact);
const standaloneFields = fieldBlocks(scenarios);
assert.equal(collectionFields.length, 4);
assert.equal(standaloneFields.length, 1);
for (const [, block] of [...collectionFields, ...standaloneFields]) {
  assert.deepEqual([...block.matchAll(/<h4>([^<]+)<\/h4>/g)].map(match => match[1]), labels);
}
assert.equal(standaloneFields[0][1].replace(/>\s+</g, "><"), collectionFields[3][1].replace(/>\s+</g, "><"));
for (const [page, count] of [[artifact, 4], [scenarios, 1]]) {
  for (const heading of ["Evidence and limitations", "Healthcare IT &amp; Backend Engineering Connection"]) {
    assert.equal([...page.matchAll(new RegExp(`<h[23]>${heading}</h[23]>`, "g"))].length, count);
  }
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
assert.match(artifact, /data-target="artifact-4-information"/);
assert.match(scenarios, /data-target="artifact-info"/);
assert.equal((artifact.match(/class="[^"]*apa-references[^"]*"/g) ?? []).length, 4);

const pages = new Map([
  ["/vrund-portfolio/", home],
  ["/vrund-portfolio/artifact.html", artifact],
  ["/vrund-portfolio/data-challenge-scenarios.html", scenarios],
  ["/vrund-portfolio/experiments/", experiments],
]);
const origin = "https://coder4421.github.io";
for (const [route, html] of pages) {
  const ids = [...html.matchAll(/<[a-z][^>]*?\sid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length, `Duplicate IDs in ${route}`);
  for (const [, href] of html.matchAll(/<(?:a|img|script|link)\b[^>]*?\s(?:href|src)="([^"]+)"/g)) {
    const target = new URL(href.replaceAll("&amp;", "&"), origin + route);
    if (target.origin !== origin) continue;
    assert.ok(target.pathname.startsWith("/vrund-portfolio/"), `Link leaves Pages base path: ${href}`);
    const path = `out${decodeURIComponent(target.pathname.slice("/vrund-portfolio".length))}`;
    assert.ok(existsSync(path), `Missing export: ${href} on ${route}`);
    if (!target.hash) continue;
    const destination = pages.get(target.pathname) ??
      readFileSync(statSync(path).isDirectory() ? path + "index.html" : path, "utf8");
    assert.ok(destination.includes(`id="${decodeURIComponent(target.hash.slice(1))}"`), `Missing anchor: ${href} on ${route}`);
  }
}
assert.match(homepage, /href="#completed-artifacts"[^>]*>Browse artifacts<\/a>/);
assert.equal((homepage.match(/href="\/vrund-portfolio\/#contact">Contact<\/a>/g) ?? []).length, 2);
assert.equal((completed[1].match(/View artifact →/g) ?? []).length, 4);
assert.match(homepage, /id="contact".*?href="https:\/\/github\.com\/coder4421"/s);
const diagramTitles = html => [...html.matchAll(/<figure class="artifact-diagram"><svg [^>]*role="img" aria-label="[^"]+"><title>([^<]+)<\/title>[\s\S]*?<\/svg><figcaption>[^<]+<\/figcaption><\/figure>/g)].map(match => match[1]);
const expectedDiagrams = ["ScreenWise request workflow", "From data to human adoption", "Row split and cluster split compared"];
assert.deepEqual(diagramTitles(home), expectedDiagrams);
assert.deepEqual(diagramTitles(artifact), expectedDiagrams);
assert.deepEqual(diagramTitles(scenarios), [expectedDiagrams[2]]);
assert.match(completed[1], /two-spirals test, the simpler model scored 68\.8% accuracy and the multilayer network scored 99\.8%/);
assert.match(artifact, /class="benchmark-caption".*?1-unit model scored 68\.8% accuracy.*?2–32–32–1 network scored 99\.8%/);
assert.match(homepage, /href="mailto:[^"]+\?subject=Resume%20Request[^"]*"[^>]*>Email for resume or hiring inquiries/);
for (const html of pages.values()) {
  assert.doesNotMatch(html, /href="[^"]*#work"|\/issues\/new|VVrund|[48]\+[48] hidden units/);
}
assert.match(artifact, /id="spirals-title"[^>]*><span[^>]*>2–32–32–1<\/span>/);
assert.match(artifact, /href="https:\/\/github\.com\/coder4421\/vrund-portfolio">Portfolio source on GitHub/);
const forbidden = /Professional reflection|Reflections for this artifact|contact_phone/i;
assert.equal((home + artifact + scenarios).match(forbidden)?.[0], undefined);
assert.ok(readdirSync("out", { recursive: true }).every(file => !/\.pdf$|web3-preview\.html$/i.test(file)));
console.log("Verified the static instructor URL, 4 artifact information blocks, 11 slide controls, and public export exclusions.");
